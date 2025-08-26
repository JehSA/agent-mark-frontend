import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YoutubeShortGeneratorComponent } from './youtube-short-generator.component';

describe('YoutubeShortGeneratorComponent', () => {
  let component: YoutubeShortGeneratorComponent;
  let fixture: ComponentFixture<YoutubeShortGeneratorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [YoutubeShortGeneratorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(YoutubeShortGeneratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
