import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ColesCharacterSheetComponent } from './coles-character-sheet.component';

describe('ColesCharacterSheetComponent', () => {
  let component: ColesCharacterSheetComponent;
  let fixture: ComponentFixture<ColesCharacterSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColesCharacterSheetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ColesCharacterSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
