import swaggerJSDoc, { Options } from "swagger-jsdoc";

const options: Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My API",
      version: "1.0.0",
      description: "API documentation",
    },
    servers: [{ url: "http://localhost:8000", description: "Development" }],
  },
  // Point to route files containing @swagger/@openapi comments
  apis: ["./app.ts", "./app.js", "./routes/*.ts", "./routes/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;
