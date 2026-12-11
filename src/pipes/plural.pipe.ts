import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'plural',
})
export class PluralPipe implements PipeTransform {

  private readonly hundredDivisor: number = 100;
  private readonly tenDivisor: number = 10;
  private readonly teenMin: number = 11;
  private readonly teenMax: number = 19;
  private readonly singleDigit: number = 1;
  private readonly fewMin: number = 2;
  private readonly fewMax: number = 4;

  transform(value: number | string, one: string, few: string, many: string): string {
    const num: number = typeof value === 'string' ? Number(value) : value;

    if (Number.isNaN(num)) {
      return many;
    }

    const absNum: number = Math.abs(Math.floor(num));
    const mod100: number = absNum % this.hundredDivisor;
    const mod10: number = absNum % this.tenDivisor;

    if (mod100 >= this.teenMin && mod100 <= this.teenMax) {
      return many;
    }

    if (mod10 === this.singleDigit) {
      return one;
    }

    if (mod10 >= this.fewMin && mod10 <= this.fewMax) {
      return few;
    }

    return many;
  }

}
