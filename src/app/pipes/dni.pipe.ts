import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dni' })
export class DniPipe implements PipeTransform {
  transform(value: string | number | null | undefined): string {
    if (value === null || value === undefined) return '';
    const digits = String(value).replace(/\D+/g, '');
    const len = digits.length;
    if (len === 8) {
      return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}`;
    }
    if (len === 7) {
      return `${digits.slice(0, 1)}.${digits.slice(1, 4)}.${digits.slice(4, 7)}`;
    }
    // Fallback: group every 3 from the right
    return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
}

