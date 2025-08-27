import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientVewComponent } from './client-vew.component';

describe('ClientVewComponent', () => {
  let component: ClientVewComponent;
  let fixture: ComponentFixture<ClientVewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientVewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientVewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
