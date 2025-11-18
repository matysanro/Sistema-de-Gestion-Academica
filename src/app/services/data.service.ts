import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';

export interface Alumno {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
  fechaNacimiento: string; // ISO yyyy-MM-dd
  domicilio: string;
  localidad: string;
  email: string;
  telefono: string;
  carreraId: number;
  estado: 'Activo' | 'Inactivo';
}

export interface Carrera {
  id: number;
  nombre: string;
  duracion: number; // años
}

export interface Materia {
  id: number;
  nombre: string;
  carreraId: number;
  anio: number; // año dentro de la carrera
}

export interface Profesor {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
  fechaNacimiento: string; // ISO yyyy-MM-dd
  domicilio: string;
  localidad: string;
  email: string;
  telefono: string;
  especialidad: string;
  materiasIds: number[];
}

export interface Inscripcion {
  id: number;
  alumnoId: number;
  materiaId: number;
  fecha?: string; // ISO
}

export interface Asistencia {
  id: number;
  materiaId: number;
  fecha: string; // ISO yyyy-MM-dd
  alumnoId: number;
  presente: boolean;
}

@Injectable({ providedIn: 'root' })
export class DataService {
  constructor() {}

  // In-memory state
  private carreras: Carrera[] = [
    { id: 1, nombre: 'Ingeniería', duracion: 5 },
    { id: 2, nombre: 'Derecho', duracion: 5 },
    { id: 3, nombre: 'Medicina', duracion: 6 },
    { id: 4, nombre: 'Arquitectura', duracion: 5 },
    { id: 5, nombre: 'Economía', duracion: 5 },
  ];
  private materias: Materia[] = [
    { id: 101, nombre: 'Matemática I', carreraId: 1, anio: 1 },
    { id: 102, nombre: 'Programación', carreraId: 1, anio: 1 },
    { id: 103, nombre: 'Física', carreraId: 1, anio: 1 },
    { id: 201, nombre: 'Derecho Civil I', carreraId: 2, anio: 1 },
    { id: 202, nombre: 'Historia del Derecho', carreraId: 2, anio: 1 },
    { id: 301, nombre: 'Biología', carreraId: 3, anio: 1 },
    { id: 302, nombre: 'Anatomía', carreraId: 3, anio: 1 },
    { id: 401, nombre: 'Diseño I', carreraId: 4, anio: 1 },
    { id: 402, nombre: 'Historia de la Arquitectura', carreraId: 4, anio: 1 },
    { id: 501, nombre: 'Microeconomía I', carreraId: 5, anio: 1 },
    { id: 502, nombre: 'Macroeconomía I', carreraId: 5, anio: 1 },
    { id: 503, nombre: 'Estadística', carreraId: 5, anio: 1 },
  ];
  private alumnos: Alumno[] = [
    { id: 1, nombre: 'María', apellido: 'Gómez', dni: '30111222', fechaNacimiento: '1998-05-10', domicilio: 'Calle 1', localidad: 'Ciudad A', email: 'maria.gomez@uni.edu', telefono: '111-111', carreraId: 1, estado: 'Activo' },
    { id: 2, nombre: 'Juan', apellido: 'Pérez', dni: '29222333', fechaNacimiento: '1997-08-21', domicilio: 'Calle 2', localidad: 'Ciudad B', email: 'juan.perez@uni.edu', telefono: '222-222', carreraId: 2, estado: 'Inactivo' },
    { id: 3, nombre: 'Lucía', apellido: 'Martínez', dni: '31222444', fechaNacimiento: '1999-03-15', domicilio: 'Calle 3', localidad: 'Ciudad C', email: 'lucia.martinez@uni.edu', telefono: '333-333', carreraId: 3, estado: 'Activo' },
    { id: 4, nombre: 'Carlos', apellido: 'López', dni: '30123456', fechaNacimiento: '1998-11-30', domicilio: 'Calle 4', localidad: 'Ciudad D', email: 'carlos.lopez@uni.edu', telefono: '444-444', carreraId: 4, estado: 'Activo' },
    { id: 5, nombre: 'Ana', apellido: 'Suárez', dni: '29555111', fechaNacimiento: '1997-01-05', domicilio: 'Calle 5', localidad: 'Ciudad E', email: 'ana.suarez@uni.edu', telefono: '555-555', carreraId: 5, estado: 'Inactivo' },
  ];
  private profesores: Profesor[] = [
    { id: 1, nombre: 'Alberto', apellido: 'Ruiz', dni: '23111222', fechaNacimiento: '1980-04-12', domicilio: 'Av. Central 100', localidad: 'Ciudad A', email: 'aruiz@uni.edu', telefono: '123-456', especialidad: 'Algoritmos', materiasIds: [101,102] },
    { id: 2, nombre: 'Sofía', apellido: 'Díaz', dni: '26123456', fechaNacimiento: '1985-09-02', domicilio: 'Calle Norte 55', localidad: 'Ciudad B', email: 'sdiaz@uni.edu', telefono: '321-654', especialidad: 'Redes', materiasIds: [102] },
    { id: 3, nombre: 'Pedro', apellido: 'Sosa', dni: '24111333', fechaNacimiento: '1978-12-20', domicilio: 'Pje. 3', localidad: 'Ciudad C', email: 'psosa@uni.edu', telefono: '987-111', especialidad: 'Derecho Civil', materiasIds: [201,202] },
    { id: 4, nombre: 'Carla', apellido: 'Núñez', dni: '27111999', fechaNacimiento: '1983-06-22', domicilio: 'Ruta 9 km 10', localidad: 'Ciudad D', email: 'cnunez@uni.edu', telefono: '777-999', especialidad: 'Diseño', materiasIds: [401] },
  ];
  private inscripciones: Inscripcion[] = [];
  private asistencias: Asistencia[] = [];

