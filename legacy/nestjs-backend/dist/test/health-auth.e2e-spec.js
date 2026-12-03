"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const request = require("supertest");
const app_module_1 = require("../src/app.module");
describe('NEXORED E2E - Health & Auth', () => {
    let app;
    beforeAll(async () => {
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        await app.init();
    });
    afterAll(async () => {
        await app.close();
    });
    it('/api/health (GET) - should return 200', () => {
        return request(app.getHttpServer())
            .get('/api/health')
            .expect(200)
            .expect((res) => {
            expect(res.body.data.status).toBe('ok');
        });
    });
    it('/api/auth/login (POST) - should login with valid credentials', () => {
        return request(app.getHttpServer())
            .post('/api/auth/login')
            .send({ identifier: 'owner@cafecentral.com', password: 'password123' })
            .expect(200)
            .expect((res) => {
            expect(res.body.data.tokens.accessToken).toBeDefined();
            expect(res.body.data.user.fullName).toBe('Carlos Owner');
        });
    });
    it('/api/auth/login (POST) - should reject invalid credentials', () => {
        return request(app.getHttpServer())
            .post('/api/auth/login')
            .send({ identifier: 'wrong@test.com', password: 'wrong' })
            .expect(401);
    });
    it('/api/auth/login (POST) - should reject missing fields', () => {
        return request(app.getHttpServer())
            .post('/api/auth/login')
            .send({})
            .expect(422);
    });
});
//# sourceMappingURL=health-auth.e2e-spec.js.map