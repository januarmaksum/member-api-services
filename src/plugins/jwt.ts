import fp from "fastify-plugin";
import fastifyJwt from "@fastify/jwt";

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: {
      tenantId: number;
      companyId: string;
      companyName: string;
      logo: string | null;
      domain: string;
    }; 
  }
}

export default fp(async (fastify) => {
  await fastify.register(fastifyJwt, {
    secret: process.env.JWT_SECRET || "super_secret_pws_jwt_key",
  });

  // Verify hook
  fastify.decorate("authenticate", async (request: any, reply: any) => {
    try {
      await request.jwtVerify();
    } catch (err) {
      reply.send(err);
    }
  });
});

declare module "fastify" {
  export interface FastifyInstance {
    authenticate: any;
  }
}
