import { Component, HostBinding, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { UserRegisterDTO } from '../../models/user.dto';
import { AuthService } from '../../services/auth/auth.service';
import { Router } from '@angular/router';
import { ToastService } from '../../services/toast/toast.service';

@Component({
  selector: 'app-login-form',
  standalone: false,
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.sass',
})
export class LoginFormComponent {

  public errorStatus: boolean = false
  public successStatus: boolean = false

  private readonly passwordPattern: RegExp = /^(?=.*[a-z])(?=.*[dA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  private readonly authService: AuthService = inject(AuthService);
  private readonly formBuilder: FormBuilder = inject(FormBuilder);
  private readonly toastService: ToastService = inject(ToastService)
  private readonly router: Router = inject(Router);

  private timeout?: ReturnType<typeof setTimeout>

  public readonly loginForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.pattern(this.passwordPattern), Validators.minLength(8)]],
  });

  async login() {
    const data: UserRegisterDTO = this.loginForm.getRawValue()
    if (this.loginForm.invalid) {
      this.setStatus('error')
      await this.toastService.show({
        message: 'Form is invalid',
        status: 'error',
        timeout: 5000
      }) 
      return
    }
    const { success, data: response } = await this.authService.login(data);
    if (!success) {
      this.setStatus('error')
      await this.toastService.show({
        message: 'Login failed',
        status: 'error',
        timeout: 5000
      })
      return
    }
    this.setStatus('success')
    await this.toastService.show({
      message: 'Login successful',
      status: 'success',
      timeout: 5000
    })
    this.router.navigate(['auth-jwt', 'auth', 'dashboard']);
  }

  private setStatus(status?: 'error' | 'success') {
    if (this.timeout)
      clearTimeout(this.timeout)
    this.timeout = undefined
    this.errorStatus = false
    this.successStatus = false
    if (status === 'success')
      this.successStatus = true
    else if (status === 'error')
      this.errorStatus = true
    if (status !== undefined)
      this.timeout = setTimeout(() => {
        this.setStatus()
      }, 5000)
    return
  }
}


