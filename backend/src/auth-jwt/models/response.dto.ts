import { HttpStatus } from "@nestjs/common"
import { Allow, IsInt, IsOptional, IsString } from "class-validator"

export class ResponseDTO {
    @IsString()
    message: string

    @IsInt()
    statusCode: HttpStatus
    
    @Allow()
    timestamp: Date | string | number

    @IsOptional()
    data?: any

    @IsOptional()
    error?: Error
}

export class ServiceResponseDTO {
    @IsString()
    message: string

    @IsOptional()
    data?: any
}

