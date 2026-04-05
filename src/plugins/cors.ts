import fp from "fastify-plugin";
import cors from "@fastify/cors";

export default fp(async (fastify) => {
  await fastify.register(cors, {
    // Dynamically check origin or allow all for dev
    // In production, you would check origin against the tenants domain column
    origin: (origin, cb) => {
      // By default allowing all for demo, but can be restricted
      cb(null, true);
    },
    credentials: true,
  });
});
