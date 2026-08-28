import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { Proveedor } from '../../interfaces/proveedores.interface';
import { ProveedoresService } from '../../services/proveedores.service';
import { TableProveedoresComponent } from '../../components/table-proveedores/table-proveedores.component';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';
import { ListProveedoresComponent } from './list-proveedores.component';

describe('ListProveedoresComponent', () => {
  let component: ListProveedoresComponent;
  let fixture: ComponentFixture<ListProveedoresComponent>;
  let proveedoresService: ProveedoresService;

  const mockProveedores: Proveedor[] = [
    {
      id: 1,
      nombre: 'Test Proveedor',
      contacto: 'Juan Perez',
      telefono: '311 222 3344',
      categoria: 'Materia Prima',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListProveedoresComponent, TableProveedoresComponent, BadgeComponent],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProveedoresComponent);
    component = fixture.componentInstance;
    proveedoresService = TestBed.inject(ProveedoresService);
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería llamar a getAllProveedores al iniciar', () => {
    const spyGetAll = jest.spyOn(proveedoresService, 'getAllProveedores').mockReturnValue(of(mockProveedores));
    fixture.detectChanges();
    expect(spyGetAll).toHaveBeenCalled();
  });

  it('debería asignar los proveedores recibidos del servicio', () => {
    jest.spyOn(proveedoresService, 'getAllProveedores').mockReturnValue(of(mockProveedores));
    fixture.detectChanges();
    expect(component.proveedores).toEqual(mockProveedores);
  });

  it('debería manejar el error cuando falla getAllProveedores', () => {
    component.proveedores = [];
    const errorResponse = new Error('Error al cargar proveedores');

    jest.spyOn(console, 'error').mockImplementation(() => {});
    jest.spyOn(proveedoresService, 'getAllProveedores').mockReturnValue(throwError(() => errorResponse));

    fixture.detectChanges();

    expect(proveedoresService.getAllProveedores).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith(errorResponse);
    expect(component.proveedores.length).toBe(0);
  });
});
