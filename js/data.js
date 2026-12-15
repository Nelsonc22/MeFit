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

export let workouts = JSON.parse(workoutJSON);

export function addWorkout(newWorkout) {
    workouts.push(newWorkout);
}