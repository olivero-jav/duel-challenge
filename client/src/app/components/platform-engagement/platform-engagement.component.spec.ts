import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlatformEngagementComponent } from './platform-engagement.component';

describe('PlatformEngagementComponent', () => {
  let component: PlatformEngagementComponent;
  let fixture: ComponentFixture<PlatformEngagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlatformEngagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlatformEngagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
