let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

const form = document.getElementById("workout-form");
const output = document.getElementById("output");
const weightSection = document.getElementById("weight-section");

let step = 1;
let currentWorkout;

function renderWorkouts() {
  output.innerHTML = "";

  workouts.forEach((w) => {
    const p = document.createElement("p");
    p.textContent = `${w.exercise}: ${w.sets} x ${w.reps} | Weight: ${w.weight} ${w.unit}`;
    output.appendChild(p);
  });
}

renderWorkouts();

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (step === 1) {
    const exercise = form.elements["exercise"].value;
    const sets = form.elements["sets"].value;
    const reps = form.elements["reps"].value;

    currentWorkout = {
      exercise: exercise,
      sets: sets,
      reps: reps,
    };

    weightSection.style.display = "block";
    step = 2;
  } else {
    const weight = document.getElementById("weight").value;
    const unit = document.getElementById("unit").value;

    currentWorkout.weight = weight;
    currentWorkout.unit = unit;

    workouts.push(currentWorkout);
    localStorage.setItem("workouts", JSON.stringify(workouts));

    renderWorkouts();

    form.reset();
    weightSection.style.display = "none";
    step = 1;
    currentWorkout = null;
  }
});
