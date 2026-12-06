const form = document.getElementById("inquiry-preview");
const topic = document.getElementById("topic");
const result = document.getElementById("inquiry-result");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.textContent = `Sample inquiry: ${topic.value}. Nothing was sent.`;
});