  private carreras$ = new BehaviorSubject<Carrera[]>([...this.carreras]);
  private materias$ = new BehaviorSubject<Materia[]>([...this.materias]);
  private alumnos$ = new BehaviorSubject<Alumno[]>([...this.alumnos]);
  private profesores$ = new BehaviorSubject<Profesor[]>([...this.profesores]);
  private inscripciones$ = new BehaviorSubject<Inscripcion[]>([...this.inscripciones]);
  private asistencias$ = new BehaviorSubject<Asistencia[]>([...this.asistencias]);

  private carreraSeq = Math.max(...this.carreras.map(c => c.id));
  private materiaSeq = Math.max(...this.materias.map(m => m.id));
  private alumnoSeq = Math.max(...this.alumnos.map(a => a.id));
  private profesorSeq = Math.max(...this.profesores.map(p => p.id));
  private inscripcionSeq = 0;
  private asistenciaSeq = 0;

  // Query
  getCarreras(): Observable<Carrera[]> { return this.carreras$.asObservable(); }
  getMaterias(): Observable<Materia[]> { return this.materias$.asObservable(); }
  getAlumnos(): Observable<Alumno[]> { return this.alumnos$.asObservable(); }
  getProfesores(): Observable<Profesor[]> { return this.profesores$.asObservable(); }
  getInscripciones(): Observable<Inscripcion[]> { return this.inscripciones$.asObservable(); }
  getAsistencias(): Observable<Asistencia[]> { return this.asistencias$.asObservable(); }

  // Carreras CRUD
  addCarrera(payload: Omit<Carrera, 'id'>): Carrera {
    const item: Carrera = { ...payload, id: ++this.carreraSeq };
    this.carreras.push(item);
    this.carreras$.next([...this.carreras]);
    return item;
  }
  updateCarrera(payload: Carrera): void {
    const idx = this.carreras.findIndex(c => c.id === payload.id);
    if (idx > -1) {
      this.carreras[idx] = { ...payload };
      this.carreras$.next([...this.carreras]);
    }
  }
  deleteCarrera(id: number): void {
    this.carreras = this.carreras.filter(c => c.id !== id);
    // Cascade delete materias of this carrera
    const before = this.materias.length;
    this.materias = this.materias.filter(m => m.carreraId !== id);
    if (this.materias.length !== before) this.materias$.next([...this.materias]);
    this.carreras$.next([...this.carreras]);
  }

