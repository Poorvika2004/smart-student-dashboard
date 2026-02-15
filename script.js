// GPA Calculator
function calcGPA() {
  let m = document.getElementById("marks").value;
  let gpa = m / 10;
  document.getElementById("gpaResult").innerText = "GPA: " + gpa.toFixed(2);
}

// Marks Manager
let marks = JSON.parse(localStorage.getItem("marks")) || [];

function addMarks() {
  let sub = document.getElementById("subject").value;
  let score = document.getElementById("score").value;

  marks.push({ sub, score });
  localStorage.setItem("marks", JSON.stringify(marks));

  displayMarks();
}

function displayMarks() {
  let list = document.getElementById("marksList");
  list.innerHTML = "";

  marks.forEach(m =>
    list.innerHTML += `<li>${m.sub} : ${m.score}</li>`
  );
}

displayMarks();

// Weekly Planner
function savePlanner() {
  let text = document.getElementById("planner").value;
  localStorage.setItem("planner", text);
  alert("Saved!");
}

document.getElementById("planner").value =
  localStorage.getItem("planner") || "";

// Deadlines
let deadlines = JSON.parse(localStorage.getItem("deadlines")) || [];

function addDeadline() {
  let text = document.getElementById("deadlineText").value;
  let date = document.getElementById("deadlineDate").value;

  deadlines.push({ text, date });
  localStorage.setItem("deadlines", JSON.stringify(deadlines));

  showDeadlines();
}

function showDeadlines() {
  let list = document.getElementById("deadlineList");
  list.innerHTML = "";

  deadlines.forEach(d =>
    list.innerHTML += `<li>${d.text} - ${d.date}</li>`
  );
}

showDeadlines();
