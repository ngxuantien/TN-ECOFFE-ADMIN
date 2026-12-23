import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'initials' })
export class InitialsPipe implements PipeTransform {
  transform(fullName: string): string {
    return fullName
      .trim()
      .split(/\s+/)
      .slice(-2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('');
  }
}
