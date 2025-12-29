import { Inject, Injectable } from '@nestjs/common';
import { CreateEmailOptions, CreateEmailResponse, Resend } from 'resend';

@Injectable()
export class EmailSenderService {

    @Inject('Resend') private readonly resend: Resend

    // NOTE - OK
    // REVIEW - Funçao sendMail()
    // * envia o email para o email cadastrado 
    // * retona os dados da resposta
    
    async sendMail(createEmail: CreateEmailOptions): Promise<CreateEmailResponse> {
        const mailResponse = await this.resend.emails.send(createEmail)
        if(mailResponse.error){
            throw mailResponse.error
        }
        return mailResponse
    }

}
