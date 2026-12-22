var button = document.getElementById("toggle");
var skills = document.getElementById("skills");

button.addEventListener("click", function () {
  if (skills.hidden) {
    skills.hidden = false;
    button.textContent = "Hide skills";
  } else {
    skills.hidden = true;
    button.textContent = "Show skills";
  }
});
