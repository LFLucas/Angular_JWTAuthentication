import { Test, TestingModule } from '@nestjs/testing';
import { EmailSenderService } from './email-sender.service';
import { Provider } from '@nestjs/common';
import { CreateEmailOptions, Resend } from 'resend';
import { UserRegisterDTO } from 'src/auth-jwt/models/user.dto';

describe('EmailSenderService', () => {
  let service: EmailSenderService;
  let resendProvider: Resend

  beforeEach(async () => {
    const ResendCustomProvider: Provider = {
      provide: 'Resend',
      useValue: { emails: { send: jest.fn() } },
    }
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmailSenderService,
        ResendCustomProvider
      ],
    }).compile();
    service = module.get<EmailSenderService>(EmailSenderService);
    resendProvider = module.get<Resend>('Resend')
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should Resend be defined', () => {
    expect(resendProvider).toBeDefined();
  });

  describe("sendEmail function", () => {
    it("should return truthy on email sent correctly", async () => {
      resendProvider.emails.send = jest.fn().mockReturnValueOnce({})
      const credentials: UserRegisterDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020"
      }
      const createdEmail: CreateEmailOptions = {
        from: process.env.RESEND_EMAIL!,
        to: credentials.email,
        html: `email verification`,
        subject: 'Email Verification',
      }
      const result = service.sendMail(createdEmail)
      expect(result).resolves.toBeTruthy()
    })

    it("should throw error on email failing", async () => {
      resendProvider.emails.send = jest.fn().mockRejectedValueOnce(new Error('Resend Error'))
      const credentials: UserRegisterDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020"
      }
      const createdEmail: CreateEmailOptions = {
        from: process.env.RESEND_EMAIL!,
        to: credentials.email,
        html: `email verification`,
        subject: 'Email Verification',
      }
      const result = service.sendMail(createdEmail)
      expect(result).rejects.toThrow('Resend Error')
    })

  })
});
