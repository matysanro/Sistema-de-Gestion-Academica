import { Component, OnInit } from '@angular/core';
import { DataService, Materia, Carrera } from '../../services/data.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { combineLatest } from 'rxjs';
import { MateriaDialogComponent } from './materia-dialog.component';

@Component({
  selector: 'app-materias',
  templateUrl: './materias.component.html',
  styleUrl: './materias.component.scss'
})
export class MateriasComponent implements OnInit {
  carreras: Carrera[] = [];
  materias: Materia[] = [];
  grupos: { carrera: Carrera; materias: Materia[] }[] = [];
  selectedCarreraId: number | null = null;
  selectedAnio: 'all' | number = 'all';

  constructor(private dataService: DataService, private dialog: MatDialog, private snack: MatSnackBar) {}

  ngOnInit(): void {
    combineLatest([
      this.dataService.getCarreras(),
      this.dataService.getMaterias()
    ]).subscribe(([carreras, materias]) => {
      this.carreras = carreras;
      this.materias = materias;
      this.rebuild();
    });
  }

  rebuild() {
    const carrerasFiltradas = this.selectedCarreraId
      ? this.carreras.filter(c => c.id === this.selectedCarreraId)
      : this.carreras;
    this.grupos = carrerasFiltradas
      .map(carrera => ({
        carrera,
        materias: this.materias
          .filter(mt => mt.carreraId === carrera.id)
          .filter(mt => this.selectedAnio === 'all' ? true : mt.anio === this.selectedAnio)
          .sort((a,b) => a.anio - b.anio || a.nombre.localeCompare(b.nombre))
      }))
      .filter(g => g.materias.length > 0);
  }

  onCarreraChange(id: number | null) { this.selectedCarreraId = id; this.rebuild(); }
  onAnioChange(anio: 'all' | number) { this.selectedAnio = anio; this.rebuild(); }

  get carreraFilterActive(): boolean {
    return this.selectedCarreraId !== null;
  }

  get anioFilterActive(): boolean {
    return this.selectedAnio !== 'all';
  }

  get years(): number[] {
    if (this.selectedCarreraId) {
      const dur = this.carreras.find(c => c.id === this.selectedCarreraId)?.duracion;
      if (dur) return Array.from({ length: dur }, (_, i) => i + 1);
    }
    const max = this.materias.reduce((mx, m) => Math.max(mx, m.anio || 1), 1);
    return Array.from({ length: max }, (_, i) => i + 1);
  }

  add() {
    const ref = this.dialog.open(MateriaDialogComponent, { width: '520px' });
    ref.afterClosed().subscribe((val?: Omit<Materia, 'id'>) => {
      if (!val) return;
      this.dataService.addMateria(val);
      this.snack.open('Materia agregada', 'OK', { duration: 1500 });
    });
  }

  edit(m: Materia) {
    const ref = this.dialog.open(MateriaDialogComponent, { width: '520px', data: { materia: m } });
    ref.afterClosed().subscribe((val?: Materia) => {
      if (!val) return;
      this.dataService.updateMateria(val);
      this.snack.open('Materia actualizada', 'OK', { duration: 1500 });
    });
  }

  remove(m: Materia) {
    if (!confirm(`¿Eliminar materia ${m.nombre}?`)) return;
    this.dataService.deleteMateria(m.id);
    this.snack.open('Materia eliminada', 'OK', { duration: 1500 });
  }

  export(format: 'csv' | 'pdf') {
    this.snack.open(`Exportación ${format.toUpperCase()} en preparación`, 'OK', { duration: 2000 });
  }
}

