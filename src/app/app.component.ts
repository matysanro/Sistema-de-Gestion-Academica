import { BreakpointObserver } from '@angular/cdk/layout';
import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { trigger, transition, style, animate, group, query, animateChild } from '@angular/animations';

interface QuickNotification {
  title: string;
  detail: string;
  icon: string;
  when: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        // Fade-in minimal (sin mover ni apilar vistas)
        query(':enter', [
          style({ opacity: 0 }),
          animate('160ms ease-in', style({ opacity: 1 }))
        ], { optional: true })
      ])
    ])
  ]
})
export class AppComponent implements OnInit {
  title = 'academic-system';
  notifications: QuickNotification[] = [
    { title: 'Reunión directiva', detail: 'Jueves 10:00hs · Aula magna', icon: 'event', when: 'En 2 días' },
    { title: 'Cierre actas', detail: 'Recordatorio: subir actas finales antes del 25/11', icon: 'assignment_turned_in', when: '25 Nov' },
    { title: 'Capacitación docente', detail: 'Confirmar asistencia al taller de innovación', icon: 'emoji_objects', when: '15 Nov' }
  ];
  private themeTransitionTimer?: number;
  isHandset = false;
  drawerOpened = true;

  constructor(private breakpoint: BreakpointObserver, private router: Router) {}

  prepareRoute(outlet: RouterOutlet) {
    return outlet?.activatedRouteData?.['animation'];
  }

  isDark = false;

  ngOnInit(): void {
    const saved = localStorage.getItem('theme');
    this.isDark = saved === 'dark';
    this.applyTheme();
    this.breakpoint.observe(['(max-width: 960px)']).subscribe(result => {
      this.isHandset = result.matches;
      this.drawerOpened = !this.isHandset;
    });
    this.router.events.subscribe(evt => {
      if (evt instanceof NavigationEnd && this.isHandset) {
        this.drawerOpened = false;
      }
    });
  }

  toggleTheme() {
    this.animateThemeSwitch();
    this.isDark = !this.isDark;
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme() {
    const cls = 'dark-theme';
    const body = document.body;
    if (this.isDark) body.classList.add(cls); else body.classList.remove(cls);
  }

  get unreadCount(): number {
    return this.notifications.length;
  }

  private animateThemeSwitch() {
    const body = document.body;
    if (!body) { return; }
    body.classList.add('theme-transition');
    if (this.themeTransitionTimer) {
      window.clearTimeout(this.themeTransitionTimer);
    }
    this.themeTransitionTimer = window.setTimeout(() => body.classList.remove('theme-transition'), 350);
  }
}
