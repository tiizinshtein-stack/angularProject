export interface MemoryCardModel {
    //מספר מזהה – סידורי, מספר
    id: number;
    //מספר מזהה לזוג – אותו דבר לשתי הקלפים
    pairId: number
    //אייקון – מחרוזת לכתובת הסמל
    imageUrl: string;
    //תיאור של האייקו (לשימוש במידה והתמונה לא נטענה טוב)
    description: string;
    //מוצג – בוליני
    isFlipped: boolean;
    //נמצא - בוליאני
    isMatched: boolean;
}
