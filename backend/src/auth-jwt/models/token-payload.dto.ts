import { IsEmail, IsIn, IsOptional } from "class-validator"


export class TokenPayloadDTO {

    @IsEmail()
    email?: string

    @IsIn(['email_verification', 'application_access'])
    type: 'email_verification' | 'application_access' 

    @IsOptional()
    info?: any

}