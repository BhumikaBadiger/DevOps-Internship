
const request = require("supertest");
const app = require("./server");

describe("Node.js Demo App API Tests", () => {

    test("GET / should return welcome message", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.text).toBe("Welcome to Node.js Demo App!");
    });

    test("GET /health should return healthy status", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("healthy");
        expect(response.body.application).toBe("nodejs-demo-app");
    });

});
