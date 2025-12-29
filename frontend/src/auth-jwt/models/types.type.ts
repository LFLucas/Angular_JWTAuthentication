
// Toast Types

export type ToastStatus = 'error'|'success'|'warning'|'info'

export type ToastPriority = 'high'|'mid'|'low'

export type ToastConfig = {
  status: ToastStatus,
  message: string,
  timeout: number
}