const input = document.getElementById("textInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const paragraphsContainer = document.getElementById("paragraphs");
const msg = document.getElementById("msg");

function setMessage(text) {
  msg.textContent = text;
}

function addParagraph() {
  const text = input.value.trim();

  if (text === "") {
    setMessage("כתוב משהו לפני שמוסיפים 🙂");
    input.focus();
    return;
  }

  setMessage("");

  const p = document.createElement("p");
  p.textContent = text;

  // לחיצה על הפסקה תמחק אותה
  p.addEventListener("click", function () {
    p.remove();
  });

  paragraphsContainer.appendChild(p);

  input.value = "";
  input.focus();
}

addBtn.addEventListener("click", addParagraph);

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addParagraph();
  }
});

clearBtn.addEventListener("click", function () {
  paragraphsContainer.innerHTML = "";
  setMessage("");
  input.value = "";
  input.focus();
});
