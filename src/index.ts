import Fastify from "fastify";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUi from "@fastify/swagger-ui";
import * as dotenv from "dotenv";

dotenv.config();

const fastify = Fastify({
  logger: true,
});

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
  },
});

// Register Swagger UI
await fastify.register(fastifySwaggerUi, {
  routePrefix: "/docs",
  uiConfig: {
    docExpansion: "full",
    deepLinking: false,
  },
});

// Health check route
fastify.get("/health", {
  schema: {
    description: "Health check endpoint",
    tags: ["Health"],
    response: {
      200: {
        type: "object",
        properties: {
          status: { type: "string" },
          timestamp: { type: "string" },
        },
      },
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
