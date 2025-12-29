import { Test, TestingModule } from '@nestjs/testing';
import { ExceptionsFilter } from './exceptions.filter';
import { ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { JsonWebTokenError } from '@nestjs/jwt';
import { PrismaClientInitializationError, PrismaClientKnownRequestError, PrismaClientRustPanicError, PrismaClientUnknownRequestError, PrismaClientValidationError } from '@prisma/client/runtime/library';
import { Logger } from '@nestjs/common'

describe('ExceptionsFilter', () => {
  let filter: ExceptionsFilter;
  let mockResponse: any;
  let mockRequest: any;
  let mockHost: ArgumentsHost;
  let mockStatus: HttpStatus
  let logger: Logger

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExceptionsFilter],
    }).compile();

    filter = module.get<ExceptionsFilter>(ExceptionsFilter);

    mockStatus = HttpStatus.INTERNAL_SERVER_ERROR

    logger = (filter as any).logger;
    logger.error = jest.fn()

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    }

    mockRequest = {
      url: '/test',
      method: 'GET',
    };

    mockHost = {
      switchToHttp: () => ({
        getResponse: () => mockResponse,
        getRequest: () => mockRequest,
      }),
    } as any;
  });

  it('should be defined', () => {
    expect(filter).toBeDefined()
  })

  it('should handle HttpException correctly', () => {
    const exception = new HttpException('Test error message', HttpStatus.BAD_REQUEST);
    filter.catch(exception, mockHost);
    expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
    expect(mockResponse.json).toHaveBeenCalled()
  });

  it('should handle JsonWebTokenError correctly', () => {
    const exception = new JsonWebTokenError('Test error message');
    mockStatus = HttpStatus.UNAUTHORIZED
    filter.catch(exception, mockHost);
    expect(mockResponse.status).toHaveBeenCalledWith(mockStatus);
    expect(mockResponse.json).toHaveBeenCalled()
  });

  it('should handle PrismaClientKnownRequestError correctly', () => {
    const exception = new PrismaClientKnownRequestError('Test error message', {} as any);
    mockStatus = HttpStatus.BAD_REQUEST
    filter.catch(exception, mockHost);
    expect(mockResponse.status).toHaveBeenCalledWith(mockStatus);
    expect(mockResponse.json).toHaveBeenCalled()
  });

  it('should handle PrismaClientUnknownRequestError correctly', () => {
    const exception = new PrismaClientUnknownRequestError('Test error message', {} as any);
    mockStatus = HttpStatus.BAD_REQUEST
    filter.catch(exception, mockHost);
    expect(mockResponse.status).toHaveBeenCalledWith(mockStatus);
    expect(mockResponse.json).toHaveBeenCalled()
  });

  it('should handle PrismaClientValidationError correctly', () => {
    const exception = new PrismaClientValidationError('Test error message', {} as any);
    mockStatus = HttpStatus.BAD_REQUEST
    filter.catch(exception, mockHost);
    expect(mockResponse.status).toHaveBeenCalledWith(mockStatus);
    expect(mockResponse.json).toHaveBeenCalled()
  });

  it('should handle PrismaClientInitializationError correctly', () => {
    const exception = new PrismaClientInitializationError('Test error message', {} as any);
    mockStatus = HttpStatus.BAD_REQUEST
    filter.catch(exception, mockHost);
    expect(mockResponse.status).toHaveBeenCalledWith(mockStatus);
    expect(mockResponse.json).toHaveBeenCalled()
  });

  it('should handle PrismaClientRustPanicError correctly', () => {
    const exception = new PrismaClientRustPanicError('Test error message', {} as any);
    mockStatus = HttpStatus.BAD_REQUEST
    filter.catch(exception, mockHost);
    expect(mockResponse.status).toHaveBeenCalledWith(mockStatus);
    expect(mockResponse.json).toHaveBeenCalled()
  });

  it('should handle PrismaClientRustPanicError correctly', () => {
    const exception = new Error('Test error message', {} as any);
    filter.catch(exception, mockHost);
    expect(mockResponse.status).toHaveBeenCalledWith(mockStatus);
    expect(mockResponse.json).toHaveBeenCalled()
  });

  it('should log error when fail', () => {
    const exception = new Error('Test error message', {} as any);
    filter.catch(exception, mockHost);
    expect(logger.error).toHaveBeenCalled();
  })

});
