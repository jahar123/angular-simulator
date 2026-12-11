import { Pipe, PipeTransform } from '@angular/core';

export type PhoneFormatMode = 'compact' | 'international' | 'national' | 'masked';

@Pipe({
  name: 'phoneFormat',
})
export class PhoneFormatPipe implements PipeTransform {

  private readonly mainNumberLength: number = 10;
  private readonly defaultCountryCode: string = '7';
  private readonly operatorCodeEnd: number = 3;
  private readonly firstPartEnd: number = 6;
  private readonly secondPartEnd: number = 8;

  transform(value: string, mode: PhoneFormatMode = 'international'): string {
    if (!value) {
      return '';
    }

    const withoutExtension: string = value.split('x')[0];
    const digits: string = withoutExtension.replace(/\D/g, '');

    if (digits.length < this.mainNumberLength) {
      return value;
    }

    const mainNumber: string = digits.slice(-this.mainNumberLength);
    const countryCode: string = digits.slice(0, -this.mainNumberLength) || this.defaultCountryCode;

    const part1: string = mainNumber.slice(0, this.operatorCodeEnd);
    const part2: string = mainNumber.slice(this.operatorCodeEnd, this.firstPartEnd);
    const part3: string = mainNumber.slice(this.firstPartEnd, this.secondPartEnd);
    const part4: string = mainNumber.slice(this.secondPartEnd);

    switch (mode) {
      case 'compact':
        return `+${countryCode}${mainNumber}`;
      case 'national':
        return `${part1} ${part2} ${part3} ${part4}`;
      case 'masked':
        return `+${countryCode} ${part1} *** ** ${part4}`;
      case 'international':
      default:
        return `+${countryCode} ${part1} ${part2} ${part3} ${part4}`;
    }
  }

}
