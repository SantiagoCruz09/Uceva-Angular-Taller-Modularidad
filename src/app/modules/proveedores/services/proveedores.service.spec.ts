import { TestBed } from '@angular/core/testing';

import { ProveedoresService } from './proveedores.service';

describe('ProveedoresService', () => {
  let service: ProveedoresService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProveedoresService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getAllProveedores debería retornar un Observable con proveedores', () => {
    service.getAllProveedores().subscribe((proveedores) => {
      expect(proveedores).toBeDefined();
      expect(Array.isArray(proveedores)).toBe(true);
      expect(proveedores.length).toBeGreaterThan(0);
    });
  });
});
