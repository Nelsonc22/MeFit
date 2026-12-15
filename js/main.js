import { 
    workouts,
    addWorkout,
    deleteWorkout,
    completeWorkout
} from "./data.js";

import { 
    renderWorkouts,
    updateSummary
} from "./ui.js";

import {
    getMotivationQuote
} from "./services/api.js";

const workoutList = document.getElementById("workout-list");

// Initial render of workouts and summary
renderWorkouts(
    workouts,
    workoutList
);

updateSummary(workouts);

const workoutForm =
document.getElementById("workout-form");

const message =
document.getElementById("message");

const searchInput =
document.getElementById("search-input");

const quoteButton =
document.getElementById("quote-btn");

const quoteText = 
document.getElementById("quote-text");

searchInput.addEventListener(
    "keyup",
    function() {

        const searchTerm =
            searchInput.value
            .toLowerCase();

        const filteredWorkouts =
            workouts.filter(
                workout =>
                    workout.exerciseName
                    .toLowerCase()
                    .includes(searchTerm)
            );

        renderWorkouts(
            filteredWorkouts,
            workoutList
        );

    }
);

workoutForm.addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        const exerciseName =
         document.getElementById("exercise-name")
         .value
         .trim();

         const muscleGroup =
         document.getElementById("muscle-group")
         .value
         .trim();

         const sets = 
         document.getElementById("sets")
         .value;

         const reps = 
         document.getElementById("reps")
         .value;

         if (
            !exerciseName ||
            !muscleGroup ||
            !sets ||
            !reps
         ) {
            message.textContent =
            "Please fill in all fields.";
            return;
         }

         const newWorkout = {
            id: Date.now(),
            exerciseName,
            muscleGroup,
            sets: Number(sets),
            reps: Number(reps),
            completed: false
         };

         addWorkout(newWorkout);
         renderWorkouts(
            workouts,
            workoutList
         );
         updateSummary(workouts);

         message.textContent =
         "Workout added successfully!";
         workoutForm.reset();
    }
);

workoutList.addEventListener(
    "click",
    function (event) {
        const id =
        Number(event.target.dataset.id);

        if (event.target.classList.contains(
"delete-btn")) {
            deleteWorkout(id);
            renderWorkouts(
                workouts,
                workoutList
            );
            updateSummary(workouts);
        }
        if (event.target.classList.contains(
"complete-btn")) {
            completeWorkout(id);
            renderWorkouts(
                workouts,
                workoutList
            );
            updateSummary(workouts);
        }
    }
);

quoteButton.addEventListener(
    "click",
    async function() {
        quoteText.textContent =
        "loading motivation.."
        try {
            const quote =
            await getMotivationQuote();

            quoteText.textContent =
            `"${quote.advice}"`;
        } catch(error) {
            quoteText.textContent =
            "Unable to load quote. Please try again"
        }
    }
);

