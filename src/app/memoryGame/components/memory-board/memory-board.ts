import { Component, computed, inject, OnDestroy, OnInit } from '@angular/core';
import { MemoryGame } from '../../services/memory-game';
import { MemoryCard } from '../memory-card/memory-card';
import { levelNumber } from '../../models/level-config.model';
import { ActivatedRoute, Router } from '@angular/router';
import { TimerGameTimePipe } from '../../pipes/game-time-pipe';


@Component({
  imports: [MemoryCard, TimerGameTimePipe],
  selector: 'app-memory-board',
  styleUrl: './memory-board.css',
  templateUrl: './memory-board.html',
})
export class MemoryBoard implements OnDestroy, OnInit  {
  protected gameService = inject(MemoryGame);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  /**
   * פריסת הלוח לפי כמות הכרטיסים, כדי שהכל ייכנס במסך בלי גלילה:
   * 12 כרטיסים ב-4x3, 24 ב-6x4, 40 ב-8x5.
   */
  protected layout = computed(() => {
    const total = this.gameService.board().length;
    const cols = total <= 12 ? 4 : total <= 24 ? 6 : 8;
    return { cols, rows: Math.max(1, Math.ceil(total / cols)) };
  });

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const level = params['level'];
      if (!level || ![1, 2, 3].includes(+level)) {
        this.router.navigate(['/memory-game/setup']);
        return;
      }
      const selectedLevel: levelNumber = +level as levelNumber;
      this.gameService.createGame(selectedLevel);
    });
  }

  onCardClick(cardId: number) {
    this.gameService.clickCard(cardId);
  }
  
  ngOnDestroy(): void {
    this.gameService.leaveGame();
  }
}
