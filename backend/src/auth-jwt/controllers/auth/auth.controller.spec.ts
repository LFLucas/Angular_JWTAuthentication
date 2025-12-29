import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from '../../services/auth/auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let mockAuthService: {
    login: jest.Mock;
    register: jest.Mock;
  };

  beforeEach(async () => {
    mockAuthService = {
      login: jest.fn().mockResolvedValue('fake_token'),
      register: jest.fn().mockResolvedValue('fake_registered'),
    };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();
    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined()
  })

  it('should call AuthService.login() when login is invoked', async () => {
    const body = { email: 'test', password: '123' };
    await controller.login(body);
    expect(mockAuthService.login).toHaveBeenCalledTimes(1);
    expect(mockAuthService.login).toHaveBeenCalledWith(body);
  });

  it('should call AuthService.register() when register is invoked', async () => {
    const body = { email: 'test', password: '123' };
    await controller.register(body);
    expect(mockAuthService.register).toHaveBeenCalledTimes(1);
    expect(mockAuthService.register).toHaveBeenCalledWith(body);
  });
});