  // Materias CRUD
  addMateria(payload: Omit<Materia, 'id'>): Materia {
    const item: Materia = { ...payload, id: ++this.materiaSeq };
    this.materias.push(item);
    this.materias$.next([...this.materias]);
    return item;
  }
  updateMateria(payload: Materia): void {
    const idx = this.materias.findIndex(m => m.id === payload.id);
    if (idx > -1) {
      this.materias[idx] = { ...payload };
      this.materias$.next([...this.materias]);
    }
  }
  deleteMateria(id: number): void {
    this.materias = this.materias.filter(m => m.id !== id);
    this.materias$.next([...this.materias]);
  }

  // Alumnos CRUD
  addAlumno(payload: Omit<Alumno, 'id'>): Alumno {
    const item: Alumno = { ...payload, id: ++this.alumnoSeq };
    this.alumnos.push(item);
    this.alumnos$.next([...this.alumnos]);
    return item;
  }
  updateAlumno(payload: Alumno): void {
    const idx = this.alumnos.findIndex(a => a.id === payload.id);
    if (idx > -1) {
      this.alumnos[idx] = { ...payload };
      this.alumnos$.next([...this.alumnos]);
    }
  }
  deleteAlumno(id: number): void {
    this.alumnos = this.alumnos.filter(a => a.id !== id);
    this.alumnos$.next([...this.alumnos]);
  }

  // Profesores CRUD
  addProfesor(payload: Omit<Profesor, 'id'>): Profesor {
    const item: Profesor = { ...payload, id: ++this.profesorSeq };
    this.profesores.push(item);
    this.profesores$.next([...this.profesores]);
    return item;
  }
  updateProfesor(payload: Profesor): void {
    const idx = this.profesores.findIndex(p => p.id === payload.id);
    if (idx > -1) {
      this.profesores[idx] = { ...payload };
      this.profesores$.next([...this.profesores]);
    }
  }
  deleteProfesor(id: number): void {
    this.profesores = this.profesores.filter(p => p.id !== id);
    this.profesores$.next([...this.profesores]);
  }

  // Inscripciones CRUD
  addInscripcion(payload: { alumnoId: number; materiaId: number }): Inscripcion | undefined {
    const exists = this.inscripciones.some(i => i.alumnoId === payload.alumnoId && i.materiaId === payload.materiaId);
    if (exists) return undefined;
    const item: Inscripcion = { id: ++this.inscripcionSeq, fecha: new Date().toISOString().slice(0,10), ...payload };
    this.inscripciones.push(item);
    this.inscripciones$.next([...this.inscripciones]);
    return item;
  }
  deleteInscripcion(id: number): void {
    this.inscripciones = this.inscripciones.filter(i => i.id !== id);
    this.inscripciones$.next([...this.inscripciones]);
  }

  // Asistencias
  /** Devuelve asistencias para una materia y fecha (ISO yyyy-MM-dd) */
  getAsistenciasPor(materiaId: number, fecha: string): Asistencia[] {
    return this.asistencias.filter(a => a.materiaId === materiaId && a.fecha === fecha);
  }

  /** Reemplaza todas las asistencias de una materia+fecha por el set dado */
  setAsistenciasPor(materiaId: number, fecha: string, registros: { alumnoId: number; presente: boolean }[]): void {
    this.asistencias = this.asistencias.filter(a => !(a.materiaId === materiaId && a.fecha === fecha));
    for (const r of registros) {
      this.asistencias.push({ id: ++this.asistenciaSeq, materiaId, fecha, alumnoId: r.alumnoId, presente: r.presente });
    }
    this.asistencias$.next([...this.asistencias]);
  }

  // Preparado para API REST futura: reemplazar Subjects por HttpClient
}
