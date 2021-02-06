import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BarChartBottomComponent } from './bar-chart-bottom.component';

describe('BarChartBottomComponent', () => {
  let component: BarChartBottomComponent;
  let fixture: ComponentFixture<BarChartBottomComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BarChartBottomComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BarChartBottomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
