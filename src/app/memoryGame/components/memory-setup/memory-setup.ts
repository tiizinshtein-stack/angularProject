import { Component, inject } from '@angular/core';
import { levelNumber } from '../../models/level-config.model';
import { Router } from '@angular/router';
import { LEVELS } from '../../services/game-config';

@Component({
  imports: [],
  selector: 'app-memory-setup',
  styleUrl: './memory-setup.css',
  templateUrl: './memory-setup.html',
})
export class MemorySetup {
  private router = inject(Router);
  protected levels = Object.values(LEVELS);

  startGameWithLevel(level: levelNumber) {
    this.router.navigate(['/memory-game/play', level]);

  }
}
