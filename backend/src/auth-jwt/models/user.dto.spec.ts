import { Test, TestingModule } from '@nestjs/testing';
import { UserDTO, UserLoginDTO, UserRegisterDTO, UserSafeDTO } from './user.dto';
import { validate } from 'class-validator';

describe("UserDTO", () => {

    describe('UserDTO', () => {
        it('should throw on incorrect email pattern', async () => {
            const dto: UserDTO = new UserDTO()
            dto.email = 'lucasgmail.com'
            dto.password = '@Rihanna2020'
            const errors0 = await validate(dto)
            expect(errors0.length).toBeGreaterThan(0)
        })
        
        it('should throw on incorrect password pattern', async () => {
            const dto: UserDTO = new UserDTO()
            dto.email = 'lucas@gmail.com'
            dto.password = 'Rihanna2020'
            const errors1 = await validate(dto)
            expect(errors1.length).toBeGreaterThan(0)
            dto.password = '@rihanna2020'
            const errors2 = await validate(dto)
            expect(errors2.length).toBeGreaterThan(0)
            dto.password = '@RIHANNA2020'
            const errors3 = await validate(dto)
            expect(errors3.length).toBeGreaterThan(0)
            dto.password = '@RihannaAaAa'
            const errors4 = await validate(dto)
            expect(errors4.length).toBeGreaterThan(0)
        })
    })

})