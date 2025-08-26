import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IaPromptComponent } from './ia-prompt.component';

describe('IaPromptComponent', () => {
  let component: IaPromptComponent;
  let fixture: ComponentFixture<IaPromptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IaPromptComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IaPromptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
