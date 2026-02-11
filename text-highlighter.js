const paragraphs = document.querySelectorAll(".paragraph");
const firstParagraph = document.querySelector(".paragraph");
const highlightBtn = document.getElementById("highlight-btn");
const clearBtn = document.getElementById("clear-btn");
const toggleBtn = document.getElementById("toggle-btn");

if (paragraphs.length === 0) console.error("No paragraphs found");
if (!highlightBtn) console.error("Highlight button not found");
if (!clearBtn) console.error("Clear button not found");
if (!toggleBtn) console.error("Toggle button not found");

highlightBtn.addEventListener("click", () => {
  paragraphs.forEach(p => p.classList.add("highlight"));
});

clearBtn.addEventListener("click", () => {
  paragraphs.forEach(p => p.classList.remove("highlight"));
});

toggleBtn.addEventListener("click", () => {
  firstParagraph.classList.toggle("highlight");
});