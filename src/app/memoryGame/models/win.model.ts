import { levelNumber } from "./level-config.model";

export interface Win {
    //מספר מזהה לניצחון
    id: number; 
    //מספר מזהה של השחקן
    userId: number; // 
    //כמות הנקודות שהשיג
    points: number; //
    //זמן המשחק
    timeTaken: number; //
    //הרמה של המשחק
    level: levelNumber; // 
    //תאריך הניצחון
    playedAt: string; //
}
