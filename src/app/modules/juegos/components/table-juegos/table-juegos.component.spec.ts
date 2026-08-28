import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';
import { TableJuegosComponent } from './table-juegos.component';

describe('TableJuegosComponent', () => {
  let component: TableJuegosComponent;
  let fixture: ComponentFixture<TableJuegosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableJuegosComponent, BadgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableJuegosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debería retornar "danger" para el género Shooter', () => {
    expect(component.getGenreBadge('Shooter')).toBe('danger');
  });

  it('debería retornar "primary" para el género MMORPG', () => {
    expect(component.getGenreBadge('MMORPG')).toBe('primary');
  });

  it('debería retornar "success" para el género MOBA', () => {
    expect(component.getGenreBadge('MOBA')).toBe('success');
  });

  it('debería retornar "warning" para el género Battle Royale', () => {
    expect(component.getGenreBadge('Battle Royale')).toBe('warning');
  });

  it('debería retornar "secondary" para un género no conocido', () => {
    expect(component.getGenreBadge('Género Desconocido')).toBe('secondary');
  });
});
