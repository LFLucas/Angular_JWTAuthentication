import { Component, HostBinding, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { UserRegisterDTO } from '../../models/user.dto';
import { AuthService } from '../../services/auth/auth.service';
import { ToastService } from '../../services/toast/toast.service';

@Component({
  selector: 'app-register-form',
  standalone: false,
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.sass',
})
export class RegisterFormComponent {
  public errorStatus: boolean = false
  public successStatus: boolean = false
  
  private readonly passwordPattern: RegExp = /^(?=.*[a-z])(?=.*[dA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  private readonly authService: AuthService = inject(AuthService);
  private readonly formBuilder: FormBuilder = inject(FormBuilder)
  private readonly toastService: ToastService = inject(ToastService)

  private timeout?: ReturnType<typeof setTimeout> 

  public readonly registerForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.pattern(this.passwordPattern), Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required, Validators.pattern(this.passwordPattern), Validators.minLength(8)]],
  })

  async register() {
    const { confirmPassword, ...data }: { confirmPassword: string } & UserRegisterDTO = this.registerForm.getRawValue()
    if (this.registerForm.invalid || data.password !== confirmPassword) {
      this.setStatus('error')
      console.log('Form is invalid');
      await this.toastService.show({
        message: 'Form is invalid',
        status: 'error',
        timeout: 5000
      })
      return
    }
    const { success, data: response } = await this.authService.register(data);
    if (!success) {
      this.setStatus('error')
      await this.toastService.show({
        message: 'Registration failed',
        status: 'error',
        timeout: 5000
      })
      return
    }
    this.setStatus('success')
    await this.toastService.show({
      message: 'Registration successful',
      status: 'success',
      timeout: 5000
    })
  }

  private setStatus(status?: 'error'|'success'){
    if (this.timeout) 
      clearTimeout(this.timeout)
      this.timeout = undefined
    this.errorStatus = false
    this.successStatus  = false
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
