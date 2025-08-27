export class PostMetricsRequest {
    clientId: string;
    trainingHeartRate: string;
    trainingHeartPercentage: string;
    perceivedExertion: string;
  
    constructor(data: any) {
      this.clientId = data.clientId;
      this.trainingHeartRate = data.trainingHeartRate || '';
      this.trainingHeartPercentage = data.trainingHeartPercentage || '';
      this.perceivedExertion = data.perceivedExertion || '';
    }
  }
  