import { Workout }
from "./models/Workout.js";

const workoutJSON = `[
{
  "id": 1,
  "exerciseName": "Bench Press",
  "muscleGroup": "Chest",
  "sets": 4,
  "reps": 10,
  "completed": false
},
{
  "id": 2,
  "exerciseName": "Squats",
  "muscleGroup": "Legs",
  "sets": 4,
  "reps": 8,
  "completed": true
},
{
  "id": 3,
  "exerciseName": "Deadlift",
  "muscleGroup": "Back",
  "sets": 4,
  "reps": 6,
  "completed": false
},
{
  "id": 4,
  "exerciseName": "Overhead Press",
  "muscleGroup": "Shoulders",
  "sets": 4,
  "reps": 10,
  "completed": false
},
{
  "id": 5,
  "exerciseName": "Bicep Curls",
  "muscleGroup": "Arms",
  "sets": 3,
  "reps": 12,
  "completed": true
}
]`;

const parsedWorkouts =
JSON.parse(workoutJSON);

export let workouts =
parsedWorkouts.map(
    workout =>
        new Workout(
            workout.id,
            workout.exerciseName,
            workout.muscleGroup,
            workout.sets,
            workout.reps,
            workout.completed
        )
);

export function addWorkout(newWorkout) {
    workouts.push(newWorkout);
}

export function deleteWorkout(id) {

    const index = 
    workouts.findIndex(
        workout => workout.id === id
    );

    if (index !== -1) {
        workouts.splice(index, 1);
    }
    
}

export function completeWorkout(id) {

     const index =
        workouts.findIndex(
            workout => workout.id === id
        );

    if (index !== -1) {

        workouts[index] = {

            ...workouts[index],

            completed: true

        };

    }

}