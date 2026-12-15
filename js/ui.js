export function renderWorkouts(workouts, container) {

    container.innerHTML = "";

    workouts.forEach(workout => {

        const {
            exerciseName,
            muscleGroup,
            sets,
            reps,
            completed
        } = workout;

        const card = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = exerciseName;

        const muscle = document.createElement("p");
        muscle.textContent = `Muscle Group: ${muscleGroup}`;

        const setsText = document.createElement("p");
        setsText.textContent = `Sets: ${sets}`;

        const repsText = document.createElement("p");
        repsText.textContent = `Reps: ${reps}`;

        const status = document.createElement("p");
status.textContent =
    `Status: ${completed ? "Completed" : "Pending"}`;

const completeBtn = document.createElement("button");
completeBtn.textContent = "Complete";
completeBtn.classList.add("complete-btn");
completeBtn.dataset.id = workout.id;

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.classList.add("delete-btn");
deleteBtn.dataset.id = workout.id;

card.appendChild(title);
card.appendChild(muscle);
card.appendChild(setsText);
card.appendChild(repsText);
card.appendChild(status);
card.appendChild(completeBtn);
card.appendChild(deleteBtn);

container.appendChild(card);

    });
}

export function updateSummary(workouts) {

    const totalWorkouts =
        document.getElementById("total-workouts");

    const completedWorkouts =
        document.getElementById("completed-workouts");

    totalWorkouts.textContent =
        workouts.length;

    const completedCount =
        workouts.filter(
            workout => workout.completed
        ).length;

    completedWorkouts.textContent =
        completedCount;
}