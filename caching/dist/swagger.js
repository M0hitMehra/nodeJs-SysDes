import swaggerJSDoc from "swagger-jsdoc";
const options = {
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
    apis: ["./routes/*.ts", "./routes/*.js"],
};
const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;
