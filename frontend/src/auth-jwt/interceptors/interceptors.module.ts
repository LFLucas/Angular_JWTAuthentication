import { NgModule, Provider } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CredentialsInterceptor } from './credentials/credentials.interceptor';

const CredentialsInterceptorCustomProvider: Provider = {
  provide: 'HTTP_INTERCEPTORS',
  useClass: CredentialsInterceptor,
  multi: true,
}; 

@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ],
  providers: [
    CredentialsInterceptorCustomProvider
  ],
})
export class InterceptorsModule { }
