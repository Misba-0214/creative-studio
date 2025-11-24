import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titlecaseCustom'
})
export class TitlecaseCustomPipe implements PipeTransform {

  transform(value: string): string {
    return value
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.substring(1))
      .join(' ');
  }

}
