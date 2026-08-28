import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { Game } from '../../interfaces/juegos.interface';
import { JuegosService } from '../../services/juegos.service';
import { TableJuegosComponent } from '../../components/table-juegos/table-juegos.component';
import { BadgeComponent } from '../../../shared/components/badge/badge.component';
import { ListJuegosComponent } from './list-juegos.component';

describe('ListJuegosComponent', () => {
  let component: ListJuegosComponent;
  let fixture: ComponentFixture<ListJuegosComponent>;
  let juegosService: jest.Mocked<JuegosService>;

  const mockGames: Game[] = [
    {
      id: 1,
      title: 'Test Game',
      thumbnail: 'https://example.com/thumb.jpg',
      short_description: 'A test game',
      game_url: 'https://example.com/play',
      genre: 'Shooter',
      platform: 'PC (Windows)',
      publisher: 'Test Publisher',
      developer: 'Test Developer',
      release_date: '2022-01-01',
      freetogame_profile_url: 'https://example.com/test-game',
    },
  ];

  beforeEach(async () => {
    const mockJuegosService = {
      getAllGames: jest.fn(),
    };

    await TestBed.configureTestingModule({
      declarations: [ListJuegosComponent, TableJuegosComponent, BadgeComponent],
      providers: [
        { provide: JuegosService, useValue: mockJuegosService },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListJuegosComponent);
    component = fixture.componentInstance;
    juegosService = TestBed.inject(JuegosService) as jest.Mocked<JuegosService>;
  });

  it('debería crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debería llamar a getAllGames al iniciar', () => {
    juegosService.getAllGames.mockReturnValue(of(mockGames));
    fixture.detectChanges();
    expect(juegosService.getAllGames).toHaveBeenCalled();
  });

  it('debería asignar los juegos recibidos del servicio', () => {
    juegosService.getAllGames.mockReturnValue(of(mockGames));
    fixture.detectChanges();
    expect(component.juegos).toEqual(mockGames);
  });

  it('debería manejar el error cuando falla getAllGames', () => {
    component.juegos = [];
    const errorResponse = new Error('Error al cargar juegos');

    jest.spyOn(console, 'error').mockImplementation(() => {});
    juegosService.getAllGames.mockReturnValue(throwError(() => errorResponse));

    fixture.detectChanges();

    expect(juegosService.getAllGames).toHaveBeenCalled();
    expect(console.error).toHaveBeenCalledWith(errorResponse);
    expect(component.juegos.length).toBe(0);
  });
});
