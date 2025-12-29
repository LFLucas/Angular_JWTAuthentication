import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from './prisma.service';

describe('PrismaService', () => {
  let module: TestingModule
  let prismaService: PrismaService;
  let connectSpy: jest.SpyInstance
  let disconnectSpy: jest.SpyInstance

  beforeAll(async () => {
    module = await Test.createTestingModule({
      providers: [PrismaService],
    }).compile();
    prismaService = module.get<PrismaService>(PrismaService);
    connectSpy = jest.spyOn(prismaService, '$connect')
    disconnectSpy = jest.spyOn(prismaService, '$disconnect')
  });


  describe('On module init', () => {
    beforeAll(async () => {
      await prismaService.onModuleInit()
    }) 

    it('should be defined', async () => {
      expect(prismaService).toBeDefined();
    });

    it('should $connect had been called', async () => {
      expect(connectSpy).toHaveBeenCalled()
    })

    it('should execute query', async () => {
      await expect(prismaService.$queryRaw`SELECT 1`).resolves.not.toThrow()
    })
  })

    
  describe('On module destroy', () => {
    beforeAll(async () => {
      await module.close()
    })

    it('should $disconnect had been called', async () => {
      expect(disconnectSpy).toHaveBeenCalled()
    })

    // this test shouldn't be executed because prisma reconnects 
    // when you try to execute a query
    it.skip('should not execute query', async () => {
      await expect(prismaService.$queryRaw`SELECT 1`).rejects.toThrow()
    })
  })

});
