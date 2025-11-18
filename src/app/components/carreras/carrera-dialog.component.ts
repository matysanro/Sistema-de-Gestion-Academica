import { Component, Inject } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Carrera } from '../../services/data.service';

@Component({
  selector: 'app-carrera-dialog',
  templateUrl: './carrera-dialog.component.html',
  styleUrl: './carrera-dialog.component.scss'
})
export class CarreraDialogComponent {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CarreraDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data?: { carrera?: Carrera }
  ) {
    this.form = this.fb.group({
      id: [data?.carrera?.id ?? 0],
      nombre: [data?.carrera?.nombre ?? '', Validators.required],
      duracion: [data?.carrera?.duracion ?? 5, [Validators.required]],
    });
  }

  save() {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value);
  }
}
