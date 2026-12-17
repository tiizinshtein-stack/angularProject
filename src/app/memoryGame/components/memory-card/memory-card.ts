import { Component, effect, input, OnDestroy, output, signal } from '@angular/core';
import { MemoryCardModel } from '../../models/memory-card-model.model';

/** משך ההיפוך ב-css (0.6s ב-.inner). צריך להיות זהה לו. */
const FLIP_MS = 600;

@Component({
  imports: [],
  selector: 'app-memory-card',
  styleUrl: './memory-card.css',
  templateUrl: './memory-card.html',
})
export class MemoryCard implements OnDestroy {
  card = input.required<MemoryCardModel>();

  clicked = output<number>();

  /**
   * האם להציג את התמונה בתוך ה-DOM.
   * התמונה קיימת ב-DOM רק כשהכרטיס פתוח, ולכן אי אפשר לראות אותה
   * מהכלים למפתחים כשהכרטיס סגור.
   */
  protected showFront = signal(false);

  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    effect(() => {
      const isOpen = this.card().isFlipped || this.card().isMatched;
      this.clearHideTimer();
      if (isOpen) {
        // פתיחה: התמונה נכנסת ל-DOM מיד, לפני שהכרטיס מסתובב
        this.showFront.set(true);
      } else {
        // סגירה: מחכים לסיום ההיפוך כדי שהתמונה לא תיעלם באמצע האנימציה
        this.hideTimer = setTimeout(() => this.showFront.set(false), FLIP_MS);
      }
    });
  }

  onCardClick() {
    // Handle card click event
    if (this.card().isMatched) {
      return;
    }
    this.clicked.emit(this.card().id);
  }

  ngOnDestroy(): void {
    this.clearHideTimer();
  }

  private clearHideTimer() {
    if (this.hideTimer) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }
}
