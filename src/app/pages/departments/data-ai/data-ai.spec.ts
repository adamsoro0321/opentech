import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataAi } from './data-ai';

describe('DataAi', () => {
  let component: DataAi;
  let fixture: ComponentFixture<DataAi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataAi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataAi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
