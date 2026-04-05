import { FastifyInstance } from "fastify";
import { getPageConfig } from "./cms.service.js";
import { z } from "zod";
import { PageConfigSchema } from "./cms.schema.js";

export default async function cmsRoutes(fastify: FastifyInstance) {
  fastify.get(
    "/pages/:slug",
    {
      onRequest: [fastify.authenticate],
      schema: {
        description: "Fetch a page configuration by slug for the authenticated tenant.",
        tags: ["CMS"],
        params: z.object({
          slug: z.string().describe("The page slug, e.g. home, about, contact"),
        }),
        security: [{ bearerAuth: [] }],
        response: {
          200: PageConfigSchema,
          401: z.object({
            message: z.string(),
            error: z.string(),
            statusCode: z.number()
          }),
          404: z.object({
            error: z.string()
          })
        },
      },
    },
    async (request, reply) => {
      const { slug } = request.params as { slug: string };
      const { tenantId } = request.user as { tenantId: number };

      const page = await getPageConfig(tenantId, slug);
      if (!page) {
        return reply.status(404).send({ error: "Page not found" });
      }

      return reply.send(page.config);
    }
  );
}
