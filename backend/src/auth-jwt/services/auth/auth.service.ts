import { ConflictException, Inject, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { User, UserLoginDTO, UserRegisterDTO } from 'src/auth-jwt/models/user.dto';
import * as bcrypt from 'bcrypt'
import { EmailSenderService } from '../email-sender/email-sender.service';
import { TokenPayloadDTO } from 'src/auth-jwt/models/token-payload.dto';
import { ServiceResponseDTO } from 'src/auth-jwt/models/response.dto';

@Injectable()
export class AuthService {

    @Inject(PrismaService) private readonly prismaService: PrismaService
    @Inject(JwtService) private readonly jwtService: JwtService
    @Inject(EmailSenderService) private readonly emailSenderService: EmailSenderService

    // NOTE - OK
    // REVIEW - Funçao login()
    // * verifica se o usuario existe no banco de dados
    // * se o usuario nao existe, lança um NotFoundException
    // * se o usuario nao for verificado, lança um UnauthorizedException
    // * verifica se a hash armazenada decodificada bate com a senha enviada
    // * se a senha nao bater, lança um UnauthorizedException
    // * cria um payload para o token JWT 
    // * gera um token JWT de acesso de aplicaçao com o payload e o secret armazenado na variavel de ambiente 
    // * retorna o token em um objeto para o AuthController

    async login(credentials: UserLoginDTO): Promise<ServiceResponseDTO> {
        const user: User | null = await this.prismaService.user.findUnique({
            where: { email: credentials.email }
        })
        if (!user) {
            throw new NotFoundException("Invalid Credentials")
        }
        const passwordMatch: boolean = await bcrypt.compare(credentials.password, user.password)
        if (!passwordMatch) {
            throw new UnauthorizedException("Invalid credentials")
        }
        if (!user.verified) {
            throw new UnauthorizedException("Email not verified")
        }
        const payload: TokenPayloadDTO = {
            email: user.email,
            type: 'application_access'
        }
        const token: string = await this.jwtService.signAsync(payload, { secret: process.env.JWT_SECRET })
        return {
            message: 'Login Successfull',
            data: { Authorization: token }
        }
    }

    async logout(token: string) {
        const payload = await this.jwtService.verifyAsync(token, {
            secret: process.env.JWT_SECRET,
        })
        if (payload.type !== "application_access") {
            throw new UnauthorizedException('Unexpected token');
        }
        return { message: 'Logout Successful' }
    }

    // NOTE - OK
    // REVIEW - Funçao register()
    // * verifica se o usuario existe no banco de dados
    // * se o usuario existe e esta verificado, lança um ConflictException
    // * cria um payload para o token JWT
    // * gera um token JWT de verificaçao de email com o payload e o secret armazenado na variavel de ambiente 
    // * envia o email para o email cadastrado 
    // * se o usuario existe mas nao foi verificado, retorna a mensagem de email reenviado
    // * gera a hash da senha usando a variavel de ambiente
    // * cria o novo usuario
    // * retorna a mensagem de usuario criado - verifique o email

    async register(credentials: UserRegisterDTO): Promise<ServiceResponseDTO> {
        const existingUser: User | null = await this.prismaService.user.findUnique({
            where: { email: credentials.email }
        })
        if (existingUser && existingUser.verified) {
            throw new ConflictException("Invalid Credentials")
        }
        const payload: TokenPayloadDTO = {
            email: credentials.email,
            type: 'email_verification'
        }
        const token = await this.jwtService.signAsync(payload, { secret: process.env.JWT_SECRET })
        const mailResponse = await this.emailSenderService.sendMail({
            from: process.env.RESEND_EMAIL!,
            to: credentials.email,
            html: `<a href="http://localhost:${process.env.SERVER_PORT}/auth/verify?token=${token}">Verification Link</a>`,
            subject: 'Email Verification',
        })
        if (existingUser && !existingUser.verified) {
            return { message: 'Verification email resent' }
        }
        const hashedPassword = await bcrypt.hash(credentials.password, Number(process.env.HASH_SALT))
        const newUser = await this.prismaService.user.create({
            data: {
                email: credentials.email,
                password: hashedPassword
            }
        })
        return { message: "User created. Verification email sent" };
    }

    // NOTE - OK
    // REVIEW - Funçao verify()
    // * verifica o token de verificaçao de email e extrai o payload
    // * verifica se o usuario existe baseado no id armazenado no payload do token
    // * se o usuario nao existe, lança um NotFoundException
    // * altera a propriedade 'verified' do usuario de 'false' para 'true'
    // * retorna a mensagem de usuario verificado

    async verify(validationToken: string): Promise<ServiceResponseDTO> {
        const payload = await this.jwtService.verifyAsync(validationToken, { secret: process.env.JWT_SECRET })
        if (payload.type !== 'email_verification') {
            throw new UnauthorizedException('Unexpected Token')
        }
        const user = await this.prismaService.user.findUnique({ where: { email: payload.email } })
        if (!user) {
            throw new NotFoundException("Invalid Credentials")
        }
        if (!user.verified) {
            const verifiedUser = await this.prismaService.user.update({
                where: { email: payload.email },
                data: { verified: true }
            })
        }
        return { message: 'User Verified' }
    }

    async authorize(authToken: string): Promise<ServiceResponseDTO> {
        const payload = await this.jwtService.verifyAsync(authToken, { secret: process.env.JWT_SECRET })
        if (payload.type !== 'application_access') {
            throw new UnauthorizedException('Unexpected Token')
        }
        const user = await this.prismaService.user.findUnique({ where: { email: payload.email } })
        if (!user) {
            throw new NotFoundException("Invalid Credentials")
        }
        return { message: 'User Authorized' }
    }
}
