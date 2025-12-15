// בשלב הזה עדיין אין לוגיקה — רק לוודא שהקובץ נטען
console.log("app.js loaded");

// שליפת אלמנטים מה-DOM
const input = document.getElementById("textInput");
const button = document.getElementById("addBtn");
const paragraphsContainer = document.getElementById("paragraphs");

// האזנה ללחיצה על הכפתור
button.addEventListener("click", function () {

  // הערך שהמשתמש הקליד
  const text = input.value;

  // בדיקה בסיסית – לא להוסיף פסקה ריקה
  if (text === "") {
    return;
  }

  // יצירת אלמנט פסקה חדש
  const p = document.createElement("p");

  // הכנסת הטקסט לפסקה
  p.textContent = text;

  // הוספת הפסקה לדיב
  paragraphsContainer.appendChild(p);

  // ניקוי האינפוט
  input.value = "";
});
