import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { JuegosService } from './juegos.service';

describe('JuegosService', () => {
  let service: JuegosService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(JuegosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getAllGames debería retornar un Observable con juegos', () => {
    service.getAllGames().subscribe((games) => {
      expect(games).toBeDefined();
      expect(Array.isArray(games)).toBe(true);
    });
  });
});