// שליפת אלמנטים מה-DOM
const input = document.getElementById("textInput");
const button = document.getElementById("addBtn");
const paragraphsContainer = document.getElementById("paragraphs");

// פונקציה אחת שמטפלת בהוספה (כדי לא לשכפל קוד)
function addParagraph() {
  const text = input.value.trim(); // trim מוריד רווחים מההתחלה ומהסוף

  if (text === "") {
    return;
  }

  const p = document.createElement("p");
  p.textContent = text;
  paragraphsContainer.appendChild(p);

  input.value = "";
  input.focus();
}

// לחיצה על הכפתור
button.addEventListener("click", addParagraph);

// לחיצה על Enter בתוך האינפוט
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addParagraph();
  }
});
