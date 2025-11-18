import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { combineLatest } from 'rxjs';
import { DataService, Materia, Alumno, Inscripcion, Carrera } from '../../services/data.service';

@Component({
  selector: 'app-asistencia',
  templateUrl: './asistencia.component.html',
  styleUrl: './asistencia.component.scss'
})
export class AsistenciaComponent implements OnInit {
  form!: FormGroup;
  materias: Materia[] = [];
  alumnos: Alumno[] = [];
  inscripciones: Inscripcion[] = [];
  carreras: Carrera[] = [];

  presentes = new Map<number, boolean>(); // alumnoId -> presente
  private lastCarreraId: number | null = null;
  private lastAnio: 'all' | number = 'all';

  constructor(private fb: FormBuilder, private data: DataService, private snack: MatSnackBar) {
    const hoy = new Date();
    const iso = `${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}`;
    this.form = this.fb.group({
      carreraId: [null as number | null],
      anio: ['all' as 'all' | number],
      materiaId: [null as number | null],
      fecha: [iso]
    });
  }

  ngOnInit(): void {
    combineLatest([
      this.data.getMaterias(),
      this.data.getAlumnos(),
      this.data.getInscripciones(),
      this.data.getAsistencias(),
      this.data.getCarreras()
    ]).subscribe(([materias, alumnos, insc, _, carreras]) => {
      this.materias = materias;
      this.alumnos = alumnos;
      this.inscripciones = insc;
      this.carreras = carreras;
      this.cargarAsistencias();
    });

    this.form.valueChanges.subscribe(val => {
      // Si cambian filtros de carrera/año, reseteo materia seleccionada
      if (val.carreraId !== this.lastCarreraId || val.anio !== this.lastAnio) {
        this.lastCarreraId = val.carreraId;
        this.lastAnio = val.anio;
        this.form.patchValue({ materiaId: null }, { emitEvent: false });
      }
      this.cargarAsistencias();
    });
  }

  private cargarAsistencias() {
    this.presentes.clear();
    const materiaId = this.form.value.materiaId as number | null;
    const fecha = this.form.value.fecha as string;
    if (!materiaId || !fecha) return;
    const existentes = this.data.getAsistenciasPor(materiaId, fecha);
    existentes.forEach(a => this.presentes.set(a.alumnoId, a.presente));
  }

  alumnosDeMateria(): Alumno[] {
    const materiaId = this.form.value.materiaId as number | null;
    if (!materiaId) return [];
    const ids = this.inscripciones.filter(i => i.materiaId === materiaId).map(i => i.alumnoId);
    return this.alumnos
      .filter(a => ids.includes(a.id))
      .sort((x,y) => x.apellido.localeCompare(y.apellido) || x.nombre.localeCompare(y.nombre));
  }

  materiasFiltradas(): Materia[] {
    const carreraId = this.form.value.carreraId as number | null;
    const anio = this.form.value.anio as ('all' | number);
    let list = this.materias;
    if (carreraId) list = list.filter(m => m.carreraId === carreraId);
    if (anio !== 'all') list = list.filter(m => m.anio === anio);
    return list.sort((a,b) => a.anio - b.anio || a.nombre.localeCompare(b.nombre));
  }

  toggle(alumnoId: number, checked: boolean) {
    this.presentes.set(alumnoId, checked);
  }

  guardar() {
    const materiaId = this.form.value.materiaId as number | null;
    const fecha = this.form.value.fecha as string;
    if (!materiaId || !fecha) return;
    const registros = this.alumnosDeMateria().map(a => ({ alumnoId: a.id, presente: this.presentes.get(a.id) ?? false }));
    this.data.setAsistenciasPor(materiaId, fecha, registros);
    this.snack.open('Asistencia guardada', 'OK', { duration: 1500 });
  }

  // Stats
  get totalAlumnos(): number { return this.alumnosDeMateria().length; }
  get presentesCount(): number {
    return this.alumnosDeMateria().filter(a => this.presentes.get(a.id) === true).length;
  }
  get porcentaje(): number { return this.totalAlumnos ? Math.round((this.presentesCount / this.totalAlumnos) * 100) : 0; }

  marcarTodos(checked: boolean) {
    this.alumnosDeMateria().forEach(a => this.presentes.set(a.id, checked));
  }

  // Helpers for template
  get duracionCarreraSeleccionada(): number {
    const id = this.form.value.carreraId as number | null;
    const c = this.carreras.find(cc => cc.id === id);
    return c?.duracion ?? 5;
  }
  years(): number[] { return Array.from({ length: this.duracionCarreraSeleccionada }, (_, i) => i + 1); }

}
