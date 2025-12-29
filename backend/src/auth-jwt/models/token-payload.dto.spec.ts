import { TokenPayloadDTO } from "./token-payload.dto";
import { validate } from 'class-validator'

describe('TokenPayload', () => {
    it('should throw on incorrect email pattern', async () => {
        const dto: TokenPayloadDTO = new TokenPayloadDTO()
        dto.email = 'lucasgmail.com'
        dto.type = "application_access"
        dto.info = {} as any
        const result = await validate(dto)
        expect(result.length).toBeGreaterThanOrEqual(1)
    })

    it('should throw on incorrect type', async () => {
        const dto: TokenPayloadDTO = new TokenPayloadDTO()
        dto.email = 'lucas@gmail.com'
        dto.type = "type_error" as any
        dto.info = {} as any
        const result = await validate(dto)
        expect(result.length).toBeGreaterThanOrEqual(1)
    })

    it('should validate a correct dto', async () => {
        const dto: TokenPayloadDTO = new TokenPayloadDTO()
        dto.email = 'lucas@gmail.com'
        dto.type = "application_access"
        dto.info = {} as any
        const result = await validate(dto)
        expect(result.length).toEqual(0)
    })
});