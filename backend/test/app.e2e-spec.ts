import { Test, TestingModule } from '@nestjs/testing';
import { HttpServer, HttpStatus, INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from '../src/app/app.module';
import { UserLoginDTO, UserRegisterDTO } from 'src/auth-jwt/models/user.dto';
import { EmailSenderService } from '../src/auth-jwt/services/email-sender/email-sender.service';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;
  let adapter: HttpServer
  let server: App
  let emailSenderService: EmailSenderService
  let sendMailSpy: jest.SpyInstance
  let verificationLink: string

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).overrideProvider(EmailSenderService)
      .useValue({ sendMail: jest.fn((data) => data) })
      .compile()
    app = moduleFixture.createNestApplication();
    adapter = app.getHttpAdapter()
    server = app.getHttpServer()
    emailSenderService = moduleFixture.get<EmailSenderService>(EmailSenderService)
    sendMailSpy = jest.spyOn(emailSenderService, 'sendMail')
    await app.init();
  });

  afterAll(async () => {
    await app.close();     // fecha o Nest
  });


  it('should app be defined', () => {
    expect(app).toBeDefined()
  })

  it('should adapter be defined', () => {
    expect(adapter).toBeDefined()
  })

  it('should server be defined', () => {
    expect(server).toBeDefined()
  })
  
  describe('AppController', () => { 

    it('/auth/register (POST)', async () => {
      const data: UserRegisterDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020"
      }
      const requestData = await request(server)
        .post('/auth/register')
        .set('Content-Type', 'application/json')
        .send(data)
        .expect(HttpStatus.CREATED)
        .then(() => {
          verificationLink = sendMailSpy.mock.calls[0][0]['html']
        })
    })
    
    it('/auth/verify?token=<verification_token> (GET)', async () => {
      const requestData = await request(server)
        .get(verificationLink.replace(/^.*\/(auth\/verify\?token=.*?)".*$/s, "/$1"))
        .set('Content-Type', 'application/json')
        .expect(HttpStatus.OK)
    })

    it('/auth/login (POST)',async () => {
      const data: UserLoginDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020"
      }
      const requestData = await request(server)
        .post('/auth/login')
        .set('Content-Type', 'application/json')
        .send(data)
        .expect(HttpStatus.ACCEPTED)
    });
  })  
});
