import { CanActivate, ExecutionContext, Inject, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../services/prisma/prisma.service';

@Injectable()
export class VerifiedGuard implements CanActivate {

  @Inject(PrismaService) private readonly prismaService: PrismaService

  // NOTE - OK
  // REVIEW - Funçao canActivate()
  // * captura a requisiçao
  // * captura o payload referente aos dados do usuario
  // * verifica se o usuario existe no banco de dados
  // * se nao existe, lança um NotFoundException
  // * se nao verificado, lança um UnauthorizedException
  // * passa a requisiçao adiante
  
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const payload = request.user
    const user = await this.prismaService.user.findUnique({ where: { email: payload.email } })
    if (!user){
      throw new NotFoundException("User not found")
    }
    if (!user.verified) {
      throw new UnauthorizedException("Email not Verified")
    }
    return true
  }
}
