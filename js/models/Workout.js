import { Exercise }
from "./Exercise.js";

export class Workout
extends Exercise {
    constructor(
        id,
        exerciseName,
        muscleGroup,
        sets,
        reps,
        completed
    ) {
        super(
            exerciseName,
            muscleGroup
        );
        this.id = id;
        this.sets = sets;
        this.reps = reps;
        this.completed = completed;
    }

    completeWorkout() {
        this.completed = true;
    }

    toggleWorkout() {

        this.completed =
        !this.completed;
    }

}