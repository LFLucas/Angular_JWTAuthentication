import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { User, UserLoginDTO, UserRegisterDTO } from 'src/auth-jwt/models/user.dto';
import { EmailSenderService } from '../email-sender/email-sender.service';
import { ServiceResponseDTO } from 'src/auth-jwt/models/response.dto';
import { Provider } from '@nestjs/common';
import { Resend } from 'resend';
import * as bcrypt from 'bcrypt'
import { TokenPayloadDTO } from 'src/auth-jwt/models/token-payload.dto';

describe('AuthService', () => {
  let module: TestingModule
  let authService: AuthService
  let prismaService: PrismaService
  let jwtService: JwtService
  let emailSenderService: EmailSenderService
  let resendCustomProvider: Resend


  beforeAll(async () => {
    const ResendCustomProvider: Provider = {
      provide: 'Resend',
      useFactory: () => new Resend(process.env.RESEND_API_KEY)
    }
    module = await Test.createTestingModule({
      providers: [
        AuthService,
        PrismaService,
        JwtService,
        EmailSenderService,
        ResendCustomProvider
      ],
    }).compile();
    authService = module.get<AuthService>(AuthService);
    prismaService = module.get<PrismaService>(PrismaService)
    jwtService = module.get<JwtService>(JwtService)
    emailSenderService = module.get<EmailSenderService>(EmailSenderService)
    resendCustomProvider = module.get<Resend>(ResendCustomProvider.provide)
    jest.clearAllMocks()
  })



  it('should authService be defined', () => {
    expect(authService).toBeDefined()
  });

  it('should prismaService be defined', () => {
    expect(prismaService).toBeDefined()
  });

  it('should jwtService be defined', () => {
    expect(jwtService).toBeDefined()
  });

  it('should emailSenderService be defined', () => {
    expect(emailSenderService).toBeDefined()
  });

  it('should resendCustomProvider be defined', () => {
    expect(resendCustomProvider).toBeDefined()
  });



  describe('Register function', () => {
    it("should register user correctly and send the verification email", async () => {
      const userMock: User = {
        id: 5,
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020",
        createdAt: new Date(),
        updatedAt: new Date(),
        verified: false
      }
      const user: UserRegisterDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020"
      }
      prismaService.user.findUnique = jest.fn().mockReturnValueOnce(null)
      prismaService.user.create = jest.fn().mockReturnValueOnce(userMock)
      emailSenderService.sendMail = jest.fn().mockReturnValueOnce({})
      jwtService.signAsync = jest.fn().mockReturnValueOnce("verification.jwt.token")
      const result: ServiceResponseDTO = await authService.register(user)
      expect(result).toBeTruthy()
      expect(result.message).toBe("User created. Verification email sent")
    })

    it("should resend email verification token on user already registered", async () => {
      const userMock: User = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020",
        createdAt: new Date(),
        id: 5,
        updatedAt: new Date(),
        verified: false
      }
      const user: UserRegisterDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020"
      }
      prismaService.user.findUnique = jest.fn().mockReturnValueOnce(userMock)
      emailSenderService.sendMail = jest.fn().mockReturnValueOnce({})
      jwtService.signAsync = jest.fn().mockReturnValueOnce("verification.jwt.token")
      const result: ServiceResponseDTO = await authService.register(user)
      expect(result).toBeTruthy()
      expect(result.message).toBe("Verification email resent")
    })

    it("should throw on user existing and verified", async () => {
      const userMock: User = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020",
        createdAt: new Date(),
        id: 5,
        updatedAt: new Date(),
        verified: true
      }
      const user: UserRegisterDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020"
      }
      prismaService.user.findUnique = jest.fn().mockReturnValueOnce(userMock)
      expect(authService.register(user)).rejects.toThrow("Invalid Credentials")
    })
  })



  describe('Login function', () => {
    it('should throw on user unexisting', () => {
      prismaService.user.findUnique = jest.fn().mockReturnValueOnce(null)
      const user: UserLoginDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020"
      }
      const result = authService.login(user)
      expect(result).rejects.toThrow()
    })

    it('should throw on password mismatch', async () => {
      const userMock: User = {
        email: "auth.jwt.project@proton.me",
        password: await bcrypt.hash("@AuthJWT2020", Number(process.env.HASH_SALT) ?? 10),
        createdAt: new Date(),
        id: 5,
        updatedAt: new Date(),
        verified: true
      }
      const user: UserLoginDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@uthJWT2020",
      }
      prismaService.user.findUnique = jest.fn().mockReturnValueOnce(userMock)
      const result = authService.login(user)
      expect(result).rejects.toThrow()
    })

    it('should throw on user not verified', async () => {
      const userMock: User = {
        email: "auth.jwt.project@proton.me",
        password: await bcrypt.hash("@AuthJWT2020", Number(process.env.HASH_SALT) ?? 10),
        createdAt: new Date(),
        id: 5,
        updatedAt: new Date(),
        verified: false
      }
      const user: UserLoginDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020",
      }
      prismaService.user.findUnique = jest.fn().mockReturnValueOnce(userMock)
      const result = authService.login(user)
      expect(result).rejects.toThrow()
    })

    it('should return jwt token', async () => {
      const userMock: User = {
        email: "auth.jwt.project@proton.me",
        password: await bcrypt.hash("@AuthJWT2020", Number(process.env.HASH_SALT) ?? 10),
        createdAt: new Date(),
        id: 5,
        updatedAt: new Date(),
        verified: true
      }
      const user: UserLoginDTO = {
        email: "auth.jwt.project@proton.me",
        password: "@AuthJWT2020",
      }
      jwtService.signAsync = jest.fn().mockReturnValueOnce('access.jwt.token')
      prismaService.user.findUnique = jest.fn().mockReturnValueOnce(userMock)
      const result = await authService.login(user)
      expect(result).toBeTruthy()
      expect(result).toHaveProperty('data')
      expect(result['data']).toHaveProperty('Authorization')
      expect(result['data']['Authorization']).toEqual('access.jwt.token')
    })
  })



  describe('Verify function', () => {
    it('should throw on user not found', async () => {
      const payload: TokenPayloadDTO = {
        email: "auth.jwt.project@proton.me",
        type: 'email_verification',
      }
      jwtService.verifyAsync = jest.fn().mockReturnValueOnce(payload)
      prismaService.user.findUnique = jest.fn().mockReturnValueOnce(null)
      const result = authService.verify('verification.jwt.token')
      expect(result).rejects.toThrow("Invalid Credentials")
    })

    it('should throw on unexpected token', async () => {
      const payload: TokenPayloadDTO = {
        email: "auth.jwt.project@proton.me",
        type: 'application_access',
      }
      const userMock: User = {
        email: "auth.jwt.project@proton.me",
        password: await bcrypt.hash("@AuthJWT2020", Number(process.env.HASH_SALT) ?? 10),
        createdAt: new Date(),
        id: 5,
        updatedAt: new Date(),
        verified: false
      }
      jwtService.verifyAsync = jest.fn().mockReturnValueOnce(payload)
      const result = authService.verify('verification.jwt.token')
      expect(result).rejects.toThrow('Unexpected Token')
    })

    it('should verify user correctly on user verified equals false', async () => {
      const payload: TokenPayloadDTO = {
        email: "auth.jwt.project@proton.me",
        type: 'email_verification',
      }
      const userMock: User = {
        email: "auth.jwt.project@proton.me",
        password: await bcrypt.hash("@AuthJWT2020", Number(process.env.HASH_SALT) ?? 10),
        createdAt: new Date(),
        id: 5,
        updatedAt: new Date(),
        verified: false
      }
      jwtService.verifyAsync = jest.fn().mockReturnValueOnce(payload)
      prismaService.user.findUnique = jest.fn().mockReturnValueOnce(userMock)
      userMock.verified = true
      prismaService.user.update = jest.fn().mockReturnValueOnce(userMock)
      const result = authService.verify('verification.jwt.token')
      expect(result).resolves.toBeTruthy()
    })
  })
})