import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { combineLatest } from 'rxjs';
import { DataService } from '../../services/data.service';
import { MatCalendar } from '@angular/material/datepicker';

type CalendarEventType = 'inscripcion' | 'examen' | 'capacitacion' | 'administrativo';
interface CalendarEvent {
  label: string;
  type: CalendarEventType;
}

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.scss'
})
export class InicioComponent implements OnInit, AfterViewInit {
  alumnos = 0;
  profesores = 0;
  materias = 0;
  carreras = 0;
  noticias = [
    {
      icon: 'campaign',
      titulo: 'Inicio de inscripciones',
      fecha: '10–20 Nov',
      detalle: 'Ciclo lectivo 2026 abierto'
    },
    {
      icon: 'event',
      titulo: 'Parciales 2',
      fecha: 'Desde 25 Nov',
      detalle: 'Bloque A y B según calendario'
    },
    {
      icon: 'groups',
      titulo: 'Reunión coordinadores',
      fecha: '18 Nov · 09:00',
      detalle: 'Sala Consejo Académico'
    }
  ];
  selectedDate = new Date();
  events: Record<string, CalendarEvent[]> = {
    '2025-11-10': [
      { label: 'Apertura inscripciones ciclo 2026', type: 'inscripcion' }
    ],
    '2025-11-15': [
      { label: 'Capacitación docentes: Aula Magna', type: 'capacitacion' }
    ],
    '2025-11-25': [
      { label: 'Parciales 2 - Bloque A', type: 'examen' }
    ],
    '2025-12-02': [
      { label: 'Entrega actas finales semestre', type: 'administrativo' }
    ]
  };
  eventMeta: Record<CalendarEventType, { label: string; icon: string }> = {
    inscripcion: { label: 'Inscripción', icon: 'assignment_returned' },
    examen: { label: 'Examen', icon: 'fact_check' },
    capacitacion: { label: 'Capacitación', icon: 'emoji_events' },
    administrativo: { label: 'Administrativo', icon: 'business' }
  };
  @ViewChild(MatCalendar, { static: false }) calendar?: MatCalendar<Date>;
  dateClass = (date: Date | null) => {
    if (!date) return '';
    const key = this.key(date);
    const event = this.events[key]?.[0];
    return event ? `has-event event-${event.type}` : '';
  };

  constructor(private data: DataService) {}

  ngOnInit(): void {
    combineLatest([
      this.data.getAlumnos(),
      this.data.getProfesores(),
      this.data.getMaterias(),
      this.data.getCarreras()
    ]).subscribe(([a, p, m, c]) => {
      this.alumnos = a.length;
      this.profesores = p.length;
      this.materias = m.length;
      this.carreras = c.length;
    });
  }

  ngAfterViewInit(): void {
    if (this.calendar) {
      const intl = (this.calendar as any)._intl;
      if (intl) {
        intl.narrowDays = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
        intl.changes.next();
      }
      this.calendar.updateTodaysDate();
    }
  }

  onDateSelected(date: Date | null) {
    this.selectedDate = date ?? new Date();
  }

  dateLabel(date: Date): string {
    return date.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  selectedEvents(): CalendarEvent[] {
    const key = this.key(this.selectedDate);
    return this.events[key] || [];
  }

  private key(date: Date): string {
    return date.toISOString().substring(0, 10);
  }
}
