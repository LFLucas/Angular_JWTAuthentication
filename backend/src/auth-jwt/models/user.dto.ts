import { IsBoolean, IsDate, IsEmail, IsInt, IsStrongPassword } from 'class-validator'
import { Exclude, Type } from 'class-transformer'
import { OmitType, PartialType, PickType } from "@nestjs/mapped-types"
import { User as PrismaUser } from '@prisma/client'

export class User implements PrismaUser {
    @IsInt({message: "'id' must be an integer number"})
    id: number

    @IsEmail({},{message: 'Invalid Email'})
    email: string

    @IsStrongPassword({
        minLength: 8, 
        minLowercase:1, 
        minNumbers:1, 
        minSymbols:1,
        minUppercase:1
    },{message: 'Password do not match the pattern'})
    password: string

    @Type(() => Date)
    @IsDate({message: "'createdAt' must be a valid date"})
    createdAt: Date

    @Type(() => Date)
    @IsDate({message: "'updatedAt' must be a valid date"})
    updatedAt: Date

    @IsBoolean({message: "'verified' must be a boolean value"})
    verified: boolean
}

export class UserDTO extends PartialType(User) {}
export class UserSafeDTO extends OmitType(User, ['password']){}

export class UserLoginDTO extends PickType(User, ["email", "password"]) {}
export class UserRegisterDTO extends OmitType(User, ["id", "createdAt", "updatedAt", "verified"]) {}

export class UserCreateDTO extends OmitType(User, ["id", "createdAt", "updatedAt", "verified"]) {}
export class UserReadDTO extends PickType(User, ["email", "id"]) {}
export class UserUpdateDTO extends OmitType(User, ["id", "createdAt", "updatedAt"]) {}
export class UserDeleteDTO extends PickType(User, ["email", "id"]) {}