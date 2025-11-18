import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Carrera, Materia, DataService } from '../../services/data.service';

@Component({
  selector: 'app-materia-dialog',
  templateUrl: './materia-dialog.component.html',
  styleUrl: './materia-dialog.component.scss'
})
export class MateriaDialogComponent implements OnInit {
  form!: FormGroup;
  carreras: Carrera[] = [];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<MateriaDialogComponent>,
    private dataService: DataService,
    @Inject(MAT_DIALOG_DATA) public data?: { materia?: Materia }
  ) {
    this.form = this.fb.group({
      id: [data?.materia?.id ?? 0],
      nombre: [data?.materia?.nombre ?? '', Validators.required],
      carreraId: [data?.materia?.carreraId ?? null, Validators.required],
      anio: [data?.materia?.anio ?? 1, [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.dataService.getCarreras().subscribe(c => (this.carreras = c));
  }

  save() {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value);
  }
}
