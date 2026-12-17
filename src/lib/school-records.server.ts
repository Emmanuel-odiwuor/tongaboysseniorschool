import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { Database, Json } from "@/integrations/supabase/types";

type SchoolRole = Database["public"]["Enums"]["school_role"];
type Account = Database["public"]["Tables"]["school_accounts"]["Row"];
type SchoolRecord = Database["public"]["Tables"]["school_records"]["Row"];
type JsonObject = Record<string, unknown>;

type SchoolSession = {
  account: Account;
  roles: SchoolRole[];
};

export class SchoolActionError extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

const registrationSchema = z.object({
  role: z.enum(["Teacher", "Parent", "Student", "Alumni", "Staff"]),
  name: z.string().trim().min(2).max(120),
  contact: z.string().trim().min(2).max(120),
  detail: z.string().max(500).default(""),
  password: z.string().min(4).max(200),
});

const loginSchema = z.object({
  contact: z.string().trim().min(1).max(120),
  password: z.string().min(1).max(200),
  student: z.boolean().default(false),
});

const passwordSchema = z.object({
  currentPassword: z.string().min(1).max(200),
  newPassword: z.string().min(4).max(200),
});

const collectionSchema = z
  .string()
  .regex(/^tonga_(accounts|posts|joins|items|people|fees|results|homework|friends|messages|links)$/);
const idSchema = z.string().regex(/^[A-Za-z0-9_-]{1,100}$/);
const idempotencySchema = z.string().regex(/^[A-Za-z0-9_-]{1,100}$/).optional();
const valueSchema = z.record(z.string(), z.unknown());

const listSchema = z.object({ collection: collectionSchema });
const createSchema = z.object({
  collection: collectionSchema,
  id: idSchema.optional(),
  value: valueSchema,
  idempotency_key: idempotencySchema,
});
const replaceSchema = z.object({
  collection: collectionSchema,
  id: idSchema,
  value: valueSchema,
});
const deleteSchema = z.object({ collection: collectionSchema, id: idSchema });

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

async function derivePassword(password: string, salt: Uint8Array, iterations: number): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: salt as BufferSource, iterations },
    key,
    256,
  );
  return new Uint8Array(bits);
}

export async function hashSchoolPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const digest = await derivePassword(password, salt, 210_000);
  return `pbkdf2_sha256$210000$${bytesToBase64(salt)}$${bytesToBase64(digest)}`;
}

export async function verifySchoolPassword(password: string, stored: string): Promise<boolean> {
  const [algorithm, iterationText, saltText, digestText, extra] = stored.split("$");
  if (extra || algorithm !== "pbkdf2_sha256" || !iterationText || !saltText || !digestText) return false;
  const iterations = Number(iterationText);
  if (!Number.isInteger(iterations) || iterations < 1 || iterations > 1_000_000) return false;

  try {
    const expected = base64ToBytes(digestText);
    const actual = await derivePassword(password, base64ToBytes(saltText), iterations);
    if (expected.length !== actual.length) return false;
    let difference = 0;
    for (let index = 0; index < expected.length; index += 1) {
      difference |= (expected[index] ?? 0) ^ (actual[index] ?? 0);
    }
    return difference === 0;
  } catch {
    return false;
  }
}

function normalizeContact(contact: string): string {
  const normalized = contact.trim().toLowerCase();
  return normalized === "tongaboys@gmail.com" ? "admin" : normalized;
}

function publicAccount(account: Account, role: SchoolRole) {
  return {
    id: account.id,
    role,
    name: account.name,
    contact: account.contact,
    detail: account.detail,
    status: account.status,
  };
}

