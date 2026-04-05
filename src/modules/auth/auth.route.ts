import { FastifyInstance } from "fastify";
import { getTenantByDomain } from "./auth.service.js";
import { z } from "zod";
import { 
  VerifyDomainBodySchema, 
  VerifyDomainResponseSchema, 
  ErrorResponseSchema 
} from "./auth.schema.js";

export default async function authRoutes(fastify: FastifyInstance) {
  fastify.post(
    "/verify-domain",
    {
      schema: {
        description: "Public endpoint for frontend domain handshake. Authenticates the domain and returns a JWT token if valid.",
        tags: ["Auth"],
        body: VerifyDomainBodySchema,
        response: {
          200: VerifyDomainResponseSchema,
          404: ErrorResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { domain } = request.body as { domain: string };

      const tenant = await getTenantByDomain(domain);
      if (!tenant) {
        return reply.status(404).send({ error: "Tenant not found for domain" });
      }

      const payload = {
        tenantId: tenant.id,
        companyId: tenant.companyId,
        companyName: tenant.companyName,
        logo: tenant.logo,
        domain: tenant.domain,
      };

      const token = fastify.jwt.sign(payload);

      return reply.send({
        token,
        tenant: payload,
      });
    }
  );
}
