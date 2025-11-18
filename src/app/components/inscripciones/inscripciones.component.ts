import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { combineLatest } from 'rxjs';
import { DataService, Alumno, Materia, Carrera, Inscripcion } from '../../services/data.service';

@Component({
  selector: 'app-inscripciones',
  templateUrl: './inscripciones.component.html',
  styleUrl: './inscripciones.component.scss'
})
export class InscripcionesComponent implements OnInit {
  alumnos: Alumno[] = [];
  carreras: Carrera[] = [];
  materias: Materia[] = [];
  inscripciones: Inscripcion[] = [];

  form!: FormGroup;

  constructor(private fb: FormBuilder, private data: DataService, private snack: MatSnackBar) {
    this.form = this.fb.group({ alumnoId: [null as number | null], anio: ['all' as 'all' | number] });
  }

  ngOnInit(): void {
    combineLatest([
      this.data.getAlumnos(),
      this.data.getCarreras(),
      this.data.getMaterias(),
      this.data.getInscripciones()
    ]).subscribe(([alumnos, carreras, materias, inscripciones]) => {
      this.alumnos = alumnos;
      this.carreras = carreras;
      this.materias = materias;
      this.inscripciones = inscripciones;
    });
  }

  get alumnoSeleccionado(): Alumno | undefined {
    const id = this.form.value.alumnoId as number | null;
    return this.alumnos.find(a => a.id === id);
  }

  get carreraDelAlumno(): Carrera | undefined {
    const a = this.alumnoSeleccionado;
    return a ? this.carreras.find(c => c.id === a.carreraId) : undefined;
  }

  materiasDisponibles(): Materia[] {
    const a = this.alumnoSeleccionado;
    if (!a) return [];
    const selectedAnio = this.form.value.anio;
    return this.materias
      .filter(m => m.carreraId === a.carreraId)
      .filter(m => selectedAnio === 'all' ? true : m.anio === selectedAnio)
      .sort((x, y) => x.anio - y.anio || x.nombre.localeCompare(y.nombre));
  }

  inscripcionesDelAlumno(): Inscripcion[] {
    const a = this.alumnoSeleccionado;
    if (!a) return [];
    return this.inscripciones.filter(i => i.alumnoId === a.id);
  }

  isInscripto(materiaId: number): boolean {
    const a = this.alumnoSeleccionado;
    if (!a) return false;
    return this.inscripciones.some(i => i.alumnoId === a.id && i.materiaId === materiaId);
  }

  inscribir(materia: Materia) {
    const a = this.alumnoSeleccionado;
    if (!a) return;
    if (this.isInscripto(materia.id)) return;
    this.data.addInscripcion({ alumnoId: a.id, materiaId: materia.id });
    this.snack.open('Inscripción realizada', 'OK', { duration: 1500 });
  }

  quitar(insc: Inscripcion) {
    this.data.deleteInscripcion(insc.id);
    this.snack.open('Inscripción eliminada', 'OK', { duration: 1500 });
  }

  getMateriaNombre(id: number): string {
    return this.materias.find(m => m.id === id)?.nombre ?? String(id);
  }

  getMateriaAnio(id: number): number | string {
    const m = this.materias.find(mm => mm.id === id);
    return m ? m.anio : '-';
  }

  export(format: 'csv' | 'pdf') {
    this.snack.open(`Exportación ${format.toUpperCase()} disponible en la próxima versión`, 'OK', { duration: 2000 });
  }
}

