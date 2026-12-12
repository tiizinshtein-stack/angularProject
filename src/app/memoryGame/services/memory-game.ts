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
    private firstPickedId: number | null = null;
    private pendingPair: [number, number] | null = null;
    private timer: ReturnType<typeof setInterval> | null = null;
    private mismatchTimer: ReturnType<typeof setTimeout> | null = null;
    private pick1: MemoryCardModel | null = null;
    private pick2: MemoryCardModel | null = null;
    private currentWin: Win | null = null;
    private idGame: number = 0;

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
        this.firstPickedId = null;
        this.pendingPair = null;
        this.status.set('playing');
        this.stopTimer();
        this.startTimer();
        this.pick1 = null;
        this.pick2 = null;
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
        if (this.mismatchTimer) {
            clearTimeout(this.mismatchTimer);
            this.mismatchTimer = null;
        }
    }

    private setFlipped = (ids: number[], isFlipped: boolean) => {
        this.board.update((cards) =>
            cards.map((card) => ids.includes(card.id) ? { ...card, isFlipped } : card)
        );
    }

    public pickCard = (cardId: number) => {
        if (this.status() !== 'playing') {
            return;
        }
        if (this.pick1 && this.pick2) {
            return;
        }
        const clicked = this.board().find((card) => card.id === cardId);
        if (!clicked || clicked.isMatched || clicked.id === this.pick1?.id) {
            return;
        }

        this.setFlipped([cardId], true);
        if (!this.pick1) {
            this.pick1 = clicked;
        }
        else if (!this.pick2) {
            this.pick2 = clicked;
        }
        if (this.pick1 && this.pick2) {
            if (this.checkMatch(this.pick1, this.pick2)) {
                const matchedPairId: number = this.pick1.pairId;
                this.board.update((cards) =>
                    cards.map((card) =>
                        card.pairId === matchedPairId ? { ...card, isMatched: true } : card
                    )
                );
                this.points.set(this.calcPoints(this.timeLeft(), this.timeLimit));
                this.pick1 = null;
                this.pick2 = null;
                if (this.board().every((card) => card.isMatched)) {
                    this.finishGame('won');
                }
            }
            else {
                // Flip cards back after a short delay
                const ids: number[] = [this.pick1.id, this.pick2.id];
                this.mismatchTimer = setTimeout(() => {
                    this.setFlipped(ids, false);
                    this.pick1 = null;
                    this.pick2 = null;
                    this.mismatchTimer = null;
                }, MISMATCH_DELAY_MS);
            }
        }
    }

    private checkMatch = (cardId1: MemoryCardModel, cardId2: MemoryCardModel) => {
        if (cardId1.pairId === cardId2.pairId) {
            return true;
        }
        return false;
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

}