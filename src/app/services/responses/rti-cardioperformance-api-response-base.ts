export class RtiCardioperformanceApiResponseBase<T> {
  success: boolean = false;
  message: string = '';
  data!: T;
  errors: string[] = [];
}