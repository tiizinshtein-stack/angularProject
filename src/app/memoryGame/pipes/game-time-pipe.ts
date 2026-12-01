import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'gameTime',
})
export class GameTimePipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
