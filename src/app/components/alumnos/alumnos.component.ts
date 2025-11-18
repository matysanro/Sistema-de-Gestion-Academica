import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DataService, Alumno, Carrera, Inscripcion, Materia } from '../../services/data.service';
import { combineLatest } from 'rxjs';
import { AlumnoDialogComponent } from './alumno-dialog.component';

@Component({
  selector: 'app-alumnos',
  templateUrl: './alumnos.component.html',
  styleUrl: './alumnos.component.scss'
})
export class AlumnosComponent implements OnInit {
  grupos: { letra: string; alumnos: Array<Alumno & { carreraNombre: string; materiasCount: number }> }[] = [];

  private alumnos: Alumno[] = [];
  carreras: Carrera[] = [];
  private inscripciones: Inscripcion[] = [];
  private materias: Materia[] = [];
  selectedCarreraId: number | null = null;
  searchText: string = '';
  private expanded = new Set<number>();

  constructor(private dataService: DataService, private dialog: MatDialog, private snack: MatSnackBar) {}

  ngOnInit(): void {
    combineLatest([
      this.dataService.getAlumnos(),
      this.dataService.getCarreras(),
      this.dataService.getInscripciones(),
      this.dataService.getMaterias()
    ]).subscribe(([alumnos, carreras, inscripciones, materias]) => {
      this.alumnos = alumnos;
      this.carreras = carreras;
      this.inscripciones = inscripciones;
      this.materias = materias;
      this.rebuildGroups();
    });
  }

  private rebuildGroups() {
    const carreraMap = new Map<number, string>(this.carreras.map(c => [c.id, c.nombre]));
    const byCarrera = this.selectedCarreraId
      ? this.alumnos.filter(a => a.carreraId === this.selectedCarreraId)
      : this.alumnos;
    const term = this.normalize(this.searchText.trim());
    const filtered = term
      ? byCarrera.filter(a =>
          this.normalize(`${a.apellido} ${a.nombre}`).includes(term) ||
          this.normalize(`${a.nombre} ${a.apellido}`).includes(term)
        )
      : byCarrera;
    const decorated = filtered.map(a => ({
      ...a,
      carreraNombre: carreraMap.get(a.carreraId) || '-',
      materiasCount: this.inscripciones.filter(i => i.alumnoId === a.id).length
    }));
    const map = new Map<string, Array<Alumno & { carreraNombre: string; materiasCount: number }>>();
    for (const a of decorated) {
      const letter = (a.apellido?.charAt(0)?.toUpperCase() || '#');
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(a);
    }
    const letras = Array.from(map.keys()).sort((x, y) => x.localeCompare(y));
    this.grupos = letras.map(letra => ({
      letra,
      alumnos: map.get(letra)!.sort((x, y) => x.apellido.localeCompare(y.apellido) || x.nombre.localeCompare(y.nombre))
    }));
  }

  onCarreraFilterChange(id: number | null) {
    this.selectedCarreraId = id;
    this.rebuildGroups();
  }

  onSearchChange(text: string) {
    this.searchText = text ?? '';
    this.rebuildGroups();
  }

  get carreraFilterActive(): boolean {
    return this.selectedCarreraId !== null;
  }

  get searchFilterActive(): boolean {
    return !!this.searchText.trim();
  }

  private normalize(s: string): string {
    return (s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  // UI helpers
  toggleDetails(alumnoId: number) {
    if (this.expanded.has(alumnoId)) this.expanded.delete(alumnoId); else this.expanded.add(alumnoId);
  }
  isExpanded(alumnoId: number): boolean { return this.expanded.has(alumnoId); }
  materiasDeAlumno(alumnoId: number): Materia[] {
    const ids = this.inscripciones.filter(i => i.alumnoId === alumnoId).map(i => i.materiaId);
    return this.materias.filter(m => ids.includes(m.id)).sort((a,b) => a.anio - b.anio || a.nombre.localeCompare(b.nombre));
  }

  add() {
    const ref = this.dialog.open(AlumnoDialogComponent, { width: '520px' });
    ref.afterClosed().subscribe((val?: Omit<Alumno, 'id'>) => {
      if (!val) return;
      this.dataService.addAlumno(val);
      this.snack.open('Alumno agregado', 'OK', { duration: 1500 });
    });
  }

  edit(row: Alumno) {
    const ref = this.dialog.open(AlumnoDialogComponent, { width: '520px', data: { alumno: row } });
    ref.afterClosed().subscribe((val?: Alumno) => {
      if (!val) return;
      this.dataService.updateAlumno(val);
      this.snack.open('Alumno actualizado', 'OK', { duration: 1500 });
    });
  }

  remove(row: Alumno) {
    if (!confirm(`¿Eliminar alumno ${row.nombre} ${row.apellido}?`)) return;
    this.dataService.deleteAlumno(row.id);
    this.snack.open('Alumno eliminado', 'OK', { duration: 1500 });
  }

  export(format: 'csv' | 'pdf') {
    this.snack.open(`Exportación ${format.toUpperCase()} disponible próximamente`, 'OK', { duration: 2000 });
  }
}

