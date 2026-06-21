import { Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <div class="dialog-wrapper">
      <mat-icon class="warn-icon">warning</mat-icon>
      <h2 mat-dialog-title>Delete Product</h2>
      <mat-dialog-content>
        <p>Are you sure you want to delete <strong>{{ data.name }}</strong>?</p>
        <p class="hint">This action cannot be undone.</p>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-stroked-button (click)="close(false)">Cancel</button>
        <button mat-raised-button color="warn" (click)="close(true)">
          <mat-icon>delete</mat-icon> Delete
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .dialog-wrapper { padding: 8px; text-align: center; }
    .warn-icon { font-size: 48px; width: 48px; height: 48px; color: #f44336; margin-bottom: 8px; }
    h2 { margin: 0 0 4px; }
    .hint { color: #999; font-size: 13px; margin: 4px 0 0; }
    mat-dialog-actions { justify-content: center !important; gap: 8px; padding-bottom: 16px; }
  `],
})
export class ConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { name: string }
  ) {}

  close(result: boolean): void {
    this.dialogRef.close(result);
  }
}
