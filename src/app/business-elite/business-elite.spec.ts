import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusinessElite } from './business-elite';

describe('BusinessElite', () => {
  let component: BusinessElite;
  let fixture: ComponentFixture<BusinessElite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusinessElite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusinessElite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
