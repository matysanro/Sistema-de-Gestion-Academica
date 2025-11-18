import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DataService, Carrera, Materia } from '../../services/data.service';
import { CarreraDialogComponent } from './carrera-dialog.component';

@Component({
  selector: 'app-carreras',
  templateUrl: './carreras.component.html',
  styleUrl: './carreras.component.scss'
})
export class CarrerasComponent implements OnInit {
  carreras: Carrera[] = [];
  materias: Materia[] = [];

  constructor(private dataService: DataService, private dialog: MatDialog, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.dataService.getCarreras().subscribe(c => (this.carreras = c));
    this.dataService.getMaterias().subscribe(m => (this.materias = m));
  }

  countMaterias(carreraId: number): number {
    return this.materias.filter(m => m.carreraId === carreraId).length;
  }

  add() {
    const ref = this.dialog.open(CarreraDialogComponent, { width: '420px' });
    ref.afterClosed().subscribe((val?: Omit<Carrera, 'id'>) => {
      if (!val) return;
      this.dataService.addCarrera(val);
      this.snack.open('Carrera agregada', 'OK', { duration: 1500 });
    });
  }

  edit(c: Carrera) {
    const ref = this.dialog.open(CarreraDialogComponent, { width: '420px', data: { carrera: c } });
    ref.afterClosed().subscribe((val?: Carrera) => {
      if (!val) return;
      this.dataService.updateCarrera(val);
      this.snack.open('Carrera actualizada', 'OK', { duration: 1500 });
    });
  }

  remove(c: Carrera) {
    if (!confirm(`¿Eliminar carrera ${c.nombre}? Se eliminarán sus materias.`)) return;
    this.dataService.deleteCarrera(c.id);
    this.snack.open('Carrera eliminada', 'OK', { duration: 1500 });
  }

  export(format: 'csv' | 'pdf') {
    this.snack.open(`Reporte ${format.toUpperCase()} disponible próximamente`, 'OK', { duration: 2000 });
  }
}
