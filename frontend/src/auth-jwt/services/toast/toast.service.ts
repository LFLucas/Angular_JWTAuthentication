import { ApplicationRef, createComponent, inject, Injectable, Injector } from '@angular/core';
import { ToastConfig } from '../../models/types.type';
import { Subject } from 'rxjs';
import { ToastMessageComponent } from '../../components/toast-message/toast-message.component';

@Injectable({
  providedIn: 'root',
})
export class ToastService {

  private readonly appRef: ApplicationRef = inject(ApplicationRef)
  private readonly injector: Injector = inject(Injector)

  async show(toast: ToastConfig){
    const componentRef = createComponent(ToastMessageComponent, {
      environmentInjector: this.appRef.injector
    })
    
    componentRef.instance.toast = toast
    this.appRef.attachView(componentRef.hostView)
    const domElement = (componentRef.hostView as any).rootNodes[0] as HTMLElement
    document.body.appendChild(domElement)
    
    requestAnimationFrame(() => {
      domElement.classList.add('toast', 'shown', toast.status)
    })
    
    setTimeout(() => {
      domElement.classList.remove('shown')
    }, toast.timeout)
    
    setTimeout(() => {
      this.appRef.detachView(componentRef.hostView)
      componentRef.destroy()
    }, toast.timeout + 400)
  }

  
}