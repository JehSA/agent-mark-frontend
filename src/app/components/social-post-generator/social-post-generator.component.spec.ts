import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SocialPostGeneratorComponent } from './social-post-generator.component';

describe('SocialPostGeneratorComponent', () => {
  let component: SocialPostGeneratorComponent;
  let fixture: ComponentFixture<SocialPostGeneratorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SocialPostGeneratorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SocialPostGeneratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
