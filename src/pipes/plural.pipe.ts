import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'plural',
})
export class PluralPipe implements PipeTransform {

  transform(value: number | string, one: string, few: string, many: string): string {
    const num: number = typeof value === 'string' ? Number(value) : value;

    if (Number.isNaN(num)) {
      return many;
    }

    const absNum: number = Math.abs(Math.floor(num));
    const mod100: number = absNum % 100;
    const mod10: number = absNum % 10;

    if (mod100 >= 11 && mod100 <= 19) {
      return many;
    }

    if (mod10 === 1) {
      return one;
    }

    if (mod10 >= 2 && mod10 <= 4) {
      return few;
    }

    return many;
  }

}
