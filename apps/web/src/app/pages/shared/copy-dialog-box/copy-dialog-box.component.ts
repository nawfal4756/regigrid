import { Component, Inject, Input } from '@angular/core';
import { Clipboard } from '@angular/cdk/clipboard';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

interface DialogData {
  title: string;
  key: string;
}

@Component({
  selector: 'app-copy-dialog-box',
  templateUrl: './copy-dialog-box.component.html',
  styleUrls: ['./copy-dialog-box.component.scss'],
})
export class CopyDialogBoxComponent {
  copied = false;

  constructor(
    public dialogRef: MatDialogRef<CopyDialogBoxComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private clipboard: Clipboard,
  ) {}

  copyKey() {
    this.clipboard.copy(this.data.key);
    this.copied = true;
    setTimeout(() => (this.copied = false), 2000); // Reset copied state after 2 seconds
  }
}
