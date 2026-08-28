import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableJuegosComponent } from './table-juegos.component';

describe('TableJuegosComponent', () => {
  let component: TableJuegosComponent;
  let fixture: ComponentFixture<TableJuegosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableJuegosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableJuegosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
