import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InicioComponent } from './components/inicio/inicio.component';
import { AlumnosComponent } from './components/alumnos/alumnos.component';
import { MateriasComponent } from './components/materias/materias.component';
import { ProfesoresComponent } from './components/profesores/profesores.component';
import { CarrerasComponent } from './components/carreras/carreras.component';
import { InscripcionesComponent } from './components/inscripciones/inscripciones.component';
import { AsistenciaComponent } from './components/asistencia/asistencia.component';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './services/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent, data: { animation: 'Login' } },
  { path: '', component: InicioComponent, canActivate: [AuthGuard], data: { animation: 'Inicio' } },
  { path: 'inicio', component: InicioComponent, canActivate: [AuthGuard], data: { animation: 'Inicio' } },
  { path: 'alumnos', component: AlumnosComponent, canActivate: [AuthGuard], data: { animation: 'Alumnos' } },
  { path: 'materias', component: MateriasComponent, canActivate: [AuthGuard], data: { animation: 'Materias' } },
  { path: 'carreras', component: CarrerasComponent, canActivate: [AuthGuard], data: { animation: 'Carreras' } },
  { path: 'profesores', component: ProfesoresComponent, canActivate: [AuthGuard], data: { animation: 'Profesores' } },
  { path: 'inscripciones', component: InscripcionesComponent, canActivate: [AuthGuard], data: { animation: 'Inscripciones' } },
  { path: 'asistencia', component: AsistenciaComponent, canActivate: [AuthGuard], data: { animation: 'Asistencia' } },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
