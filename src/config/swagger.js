import swaggerAutogen from "swagger-autogen";

const doc = {
  info: {
    title: "Node.js Backend APIs",
    description: "Auto-generated Swagger documentation",
  },

  host: "localhost:5000",
  schemes: ["http"],

  // Swagger 2.0 AUTH FIX (Correct way for swagger-autogen)
  securityDefinitions: {
    bearerAuth: {
      type: "apiKey",
      name: "authorization",
      in: "header",
      description: "Enter: Bearer <your_token>",  
    }
  },

  security: [
    {
      bearerAuth: []
    }
  ]
};

const outputFile = "./swagger-output.json";
const endpointsFiles = ["../app.js"];
// const endpointsFiles = ['./src/routes/*.js'];

swaggerAutogen()(outputFile, endpointsFiles).then(() => {
  console.log("Swagger JSON Generated!");
});
