import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BarChartTopComponent } from './bar-chart-top.component';

describe('BarChartTopComponent', () => {
  let component: BarChartTopComponent;
  let fixture: ComponentFixture<BarChartTopComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BarChartTopComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BarChartTopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
