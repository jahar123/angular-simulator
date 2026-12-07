import { Pipe, PipeTransform } from '@angular/core';

export type PhoneFormatMode = 'compact' | 'international' | 'national' | 'masked';

@Pipe({
  name: 'phoneFormat',
})

export class PhoneFormatPipe implements PipeTransform {

  transform(value: string, mode: PhoneFormatMode = 'international'): string {
    if (!value) {
      return '';
    }

    const withoutExtension: string = value.split('x')[0];
    const digits: string = withoutExtension.replace(/\D/g, '');

    if (digits.length < 10) {
      return value;
    }

    const mainNumber: string = digits.slice(-10);
    const rawCountryCode: string = digits.slice(0, -10);
    const countryCode: string = rawCountryCode || '7';

    const part1: string = mainNumber.slice(0, 3);
    const part2: string = mainNumber.slice(3, 6);
    const part3: string = mainNumber.slice(6, 8);
    const part4: string = mainNumber.slice(8, 10);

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
