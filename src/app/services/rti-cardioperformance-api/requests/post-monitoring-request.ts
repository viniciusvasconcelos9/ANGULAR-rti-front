export class PostMonitoringRequest {
  clientId: string;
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

  constructor(data: any) {
    this.clientId = data.clientId;
    this.createdAt = data.createdAt ? new Date(data.createdAt) : new Date(); 
    this.preExerciseBloodPressure = data.preExerciseBloodPressure || '';
    this.postExerciseBloodPressure = data.postExerciseBloodPressure || '';
    this.preExerciseSpo2 = data.preExerciseSpo2 || '';
    this.preExerciseHeartRate = data.preExerciseHeartRate || '';
    this.duringExerciseHeartRate = data.duringExerciseHeartRate || '';
    this.postExerciseHeartRate = data.postExerciseHeartRate || '';
    this.bloodGlucose = data.bloodGlucose || '';
    this.trainingHeartRateAndPercentage = data.trainingHeartRateAndPercentage || '';
    this.perceivedExertion = data.perceivedExertion || '';
    this.observations = data.observations || '';
  }
}
