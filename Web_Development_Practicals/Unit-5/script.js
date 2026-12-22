function showList(id, items) {
  var list = document.getElementById(id);
  list.innerHTML = "";
  for (var i = 0; i < items.length; i++) {
    var item = document.createElement("li");
    item.textContent = items[i];
    list.appendChild(item);
  }
}

fetch("student.json")
  .then(function (response) {
    return response.json();
  })
  .then(function (data) {
    showList("education-list", data.education);
    showList("skills-list", data.skills);
  });
