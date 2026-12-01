import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MemoryBoard } from './memory-board';

describe('MemoryBoard', () => {
  let component: MemoryBoard;
  let fixture: ComponentFixture<MemoryBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemoryBoard],
    }).compileComponents();

    fixture = TestBed.createComponent(MemoryBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
