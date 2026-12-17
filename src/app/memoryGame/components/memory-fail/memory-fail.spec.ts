import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { MemoryFail } from './memory-fail';

describe('MemoryFail', () => {
  let component: MemoryFail;
  let fixture: ComponentFixture<MemoryFail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MemoryFail],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(MemoryFail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
