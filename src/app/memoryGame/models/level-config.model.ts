export type levelNumber  = 1 | 2 | 3 ;

export interface LevelConfig {
    //מספר רמה 1/2/3
    level: levelNumber; 
    //כמות הזוגות 6/12/20
    numPairs: number; // מספר זוגות הקלפים ברמה זו (למשל 3, 4, 5 וכו').
    //שניות לטיימר 30/40/50
    timeLimit: number; // מגבלת הזמן ברמה זו (בשניות).
}
