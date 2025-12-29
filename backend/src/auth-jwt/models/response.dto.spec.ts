import { validate } from 'class-validator';
import { ResponseDTO, ServiceResponseDTO } from './response.dto';

describe('ResponseDTO', () => {

  it('should validate a correct DTO', async () => {
    const dto: ResponseDTO  = new ResponseDTO()
    dto.message = 'OK'
    dto.statusCode = 200
    dto.timestamp = Date.now()
    const error = await validate(dto);
    expect(error.length).toBe(0); 
  });

  it('should fail when fields have wrong types', async () => {
    const dto: ResponseDTO = new ResponseDTO()
    dto.message = 123 as any        // errado
    dto.statusCode = 'abc' as any    // errado
    dto.timestamp = 'não é data' as any // errado
    const error = await validate(dto);
    expect(error.length).toBeGreaterThanOrEqual(1);
  });
});


describe('ServiceResponseDTO', () => {

  it('should validate a correct DTO', async () => {
    const dto: ServiceResponseDTO  = new ServiceResponseDTO()
    dto.message = 'OK'
    const error = await validate(dto);
    expect(error.length).toBe(0); 
  });

  it('should fail when fields have wrong types', async () => {
    const dto: ServiceResponseDTO = new ServiceResponseDTO()
    dto.message = 123 as any        // errado
    const error = await validate(dto);
    expect(error.length).toBeGreaterThanOrEqual(1);
  });
});
