import { Component, Inject } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Profesor, Materia, DataService } from '../../services/data.service';

@Component({
  selector: 'app-profesor-dialog',
  templateUrl: './profesor-dialog.component.html',
  styleUrl: './profesor-dialog.component.scss'
})
export class ProfesorDialogComponent {
  form!: FormGroup;
  materias: Materia[] = [];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ProfesorDialogComponent>,
    private dataService: DataService,
    @Inject(MAT_DIALOG_DATA) public data?: { profesor?: Profesor }
  ) {
    this.form = this.fb.group({
      id: [data?.profesor?.id ?? 0],
      nombre: [data?.profesor?.nombre ?? '', Validators.required],
      apellido: [data?.profesor?.apellido ?? '', Validators.required],
      dni: [data?.profesor?.dni ?? '', Validators.required],
      fechaNacimiento: [data?.profesor?.fechaNacimiento ? new Date(data!.profesor!.fechaNacimiento) : null, Validators.required],
      domicilio: [data?.profesor?.domicilio ?? ''],
      localidad: [data?.profesor?.localidad ?? ''],
      email: [data?.profesor?.email ?? '', [Validators.required, Validators.email]],
      telefono: [data?.profesor?.telefono ?? ''],
      especialidad: [data?.profesor?.especialidad ?? '', Validators.required],
      materiasIds: [data?.profesor?.materiasIds ?? []]
    });
    this.dataService.getMaterias().subscribe(m => (this.materias = m));
  }

  save() {
    if (this.form.invalid) return;
    const val = { ...this.form.value } as any;
    if (val.fechaNacimiento instanceof Date) {
      const d = val.fechaNacimiento as Date;
      const yyyy = d.getFullYear();
      const mm = (d.getMonth() + 1).toString().padStart(2, '0');
      const dd = d.getDate().toString().padStart(2, '0');
      val.fechaNacimiento = `${yyyy}-${mm}-${dd}`;
    }
    this.dialogRef.close(val);
  }
}
