import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { executeSchoolAction, SchoolActionError } from "@/lib/school-records.server";

const requestSchema = z.object({
  action: z.string().max(60),
  args: z.unknown().default({}),
});

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

export const Route = createFileRoute("/api/school")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const length = Number(request.headers.get("content-length") ?? 0);
          if (length > 200_000) return json({ error: "The school record is too large." }, 413);
          const { action, args } = requestSchema.parse(await request.json());
          const authorization = request.headers.get("authorization") ?? "";
          const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : undefined;
          const data = await executeSchoolAction(action, args, token);
          return json({ data });
        } catch (error) {
          if (error instanceof SchoolActionError) return json({ error: error.message }, error.status);
          if (error instanceof z.ZodError) {
            return json({ error: "Check the information and try again." }, 400);
          }
          console.error("School records request failed");
          return json({ error: "Shared school records are temporarily unavailable." }, 500);
        }
      },
    },
  },
});
