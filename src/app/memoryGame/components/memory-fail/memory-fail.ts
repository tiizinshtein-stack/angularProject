import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MemoryGame } from '../../services/memory-game';

@Component({
  imports: [RouterLink],
  selector: 'app-memory-fail',
  styleUrl: './memory-fail.css',
  templateUrl: './memory-fail.html',
})
export class MemoryFail {
  protected readonly game = inject(MemoryGame);
}
