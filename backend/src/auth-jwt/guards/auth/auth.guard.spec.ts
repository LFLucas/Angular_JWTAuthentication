import { JwtService } from '@nestjs/jwt';
import { AuthGuard } from './auth.guard';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { UserLoginDTO } from 'src/auth-jwt/models/user.dto';
import { Test, TestingModule } from '@nestjs/testing';
import { TokenPayloadDTO } from 'src/auth-jwt/models/token-payload.dto';

describe('AuthGuard', () => {
  let module: TestingModule
  let guard: AuthGuard
  let service: JwtService
  let context: ExecutionContext
  let payload: TokenPayloadDTO
  let successToken: string
  let request: any 
  let user: UserLoginDTO = {
    email: "auth.jwt.project@proton.me",
    password: "@AuthJWT2020"
  }

  beforeEach(async () => {
    module = await Test.createTestingModule({
      providers: [
        AuthGuard,
        {
          provide: JwtService,
          useValue: { verifyAsync: jest.fn() },
        },
      ],
    }).compile();
    guard = module.get(AuthGuard);
    service = module.get(JwtService);
    payload = { email: user.email, type: 'application_access' };
    successToken = 'Bearer Valid.Jwt.Token'
    request = {
      get: (name: string) => {
        if (name === 'Authorization') return successToken;
        return null;
      }
    }
  })
   
  it('should be defined', () => {
    expect(guard).toBeDefined();
  })

  it('should activation function throw error when unauthorized', async () => {
    service.verifyAsync = jest.fn().mockRejectedValue(new UnauthorizedException())
    context =  {
      switchToHttp: () => ({
        getRequest: () => request,
      }),
    } as any;
    await expect(guard.canActivate(context)).rejects.toThrow()
  })

  it('should activation function throw error when unexpected token', async () => {
    payload.type = 'email_verification'
    service.verifyAsync = jest.fn().mockResolvedValue(payload)
    context = {
      switchToHttp: () => ({
        getRequest: () => request,
      }),
    } as any;
    await expect(guard.canActivate(context)).rejects.toThrow()
  })
  
  it('should activation function return true when authorized', async () => {
    service.verifyAsync = jest.fn().mockResolvedValue(payload)
    context =  {
      switchToHttp: () => ({
        getRequest: () => request,
      })
    } as any;
    await expect(guard.canActivate(context)).resolves.toBe(true)
  })

})
