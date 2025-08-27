export interface Monitoring {
    id: string;
    createdAt: Date;
    preExerciseBloodPressure: string;
    postExerciseBloodPressure: string;
    preExerciseSpo2: string;
    preExerciseHeartRate: string;
    duringExerciseHeartRate: string;
    postExerciseHeartRate: string;
    bloodGlucose: string;
    trainingHeartRateAndPercentage: string;
    perceivedExertion: string;
    observations: string;
    clientId: string;
    updatedAt: string; // Use Date type if you plan to work with Date objects
}
