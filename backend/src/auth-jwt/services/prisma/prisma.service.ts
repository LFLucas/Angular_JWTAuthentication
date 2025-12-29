import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy{
    
    // NOTE - OK
    // REVIEW - Funçao verify()
    // * conecta com o banco de dados ao inicializar o modulo
    
    async onModuleInit() { await this.$connect() }
    
    // NOTE - OK
    // REVIEW - Funçao verify()
    // * desconecta do banco de dados ao destruir o modulo

    async onModuleDestroy() { await this.$disconnect() }
}
