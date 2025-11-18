import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DataService, Profesor, Materia } from '../../services/data.service';
import { ProfesorDialogComponent } from './profesor-dialog.component';

@Component({
  selector: 'app-profesores',
  templateUrl: './profesores.component.html',
  styleUrl: './profesores.component.scss'
})
export class ProfesoresComponent implements OnInit {
  private profesores: Profesor[] = [];
  filteredProfesores: Profesor[] = [];
  materias: Materia[] = [];
  searchText = '';
  private expanded = new Set<number>();

  constructor(private dataService: DataService, private dialog: MatDialog, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.dataService.getProfesores().subscribe(p => {
      this.profesores = p;
      this.applyFilter();
    });
    this.dataService.getMaterias().subscribe(m => (this.materias = m));
  }

  add() {
    const ref = this.dialog.open(ProfesorDialogComponent, { width: '520px' });
    ref.afterClosed().subscribe((val?: Omit<Profesor, 'id'>) => {
      if (!val) return;
      this.dataService.addProfesor(val);
      this.snack.open('Profesor agregado', 'OK', { duration: 1500 });
    });
  }

  edit(p: Profesor) {
    const ref = this.dialog.open(ProfesorDialogComponent, { width: '520px', data: { profesor: p } });
    ref.afterClosed().subscribe((val?: Profesor) => {
      if (!val) return;
      this.dataService.updateProfesor(val);
      this.snack.open('Profesor actualizado', 'OK', { duration: 1500 });
    });
  }

  remove(p: Profesor) {
    if (!confirm(`¿Eliminar profesor ${p.nombre}?`)) return;
    this.dataService.deleteProfesor(p.id);
    this.snack.open('Profesor eliminado', 'OK', { duration: 1500 });
  }

  getMateriaNombre(id: number): string {
    return this.materias.find(m => m.id === id)?.nombre ?? String(id);
  }

  toggleDetails(id: number) {
    if (this.expanded.has(id)) this.expanded.delete(id);
    else this.expanded.add(id);
  }
  isExpanded(id: number): boolean {
    return this.expanded.has(id);
  }

  export(format: 'csv' | 'pdf') {
    this.snack.open(`Reporte ${format.toUpperCase()} disponible próximamente`, 'OK', { duration: 2000 });
  }

  onSearchChange(value: string) {
    this.searchText = value ?? '';
    this.applyFilter();
  }

  clearSearch() {
    this.searchText = '';
    this.applyFilter();
  }

  private applyFilter() {
    const term = this.normalize(this.searchText);
    this.filteredProfesores = term
      ? this.profesores.filter(p => this.normalize(`${p.nombre} ${p.apellido}`).includes(term))
      : [...this.profesores];
  }

  private normalize(value: string): string {
    return (value || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }
}