async function tokenHash(token: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function requireSession(token: string | undefined): Promise<SchoolSession> {
  if (!token) throw new SchoolActionError("Sign in to reach shared school records.", 401);
  const hash = await tokenHash(token);
  const { data: session, error: sessionError } = await supabaseAdmin
    .from("school_sessions")
    .select("account_id")
    .eq("token_hash", hash)
    .maybeSingle();
  if (sessionError) throw new Error(sessionError.message);
  if (!session) throw new SchoolActionError("Your school session is no longer available. Sign in again.", 401);

  const [{ data: account, error: accountError }, { data: roleRows, error: rolesError }] = await Promise.all([
    supabaseAdmin.from("school_accounts").select("*").eq("id", session.account_id).maybeSingle(),
    supabaseAdmin.from("school_account_roles").select("role").eq("account_id", session.account_id),
  ]);
  if (accountError) throw new Error(accountError.message);
  if (rolesError) throw new Error(rolesError.message);
  if (!account || account.status !== "Approved") {
    throw new SchoolActionError("This account is still Pending. Ask an Admin to approve it.", 403);
  }
  return { account, roles: (roleRows ?? []).map((row) => row.role) };
}

function isAdmin(session: SchoolSession): boolean {
  return session.roles.some((role) => role === "Super Admin" || role === "Principal");
}

function canManage(session: SchoolSession): boolean {
  return isAdmin(session) || session.roles.includes("Teacher");
}

function assertRecordWrite(session: SchoolSession, collection: string, action: string): void {
  if (canManage(session)) return;
  if (["tonga_posts", "tonga_joins", "tonga_friends", "tonga_messages", "tonga_links"].includes(collection)) {
    return;
  }
  if (collection === "tonga_fees" && action === "records.replace") return;
  throw new SchoolActionError("Your role cannot change this school record.", 403);
}

function toRecord(row: SchoolRecord) {
  return { id: row.id, value: row.value };
}

async function register(args: unknown) {
  const input = registrationSchema.parse(args);
  const contact = normalizeContact(input.contact);
  const { data: existing, error: lookupError } = await supabaseAdmin
    .from("school_accounts")
    .select("id")
    .eq("contact", contact)
    .maybeSingle();
  if (lookupError) throw new Error(lookupError.message);
  if (existing) throw new SchoolActionError("An account with that contact or Admission No. already exists.", 409);

  const passwordHash = await hashSchoolPassword(input.password);
  const { data: account, error: insertError } = await supabaseAdmin
    .from("school_accounts")
    .insert({
      contact,
      name: input.name,
      detail: input.detail,
      status: "Pending",
      password_hash: passwordHash,
    })
    .select("*")
    .single();
  if (insertError) {
    if (insertError.code === "23505") {
      throw new SchoolActionError("An account with that contact or Admission No. already exists.", 409);
    }
    throw new Error(insertError.message);
  }

  const { error: roleError } = await supabaseAdmin
    .from("school_account_roles")
    .insert({ account_id: account.id, role: input.role });
  if (roleError) {
    await supabaseAdmin.from("school_accounts").delete().eq("id", account.id);
    throw new Error(roleError.message);
  }

  return { id: account.id, value: publicAccount(account, input.role) };
}

async function login(args: unknown) {
  const input = loginSchema.parse(args);
  const contact = normalizeContact(input.contact);
  const { data: account, error: accountError } = await supabaseAdmin
    .from("school_accounts")
    .select("*")
    .eq("contact", contact)
    .maybeSingle();
  if (accountError) throw new Error(accountError.message);
  if (!account) {
    throw new SchoolActionError(
      input.student
        ? "Student not found. Check Admission No, or register first."
        : "Account not found. Please register first.",
      401,
    );
  }

  const passwordMatches = await verifySchoolPassword(input.password, account.password_hash);
  if (!passwordMatches) {
    throw new SchoolActionError(
      account.id === "admin"
        ? "Incorrect admin password. Check the password and try again."
        : "Incorrect password. Try again.",
      401,
    );
  }
  if (account.status !== "Approved") {
    throw new SchoolActionError("This account is still Pending. Ask an Admin to approve it.", 403);
  }

  const { data: roleRows, error: rolesError } = await supabaseAdmin
    .from("school_account_roles")
    .select("role")
    .eq("account_id", account.id);
  if (rolesError) throw new Error(rolesError.message);
  const role = roleRows?.[0]?.role;
  if (!role) throw new SchoolActionError("This account has no assigned role. Ask an Admin for help.", 403);

  const token = bytesToBase64(crypto.getRandomValues(new Uint8Array(32)))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
  const { error: sessionError } = await supabaseAdmin
    .from("school_sessions")
    .insert({ token_hash: await tokenHash(token), account_id: account.id });
  if (sessionError) throw new Error(sessionError.message);

  return { user: publicAccount(account, role), token };
}

async function changePassword(args: unknown, token: string | undefined) {
  const input = passwordSchema.parse(args);
  const session = await requireSession(token);
  if (!(await verifySchoolPassword(input.currentPassword, session.account.password_hash))) {
    throw new SchoolActionError("Current password is incorrect.", 401);
  }
  const { error } = await supabaseAdmin
    .from("school_accounts")
    .update({ password_hash: await hashSchoolPassword(input.newPassword), updated_at: new Date().toISOString() })
    .eq("id", session.account.id);
  if (error) throw new Error(error.message);
  return { id: session.account.id, changed: true };
}

async function listAccounts(session: SchoolSession) {
  let query = supabaseAdmin.from("school_accounts").select("*").order("created_at", { ascending: false }).limit(1000);
  if (!isAdmin(session)) query = query.eq("status", "Approved");
  const { data: accounts, error } = await query;
  if (error) throw new Error(error.message);
  const ids = (accounts ?? []).map((account) => account.id);
  const { data: roles, error: rolesError } = ids.length
    ? await supabaseAdmin.from("school_account_roles").select("account_id,role").in("account_id", ids)
    : { data: [], error: null };
  if (rolesError) throw new Error(rolesError.message);

  return {
    records: (accounts ?? []).map((account) => ({
      id: account.id,
      value: publicAccount(account, roles?.find((row) => row.account_id === account.id)?.role ?? "Student"),
    })),
  };
}

async function listRecords(args: unknown, token: string | undefined) {
  const { collection } = listSchema.parse(args);
  if (collection === "tonga_accounts") return listAccounts(await requireSession(token));

  const session = collection === "tonga_items" && !token ? null : await requireSession(token);
  let query = supabaseAdmin
    .from("school_records")
    .select("*")
    .eq("collection", collection)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    .limit(1000);
  if (!session && collection === "tonga_items") {
    query = query.in("value->>kind", ["News", "Announcement"]);
  }
  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return { records: (data ?? []).map(toRecord) };
}

async function createRecord(args: unknown, token: string | undefined) {
  const input = createSchema.parse(args);
  if (input.collection === "tonga_accounts") {
    throw new SchoolActionError("Use registration to create a school account.", 400);
  }
  const session = await requireSession(token);
  assertRecordWrite(session, input.collection, "records.create");
  const id = input.id ?? crypto.randomUUID();
  const { data, error } = await supabaseAdmin
    .from("school_records")
    .insert({
      id,
      collection: input.collection,
      value: input.value as NonNullable<Json>,
      created_by: session.account.id,
      idempotency_key: input.idempotency_key ?? null,
    })
    .select("*")
    .single();

  if (error?.code === "23505" && input.idempotency_key) {
    const { data: existing, error: existingError } = await supabaseAdmin
      .from("school_records")
      .select("*")
      .eq("collection", input.collection)
      .eq("idempotency_key", input.idempotency_key)
      .single();
    if (existingError) throw new Error(existingError.message);
    return toRecord(existing);
  }
  if (error) throw new Error(error.message);
  return toRecord(data);
}

async function replaceRecord(args: unknown, token: string | undefined) {
  const input = replaceSchema.parse(args);
  const session = await requireSession(token);
  if (input.collection === "tonga_accounts") {
    if (!isAdmin(session)) throw new SchoolActionError("Only an Admin can approve registrations.", 403);
    const status = z.enum(["Pending", "Approved"]).parse(input.value["status"]);
    const { data, error } = await supabaseAdmin
      .from("school_accounts")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", input.id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    const role = session.account.id === data.id
      ? session.roles[0] ?? "Super Admin"
      : (await supabaseAdmin.from("school_account_roles").select("role").eq("account_id", data.id).maybeSingle()).data
          ?.role ?? "Student";
    return { id: data.id, value: publicAccount(data, role) };
  }

  assertRecordWrite(session, input.collection, "records.replace");
  const { data, error } = await supabaseAdmin
    .from("school_records")
    .update({ value: input.value as NonNullable<Json>, updated_at: new Date().toISOString() })
    .eq("collection", input.collection)
    .eq("id", input.id)
    .select("*")
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new SchoolActionError("This record is not available centrally yet. Reconnect and try again.", 404);
  return toRecord(data);
}

async function deleteRecord(args: unknown, token: string | undefined) {
  const input = deleteSchema.parse(args);
  const session = await requireSession(token);
  if (input.collection === "tonga_accounts") {
    if (!isAdmin(session)) throw new SchoolActionError("Only an Admin can delete registrations.", 403);
    if (input.id === session.account.id) throw new SchoolActionError("You cannot delete the signed-in Admin account.", 400);
    const { error } = await supabaseAdmin.from("school_accounts").delete().eq("id", input.id);
    if (error) throw new Error(error.message);
    return { id: input.id };
  }

  assertRecordWrite(session, input.collection, "records.delete");
  const { error } = await supabaseAdmin
    .from("school_records")
    .delete()
    .eq("collection", input.collection)
    .eq("id", input.id);
  if (error) throw new Error(error.message);
  return { id: input.id };
}

export async function executeSchoolAction(action: string, args: unknown, token: string | undefined) {
  switch (action) {
    case "auth.register":
      return register(args);
    case "auth.login":
      return login(args);
    case "auth.change_password":
      return changePassword(args, token);
    case "records.list":
      return listRecords(args, token);
    case "records.create":
      return createRecord(args, token);
    case "records.replace":
      return replaceRecord(args, token);
    case "records.delete":
      return deleteRecord(args, token);
    default:
      throw new SchoolActionError("Unknown school records action.", 400);
  }
}
