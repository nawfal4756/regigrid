import { Injectable } from '@angular/core';
import { NbGlobalPhysicalPosition, NbToastrService } from '@nebular/theme';

@Injectable({
  providedIn: 'root',
})
export class UiService {
  config = {
    position: NbGlobalPhysicalPosition.TOP_RIGHT,
    duration: 5000,
    destroyByClick: true,
  };
  constructor(private toastService: NbToastrService) {}

  showSuccessToast(message: string) {
    this.toastService.show(message, 'Success', {
      ...this.config,
      status: 'success',
    });
  }

  showErrorToast(message: string) {
    this.toastService.show(message, 'Error', {
      ...this.config,
      status: 'danger',
      icon: 'close-outline',
    });
  }
}
