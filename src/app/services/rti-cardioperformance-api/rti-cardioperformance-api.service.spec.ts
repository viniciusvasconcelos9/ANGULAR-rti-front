import { RtiCardioperformanceApiService } from './rti-cardioperformance-api.service';
import { TestBed } from '@angular/core/testing';



describe('RtiCardioperformanceApiService', () => {
  let service: RtiCardioperformanceApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RtiCardioperformanceApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
