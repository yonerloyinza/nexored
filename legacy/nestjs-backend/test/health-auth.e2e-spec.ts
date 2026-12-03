import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('NEXORED E2E - Health & Auth', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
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
      .expect((res: any) => {
        expect(res.body.data.status).toBe('ok');
      });
  });

  it('/api/auth/login (POST) - should login with valid credentials', () => {
    return request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ identifier: 'owner@cafecentral.com', password: 'password123' })
      .expect(200)
      .expect((res: any) => {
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