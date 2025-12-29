import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthJwtRoutingModule } from './auth-jwt-routing.module';
import { ServicesModule } from './services/services.module';
import { ComponentsModule } from './components/components.module';
import { InterceptorsModule } from './interceptors/interceptors.module';
import { GuardsModule } from './guards/guards.module';


@NgModule({
  declarations: [ ],
  imports: [
    
  // Angualar Modules
    CommonModule,
    AuthJwtRoutingModule,

  // Application Modules
    ServicesModule,
    ComponentsModule,
    InterceptorsModule,
    GuardsModule
  ],
  exports: [],
})
export class AuthJwtModule { }
