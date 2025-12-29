import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../services/prisma/prisma.service';
import { VerifiedGuard } from './verified.guard';
import { User } from '@prisma/client';
import { ExecutionContext } from '@nestjs/common';

describe('AuthGuard', () => {
  let guard: VerifiedGuard
  let prismaService: PrismaService
  let userMock: User 
  let context: ExecutionContext
  let request: any

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PrismaService, VerifiedGuard],
    }).compile();

    guard = module.get<VerifiedGuard>(VerifiedGuard);
    prismaService = module.get<PrismaService>(PrismaService);
    userMock = {
      id: 5,
      email: "auth.jwt.project@proton.me",
      password: "@AuthJWT2020",
      createdAt: new Date(),
      updatedAt: new Date(),
      verified: false
    }
    request = {
      user: null
    }
    context =  {
      switchToHttp: () => ({
        getRequest: () => request,
      }),
    } as any;
  });

  it('should AuthGuard be defined', () => {
    expect(guard).toBeDefined();
  });

  it('should JwtService be defined', () => {
    expect(prismaService).toBeDefined();
  });

  it('should throw on user not found', async () => {
    request.user = { email: "uth.jwt.project@proton.me" }
    expect(guard.canActivate(context)).rejects.toThrow()
  })

  it('should throw on user not verified', async () => {
    request.user = { email: "auth.jwt.project@proton.me" }
    prismaService.user.findUnique = jest.fn().mockReturnValue(userMock)
    expect(guard.canActivate(context)).rejects.toThrow()
  })

  it('should pass the request forward', async () => {
    request.user = { email: "auth.jwt.project@proton.me" }
    userMock.verified = true
    prismaService.user.findUnique = jest.fn().mockReturnValue(userMock)
    expect(await guard.canActivate(context)).toBe(true)
  })
});
