import { MemoryCardModel } from '../models/memory-card-model.model';

/** גב הקלף (מוצג כשהקלף הפוך). אינו חלק ממאגר הזוגות. */
// export const CARD_BACK: MemoryCard = {
//     id: 0,
//     pairId: 0,
//     imageUrl: '❔',
//     description: 'Unknown',
//     isFlipped: false,
//     isMatched: false,
// };

/**
 * מאגר כל הקלפים: שני קלפים לכל סמל (42 קלפים).
 * id = pairId * 10 + 1 או + 2. התמונות נמצאות ב-public/symbols/icons.
 * בתחילת משחק יש ליצור עותקים ({ ...card }) ולא לשנות את המאגר עצמו.
 */
export const BASE_CARD_ARR: MemoryCardModel[] = [
    { id: 11, pairId: 1, imageUrl: 'symbols/icons/1.png', description: 'מטבע זהב', isFlipped: false, isMatched: false },
    { id: 12, pairId: 1, imageUrl: 'symbols/icons/1.png', description: 'מטבע זהב', isFlipped: false, isMatched: false },
    { id: 21, pairId: 2, imageUrl: 'symbols/icons/2.png', description: 'סביבון תכלת', isFlipped: false, isMatched: false },
    { id: 22, pairId: 2, imageUrl: 'symbols/icons/2.png', description: 'סביבון תכלת', isFlipped: false, isMatched: false },
    { id: 31, pairId: 3, imageUrl: 'symbols/icons/3.png', description: 'סביבון ירוק', isFlipped: false, isMatched: false },
    { id: 32, pairId: 3, imageUrl: 'symbols/icons/3.png', description: 'סביבון ירוק', isFlipped: false, isMatched: false },
    { id: 41, pairId: 4, imageUrl: 'symbols/icons/4.png', description: 'קנקן שמן', isFlipped: false, isMatched: false },
    { id: 42, pairId: 4, imageUrl: 'symbols/icons/4.png', description: 'קנקן שמן', isFlipped: false, isMatched: false },
    { id: 51, pairId: 5, imageUrl: 'symbols/icons/5.png', description: 'לביבה', isFlipped: false, isMatched: false },
    { id: 52, pairId: 5, imageUrl: 'symbols/icons/5.png', description: 'לביבה', isFlipped: false, isMatched: false },
    { id: 61, pairId: 6, imageUrl: 'symbols/icons/6.png', description: 'סופגנייה עם גלזורה ורודה', isFlipped: false, isMatched: false },
    { id: 62, pairId: 6, imageUrl: 'symbols/icons/6.png', description: 'סופגנייה עם גלזורה ורודה', isFlipped: false, isMatched: false },
    { id: 71, pairId: 7, imageUrl: 'symbols/icons/7.png', description: 'סופגנייה עם גלזורה לבנה', isFlipped: false, isMatched: false },
    { id: 72, pairId: 7, imageUrl: 'symbols/icons/7.png', description: 'סופגנייה עם גלזורה לבנה', isFlipped: false, isMatched: false },
    { id: 81, pairId: 8, imageUrl: 'symbols/icons/8.png', description: 'סופגנייה שוקולד', isFlipped: false, isMatched: false },
    { id: 82, pairId: 8, imageUrl: 'symbols/icons/8.png', description: 'סופגנייה שוקולד', isFlipped: false, isMatched: false },
    { id: 91, pairId: 9, imageUrl: 'symbols/icons/9.png', description: 'עוגיית סביבון', isFlipped: false, isMatched: false },
    { id: 92, pairId: 9, imageUrl: 'symbols/icons/9.png', description: 'עוגיית סביבון', isFlipped: false, isMatched: false },
    { id: 101, pairId: 10, imageUrl: 'symbols/icons/10.png', description: 'עוגיית חנוכייה', isFlipped: false, isMatched: false },
    { id: 102, pairId: 10, imageUrl: 'symbols/icons/10.png', description: 'עוגיית חנוכייה', isFlipped: false, isMatched: false },
    { id: 111, pairId: 11, imageUrl: 'symbols/icons/11.png', description: 'עוגיית מגן דוד', isFlipped: false, isMatched: false },
    { id: 112, pairId: 11, imageUrl: 'symbols/icons/11.png', description: 'עוגיית מגן דוד', isFlipped: false, isMatched: false },
    { id: 121, pairId: 12, imageUrl: 'symbols/icons/12.png', description: 'כד סגול', isFlipped: false, isMatched: false },
    { id: 122, pairId: 12, imageUrl: 'symbols/icons/12.png', description: 'כד סגול', isFlipped: false, isMatched: false },
    { id: 131, pairId: 13, imageUrl: 'symbols/icons/13.png', description: 'מתנה סגולה', isFlipped: false, isMatched: false },
    { id: 132, pairId: 13, imageUrl: 'symbols/icons/13.png', description: 'מתנה סגולה', isFlipped: false, isMatched: false },
    { id: 141, pairId: 14, imageUrl: 'symbols/icons/14.png', description: 'מתנה ורודה', isFlipped: false, isMatched: false },
    { id: 142, pairId: 14, imageUrl: 'symbols/icons/14.png', description: 'מתנה ורודה', isFlipped: false, isMatched: false },
    { id: 151, pairId: 15, imageUrl: 'symbols/icons/15.png', description: 'צלחת סופגניות', isFlipped: false, isMatched: false },
    { id: 152, pairId: 15, imageUrl: 'symbols/icons/15.png', description: 'צלחת סופגניות', isFlipped: false, isMatched: false },
    { id: 161, pairId: 16, imageUrl: 'symbols/icons/16.png', description: 'צלחת לביבות', isFlipped: false, isMatched: false },
    { id: 162, pairId: 16, imageUrl: 'symbols/icons/16.png', description: 'צלחת לביבות', isFlipped: false, isMatched: false },
    { id: 171, pairId: 17, imageUrl: 'symbols/icons/17.png', description: 'בקבוק שמן', isFlipped: false, isMatched: false },
    { id: 172, pairId: 17, imageUrl: 'symbols/icons/17.png', description: 'בקבוק שמן', isFlipped: false, isMatched: false },
    { id: 181, pairId: 18, imageUrl: 'symbols/icons/18.png', description: 'נר', isFlipped: false, isMatched: false },
    { id: 182, pairId: 18, imageUrl: 'symbols/icons/18.png', description: 'נר', isFlipped: false, isMatched: false },
    { id: 191, pairId: 19, imageUrl: 'symbols/icons/19.png', description: 'סביבון צהוב', isFlipped: false, isMatched: false },
    { id: 192, pairId: 19, imageUrl: 'symbols/icons/19.png', description: 'סביבון צהוב', isFlipped: false, isMatched: false },
    { id: 201, pairId: 20, imageUrl: 'symbols/icons/20.png', description: 'חנוכייה', isFlipped: false, isMatched: false },
    { id: 202, pairId: 20, imageUrl: 'symbols/icons/20.png', description: 'חנוכייה', isFlipped: false, isMatched: false },
    { id: 211, pairId: 21, imageUrl: 'symbols/icons/21.png', description: 'כיפה', isFlipped: false, isMatched: false },
    { id: 212, pairId: 21, imageUrl: 'symbols/icons/21.png', description: 'כיפה', isFlipped: false, isMatched: false },
];

