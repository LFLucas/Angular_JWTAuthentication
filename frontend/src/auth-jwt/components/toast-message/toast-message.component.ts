import { Component, inject, OnInit } from '@angular/core';
import { ToastService } from '../../services/toast/toast.service';
import { ToastConfig } from '../../models/types.type';

@Component({
  selector: 'app-toast-message',
  standalone: false,
  templateUrl: './toast-message.component.html',
  styleUrl: './toast-message.component.sass',
  host: {
    class: 'toast'
  }
})
export class ToastMessageComponent {
  
  private readonly toastService: ToastService = inject(ToastService)
  public toast?: ToastConfig
  

}
