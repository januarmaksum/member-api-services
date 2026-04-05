import Fastify from "fastify";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import * as dotenv from "dotenv";
import { serializerCompiler, validatorCompiler, ZodTypeProvider, jsonSchemaTransform } from "fastify-type-provider-zod";
import { z } from "zod";

import corsPlugin from "./plugins/cors.js";
import jwtPlugin from "./plugins/jwt.js";
import authRoutes from "./modules/auth/auth.route.js";
import cmsRoutes from "./modules/cms/cms.route.js";

dotenv.config();

const fastify = Fastify({
  logger: true,
}).withTypeProvider<ZodTypeProvider>();

fastify.setValidatorCompiler(validatorCompiler);
fastify.setSerializerCompiler(serializerCompiler);

await fastify.register(corsPlugin);
await fastify.register(jwtPlugin);

// Register Swagger
await fastify.register(fastifySwagger, {
  openapi: {
    info: {
      title: "Member API Services",
      description: "API documentation for Member API Services",
      version: "1.0.0",
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 4000}`,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  transform: jsonSchemaTransform,
});

// Register Swagger UI
await fastify.register(fastifySwaggerUi, {
  routePrefix: "/docs",
  uiConfig: {
    docExpansion: "full",
    deepLinking: false,
  },
});

fastify.register(authRoutes, { prefix: "/api/auth" });
fastify.register(cmsRoutes, { prefix: "/api/cms" });

// Health check route
fastify.get("/health", {
  schema: {
    description: "Health check endpoint",
    tags: ["Health"],
    response: {
      200: z.object({
        status: z.string(),
        timestamp: z.string(),
      }),
    },
  },
}, async (request, reply) => {
  return { status: "ok", timestamp: new Date().toISOString() };
});

const PORT = Number(process.env.PORT) || 4000;

const start = async () => {
  try {
    await fastify.listen({ port: PORT, host: "0.0.0.0" });
    console.log(`Server listening on http://localhost:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
