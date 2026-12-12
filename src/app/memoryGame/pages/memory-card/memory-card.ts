import { Component, input, output } from '@angular/core';
import { MemoryCardModel } from '../../models/memory-card-model.model';

@Component({
  imports: [],
  selector: 'app-memory-card',
  styleUrl: './memory-card.css',
  templateUrl: './memory-card.html',
})
export class MemoryCard {
  card = input.required<MemoryCardModel>();

  disabled = input<boolean>(false);

  clicked = output<number>();
  onCardClick() {
    // Handle card click event
    const c = this.card();
    if (this.disabled() || c.isFlipped || c.isMatched) {
      return;
    }
    this.clicked.emit(c.id);
  }
}
