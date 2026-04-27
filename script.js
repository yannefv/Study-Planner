// I added this toggle so the menu actually works on phones without taking up too much space.
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) navLinks.classList.toggle('active');
}

// This is one of my favorite parts. Instead of changing every single element's color manually, 
// I just toggle a "dark" class on the body and let my CSS variables do the rest.
document.getElementById("modeToggle").onclick = () => {
  document.body.classList.toggle("dark");
};


// CALENDAR LOGIC 
// I'm using an array to hold the deadlines I fetch from the JSON file.
let deadlines = [];
let currentDate = new Date();

// I decided to use a JSON file for the assessments so the data stays organized and separate from the logic.
fetch("assessments.json")
  .then(res => res.json())
  .then(data => {
    deadlines = data;
    generateCalendar();
  });

function generateCalendar() {
  const cal = document.getElementById("calendar");
  cal.innerHTML = ""; // I clear this every time so months don't stack on top of each other.

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // This formats the date nicely at the top of the calendar.
  document.getElementById("monthLabel").innerText =
    currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // I'm looping through every day of the month to build the grid.
  for (let i = 1; i <= daysInMonth; i++) {
    let day = document.createElement("div");
    day.classList.add("day");
    day.innerText = i;

    // I had to format the date string carefully here so it matches the format in my JSON.
    const fullDate = `${year}-${String(month+1).padStart(2,'0')}-${String(i).padStart(2,'0')}`;
    const todaysDeadlines = deadlines.filter(d => d.deadline === fullDate);

    // If there's a deadline, I add a specific CSS class to turn the day pink/purple.
    if (todaysDeadlines.length > 0) {
      day.classList.add("deadline");
    }

    // I built a popup instead of using 'alert()' because alerts look dated and ruin the vibe of the site.
    day.onclick = () => {
      const popup = document.getElementById("popup");

      if (todaysDeadlines.length > 0) {
        popup.innerHTML =
          "<h3>Deadline</h3>" +
          todaysDeadlines.map(d => `<p>${d.assessmentName}</p>`).join("");
      } else {
        popup.innerHTML = "<p>No deadlines here ✨</p>";
      }

      popup.classList.remove("hidden");
      // This timer makes the popup disappear on its own so the user doesn't have to click away.
      setTimeout(() => popup.classList.add("hidden"), 2500);
    };

    cal.appendChild(day);
  }
}

// Simple logic to jump between months.
function changeMonth(offset) {
  currentDate.setMonth(currentDate.getMonth() + offset);
  generateCalendar();
}


// REVISION TASKS 
let tasks = [];

function addTask() {
  const text = document.getElementById("taskInput").value;
  const date = document.getElementById("taskDate").value;

  if (text) {
    tasks.push({text, date});
    // I added a sort function so the tasks appear in order of when they are due.
    tasks.sort((a,b)=> new Date(a.date)-new Date(b.date));
    displayTasks();
  }
}

function displayTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  let now = new Date();

  tasks.forEach(t => {
    let li = document.createElement("li");
    let due = new Date(t.date);

    // I added this check to help the user see what they've missed.
    if (due < now && t.date !== "") {
      li.innerText = `${t.text} (overdue)`;
      li.style.color = "red"; 
    } else {
      li.innerText = `${t.text} - ${t.date}`;
    }
    list.appendChild(li);
  });
}


// GRADE PROGRESS 
let goal = 0;
let grades = [];

function setGoal() {
  // I wrap this in Number() to make sure I'm not trying to do math on a string.
  goal = Number(document.getElementById("goalInput").value);
}

function addGrade() {
  let g = Number(document.getElementById("gradeInput").value);
  grades.push(g);

  // Math for the average grade calculation.
  let avg = grades.reduce((a,b)=>a+b,0)/grades.length;

  // This part updates the CSS width of the progress bar dynamically based on the score.
  let percent = (avg / goal) * 100;
  document.getElementById("progressFill").style.width = Math.min(percent, 100) + "%";
}


// POMODORO TIMER 
let time = 1500; // 25 minutes in seconds

function startTimer() {
  // I used setInterval to update the clock every second.
  let interval = setInterval(() => {
    time--;

    let min = Math.floor(time/60);
    let sec = time%60;

    // I used a ternary operator here to add a leading zero when seconds are less than 10.
    document.getElementById("timer").innerText =
      `${min}:${sec < 10 ? "0"+sec : sec}`;

    if (time <= 0) {
      clearInterval(interval);
      alert("Break time! 🦄");
    }
  }, 1000);
}