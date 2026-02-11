
const title = document.getElementById("title");
if (!title) {
  console.error("Title element not found");
} else {
  console.log("Title:", title);
}

const firstParagraph = document.querySelector(".info");
if (!firstParagraph) {
  console.error("First paragraph not found");
} else {
  console.log("First paragraph:", firstParagraph);
}

const actionButtons = document.querySelectorAll(".action-btn");
if (actionButtons.length === 0) {
  console.error("No action buttons found");
} else {
  console.log("Action buttons:", actionButtons);
}
