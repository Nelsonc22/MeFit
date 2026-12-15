export class Exercise {
    constructor(
        exerciseName,
        muscleGroup
    ) {

this.exerciseName = exerciseName;

this.muscleGroup = muscleGroup;

}

get displayName() {
    return this.exerciseName;

}

getDetails() {
    return `${this.exerciseName} (${this.muscleGroup})`;
}

static fromJSON(data) {
    return new Exercise(
    data.exerciseName,
    data.muscleGroup
);

   }


}