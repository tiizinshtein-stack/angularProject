# תהליך עבודה – פיתוח משחק הזיכרון

## עקרונות

- בונים מהשכבה שאין לה תלות בשכבות אחרות אל שכבת ה-UI.
- כל שלב נבדק לפני המעבר לשלב הבא.
- המצב נשמר ב-signals בשירותים, וה-UI רק קורא ממנו.
- קומפוננטות המשחק מקבלות נתונים דרך `input` ומחזירות אירועים דרך `output`.

---

## שלב 1: מודלים ונתונים

**קבצים:** `memoty-card.model.ts`, `score.model.ts`, `symbols.ts`

| מודל | שדות |
|------|------|
| `MemoryCard` | `id`, `symbol`, `isFlipped`, `isMatched` |
| `GameSettings` | `playerName`, `pairsCount` |
| `Score` | `username`, `moves`, `seconds`, `pairsCount`, `date` |

- `symbols.ts`: מערך קבוע של סמלים (אימוג'י או מחרוזות), לפחות כמספר הזוגות המקסימלי.

**קריטריון סיום:** הקומפילציה עוברת.

---

## שלב 2: לוגיקת המשחק (`memory-game.ts`)

### מצב (signals)

- `cards` – מערך הקלפים המעורבב
- `flipped` – הקלפים הפתוחים כרגע (עד 2)
- `moves`, `matchedPairs`, `seconds`
- `status` – `idle` / `playing` / `finished`
- `locked` – נעילת לחיצות בזמן בדיקת התאמה

### פעולות

1. **`startGame(pairsCount)`** – בחירת סמלים, הכפלה לזוגות, ערבוב (Fisher-Yates), איפוס מונים, הפעלת טיימר.
2. **`flipCard(id)`** – מתעלם אם `locked`, אם הקלף כבר הפוך או אם `isMatched`. אחרת הופך את הקלף.
3. **בדיקת זוג** – כשיש 2 קלפים פתוחים: `moves++`, ואז:
   - התאמה: שני הקלפים הופכים ל-`isMatched`.
   - אי-התאמה: `locked = true`, ואחרי `setTimeout` קצר הקלפים נסגרים והנעילה משתחררת.
4. **סיום** – כש-`matchedPairs === pairsCount`: עצירת הטיימר ו-`status = 'finished'`.
5. **`reset()`** – איפוס מלא.

**חשוב:** לנקות `interval` ו-`timeout` בסיום משחק וב-`OnDestroy`.

**קריטריון סיום:** בדיקות יחידה עוברות (ערבוב, התאמה, אי-התאמה, נעילה, סיום).

---

## שלב 3: שירות ניקוד (`score.ts`)

- `save(score)` ו-`getAll()` מעל `localStorage`, באותו דפוס של שירות `Auth`.
- `getByUser(username)` – להיסטוריה.
- `getTop(n)` – לטבלת שיאים. מיון: פחות מהלכים קודם, ובשוויון פחות זמן.

**קריטריון סיום:** שמירה וקריאה עובדות, והמיון נכון.

---

## שלב 4: מסך הגדרות

**קבצים:** `memory-setup`, `player-setting.ts`, `setup-guard.ts`

- טופס בחירת מספר זוגות. שם השחקן נלקח מ-`Auth.currentUser`.
- `player-setting.ts` שומר את ההגדרות הנבחרות.
- `setup-guard` מפנה ל-`setup` אם אין הגדרות.
- חיבור `setupGuard` לנתיב `play` ב-`memory.routes.ts`.

**קריטריון סיום:** כניסה ישירה ל-`play` בלי הגדרות מפנה ל-`setup`.

---

## שלב 5: לוח וקלף

### `memory-card` (קומפוננטה פשוטה)

- `input`: `card`. `output`: `cardClick`.
- מציג גב או סמל לפי `isFlipped || isMatched`.
- מחלקות CSS לכל מצב, ו-`transition` לסיבוב.
- אלמנט `button` עם `aria-label`.

### `memory-board`

- `@for (card of game.cards(); track card.id)`.
- grid שמותאם למספר הקלפים.
- הצגת `moves` ו-`seconds` (באמצעות `game-time-pipe`, פורמט `mm:ss`).
- בסיום משחק: שמירת ניקוד וניווט ל-`results`.

**קריטריון סיום:** אפשר לשחק משחק שלם בדפדפן.

---

## שלב 6: תוצאות ושיאים

- `memory-result` – תוצאת המשחק האחרון, וכפתורים "שחק שוב" ו"לטבלת שיאים".
- `scores` – טבלה מתוך `getTop`.
- `history` ו-`profile` – מציגים נתונים מתוך `getByUser`.

**קריטריון סיום:** הזרימה המלאה עובדת מהגדרות ועד שיאים.

---

## שלב 7: בדיקות וליטוש

- בדיקות יחידה ל-`memory-game.ts` ול-`score.ts`.
- מקרי קצה: לחיצה כפולה על אותו קלף, לחיצה מהירה בזמן נעילה, רענון באמצע משחק.
- נגישות: ניווט במקלדת, `aria-label`.

---

## סדר ביצוע מסכם

| # | משימה | אימות |
|---|--------|--------|
| 1 | מודלים + `symbols` | קומפילציה |
| 2 | `memory-game.ts` | בדיקות יחידה |
| 3 | `memory-card` + `memory-board` עם הגדרות קבועות בקוד | משחק עובד בדפדפן |
| 4 | `score.ts` + `memory-result` | ניקוד נשמר ומוצג |
| 5 | `memory-setup` + `setup-guard` | זרימה מלאה |
| 6 | `scores`, `history`, `profile` | נתונים מוצגים |
| 7 | בדיקות וליטוש | כל הבדיקות עוברות |

---

## הערות

- יש לוודא שהייבוא ב-`memory-board.ts` מצביע על הנתיב החדש של `memory-card` (`pages/memory-card`).
- ההגדרות הקבועות בקוד בשלב 3 מאפשרות להפעיל את המשחק לפני שמסך ההגדרות מוכן.
