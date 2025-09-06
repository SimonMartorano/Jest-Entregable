import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Notebooks (e2e)', () => {
  let app: INestApplication<App>;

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

  //Tests

  it('/notebooks (GET) deberia retornar Netbooks con la estructura correcta', () => {
    return request(app.getHttpServer())
      .get('/notebooks')
      .expect(200)
      .expect((res) => {
        expect(res.body[0]).toHaveProperty('id');
        expect(res.body[0]).toHaveProperty('title');
        expect(res.body[0]).toHaveProperty('content');
      });
  });

  it('/notebooks (POST) deberia agregar la Netbook enviada en el request body', () => {
    return request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'HP', content: 'no prende' })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('title');
        expect(res.body).toHaveProperty('content');
      });
  });

  it('/notebooks (POST) deberia fallar con información inválida', () => {
    return request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: '' }) 
      .expect(400)
      .expect((res) => {
        expect(res.body.message).toBeDefined();
        expect(res.body.error).toBe('Bad Request');
      });
  });
});
