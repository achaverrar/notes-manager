import supertest from "supertest";
import { createServer } from "@root/server";

describe("health endpoint tests", () => {
  test("returns 200 OK", async () => {
    await supertest(createServer())
      .get("/health")
      .expect(200)
      .then((res) => {
        expect(res.body.ok).toBe(true);
      });
  });
});
