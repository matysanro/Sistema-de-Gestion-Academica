import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Alumno, Carrera, DataService } from '../../services/data.service';

@Component({
  selector: 'app-alumno-dialog',
  templateUrl: './alumno-dialog.component.html',
  styleUrl: './alumno-dialog.component.scss'
})
export class AlumnoDialogComponent implements OnInit {
  form!: FormGroup;
  carreras: Carrera[] = [];

  estados = ['Activo', 'Inactivo'];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AlumnoDialogComponent>,
    private dataService: DataService,
    @Inject(MAT_DIALOG_DATA) public data?: { alumno?: Alumno }
  ) {
    this.form = this.fb.group({
      id: [data?.alumno?.id ?? 0],
      nombre: [data?.alumno?.nombre ?? '', Validators.required],
      apellido: [data?.alumno?.apellido ?? '', Validators.required],
      dni: [data?.alumno?.dni ?? '', Validators.required],
      fechaNacimiento: [data?.alumno?.fechaNacimiento ? new Date(data!.alumno!.fechaNacimiento) : null, Validators.required],
      domicilio: [data?.alumno?.domicilio ?? ''],
      localidad: [data?.alumno?.localidad ?? ''],
      email: [data?.alumno?.email ?? '', [Validators.required, Validators.email]],
      telefono: [data?.alumno?.telefono ?? ''],
      carreraId: [data?.alumno?.carreraId ?? null, Validators.required],
      estado: [data?.alumno?.estado ?? 'Activo', Validators.required]
    });
  }

  ngOnInit(): void {
    this.dataService.getCarreras().subscribe(c => (this.carreras = c));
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
