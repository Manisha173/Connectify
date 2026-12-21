import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModerationQueueComponent } from './moderation-queue.component';

describe('ModerationQueueComponent', () => {
  let component: ModerationQueueComponent;
  let fixture: ComponentFixture<ModerationQueueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModerationQueueComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModerationQueueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
