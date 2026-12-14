import { Service, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../core/services/auth';
import { levelNumber } from '../models/level-config.model';
import { MemoryCardModel } from '../models/memory-card-model.model';
import { BASE_CARD_ARR } from '../data/symbols';
import { LEVELS, MISMATCH_DELAY_MS, POINTS_BY_THIRD } from './game-config';
import { Win } from '../models/win.model';

@Service()
export class MemoryGame {
    readonly board = signal<MemoryCardModel[]>([]);
    readonly timeLeft = signal<number>(0);
    readonly points = signal<number>(0);
    readonly status = signal<'idle' | 'playing' | 'won' | 'lost'>('idle');

    private router = inject(Router);
    private authService = inject(Auth);
    private currentLevel: levelNumber = 1;
    private timeLimit: number = 0;
    private timer: ReturnType<typeof setInterval> | null = null;
    private pick1: MemoryCardModel | null = null;
    private pick2: MemoryCardModel | null = null;
    private currentWin: Win | null = null;
    private idGame: number = 0;
    private timerCloseCards: ReturnType<typeof setTimeout> | null = null;

    private createBoard = (numPairs: number): MemoryCardModel[] => {
        const numCards: number = numPairs * 2;
        const boardArr: MemoryCardModel[] = [];
        for (let index = 0; index < numCards; index++) {
            const baseCard: MemoryCardModel = BASE_CARD_ARR[index];
            const copyCard: MemoryCardModel = { ...baseCard };
            boardArr.push(copyCard);
        }
        for (let index = boardArr.length - 1; index > 0; index--) {
            const randomIndex: number = Math.floor(Math.random() * (index + 1));
            const temp: MemoryCardModel = boardArr[index];
            boardArr[index] = boardArr[randomIndex];
            boardArr[randomIndex] = temp;
        }

        return boardArr;
    }

    private calcPoints = (timeLeft: number, timeLimit: number) => {
        const thirdTime: number = timeLimit / 3;
        if (timeLeft > 2 * thirdTime) {
            return this.points() + POINTS_BY_THIRD.firstThird;
        } else if (timeLeft > thirdTime) {
            return this.points() + POINTS_BY_THIRD.secondThird;
        } else {
            return this.points() + POINTS_BY_THIRD.lastThird;
        }
    }

    public createGame = (level: levelNumber) => {
        const config = LEVELS[level];
        this.currentLevel = level;
        this.timeLimit = config.timeLimit;
        this.board.set(this.createBoard(config.numPairs));
        this.points.set(0);
        this.timeLeft.set(config.timeLimit);
        this.pick1 = null;
        this.pick2 = null;
        this.status.set('playing');
        this.stopTimer();
        this.startTimer();
        this.idGame++;

    }

    private startTimer = () => {
        this.timer = setInterval(() => {
            this.timeLeft.update((value) => value - 1);
            if (this.timeLeft() <= 0) {
                this.finishGame('lost');
            }
        }, 1000);
    }

    private stopTimer = () => {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
        if (this.timerCloseCards) {
            clearTimeout(this.timerCloseCards);
            this.timerCloseCards = null;
        }
    }

    public clickCard = (cardId: number) => {
        if (this.status() != 'playing') {
            return;
        }
        const card = this.board().find((c) => c.id === cardId);
        if (!card || card.isMatched) {
            return;
        }
        //נלחץ על אחד הכרטיסים כאשר יש כבר 2 כרטיסים פתוחים
        if (this.pick1 && this.pick2) {
            this.closeCards(this.pick1, this.pick2);
            return;
        }
        //נלחץ על כרטיס ראשון
        if (this.pick1 === null) {
            this.pick1 = card;
            this.setFlipped(this.pick1, true)
        }
        //נלחץ על כרטיס שני
        if (this.pick1 && !this.pick2) {
            //נלחץ על אותו כרטיס
            if (this.pick1.id === card.id) {
                return;
            }
            this.pick2 = card;
            this.setFlipped(this.pick2, true)
            //בדיקה אם הכרטיסים תואמים
            if (this.checkMatch(this.pick1, this.pick2)) {
                this.setMatched(this.pick1, true);
                this.setMatched(this.pick2, true);
                this.points.set(this.calcPoints(this.timeLeft(), this.timeLimit));
                this.pick1 = null;
                this.pick2 = null;
                if (this.checkWin()) {
                    this.finishGame('won');
                }
            }
            // הכרטיסים לא תואמים
            else {
                this.otomatCloseCards(this.pick1, this.pick2);
            }
        }
    }

    private setFlipped = (card: MemoryCardModel, change: boolean) => {
        this.board.update((cards) =>
            cards.map((c) =>
                c.id === card.id ? { ...c, isFlipped: change } : c
            )
        );
    }

    private setMatched = (card: MemoryCardModel, change: boolean) => {
        this.board.update((cards) =>
            cards.map((c) =>
                c.id === card.id ? { ...c, isMatched: change } : c
            )
        );
    }

    private checkMatch = (card1: MemoryCardModel, card2: MemoryCardModel) => {
        if (card1.pairId === card2.pairId) {
            return true;
        }
        return false;
    }

    private checkWin = () => {
        return this.board().every((card) => card.isMatched);

    }

    private otomatCloseCards = (card1: MemoryCardModel, card2: MemoryCardModel) => {
        this.timerCloseCards = setTimeout(() => {
            this.closeCards(card1, card2);
        }, MISMATCH_DELAY_MS);
    }

    private closeCards = (card1: MemoryCardModel, card2: MemoryCardModel) => {
        if (this.timerCloseCards) {
            clearTimeout(this.timerCloseCards!);
            this.timerCloseCards = null;
        }
        this.setFlipped(card1, false);
        this.setFlipped(card2, false);
        this.pick1 = null;
        this.pick2 = null;
    }

    private finishGame = (result: 'won' | 'lost') => {
        this.stopTimer();
        this.pick1 = null;
        this.pick2 = null;
        this.status.set(result);
        if (result === 'won') {
            this.currentWin = {
                id: this.idGame,
                userId: Number(this.authService.currentUser()?.idNumber ?? 0),
                points: this.points(),
                timeTaken: this.timeLimit - this.timeLeft(),
                level: this.currentLevel,
                playedAt: new Date().toISOString(),
            };
            //קריאה לפונקציה בSCORE שמוסיפה ניצחון למערך הניצחונות
        }
        this.router.navigate([result === 'won' ? '/memory-game/results' : '/memory-game/fail']);
    }

    public leaveGame = () => {
    // רק באמצע משחק. אחרי ניצחון או הפסד אסור לאפס,
    // כי עמודי התוצאות עדיין קוראים את המצב
    if (this.status() !== 'playing') {
        return;
    }
    this.stopTimer();
    this.pick1 = null;
    this.pick2 = null;
    this.status.set('idle');
}

}