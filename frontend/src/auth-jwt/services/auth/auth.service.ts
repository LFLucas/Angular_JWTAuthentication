import { inject, Injectable } from '@angular/core';
import { UserLoginDTO, UserRegisterDTO } from '../../models/user.dto';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environment';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  
  private readonly httpClient: HttpClient = inject(HttpClient);

  async login(user: UserLoginDTO) {
    return await firstValueFrom(this.httpClient.post(
      environment.API_URL + '/auth/login',
      user,
      { observe: 'response', withCredentials: true }
    )).then(response => ({
      success: true,
      data: response
    })).catch(error => ({
      success: false,
      data: error
    }))
  }

  async register(user: UserRegisterDTO) {
    return await firstValueFrom(this.httpClient.post(
      environment.API_URL + '/auth/register',
      user,
      { observe: 'response', withCredentials: true }
    )).then(response => ({
      success: true,
      data: response
    })).catch(error => ({
      success: false,
      data: error
    }))
  }

  async authorize(user: UserRegisterDTO) {
    return await firstValueFrom(this.httpClient.post(
      environment.API_URL + '/auth/authorize',
      user,
      { observe: 'response', withCredentials: true }
    )).then(response => ({
      success: true,
      data: response
    })).catch(error => ({
      success: false,
      data: error
    }))
  }

  async logout(){
    return await firstValueFrom(this.httpClient.post(
      environment.API_URL + '/auth/logout',
      null, 
      { observe: 'response', withCredentials: true }
    )).then(response => ({
      success: true,
      data: response
    })).catch(error => ({
      success: false,
      data: error
    }))
  }
}
