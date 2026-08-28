import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { ListCursosComponent } from './list-cursos.component';
import { CursosService } from '../../services/cursos.service';
import { Course } from '../../interfaces/cursos.interface';

describe('ListCursosComponent', () => {
  let component: ListCursosComponent;
  let fixture: ComponentFixture<ListCursosComponent>;
  let getAllCoursesSpy: jest.Mock;

  const mockCourses: Course[] = [
    { id: 1, name: 'Curso de prueba', credits: 3, professor: 'Prof. Test', area: 'Software' }
  ];

  beforeEach(async () => {
    getAllCoursesSpy = jest.fn();

    await TestBed.configureTestingModule({
      declarations: [ListCursosComponent],
      providers: [
        { provide: CursosService, useValue: { getAllCourses: getAllCoursesSpy } }
      ]
    })
    .compileComponents();
  });

  it('should create', () => {
    getAllCoursesSpy.mockReturnValue(of(mockCourses));
    fixture = TestBed.createComponent(ListCursosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('debería cargar los cursos correctamente en ngOnInit', () => {
    getAllCoursesSpy.mockReturnValue(of(mockCourses));
    fixture = TestBed.createComponent(ListCursosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.courses).toEqual(mockCourses);
  });

  it('debería manejar el error si el servicio falla', () => {
    getAllCoursesSpy.mockReturnValue(throwError(() => new Error('Error simulado')));
    fixture = TestBed.createComponent(ListCursosComponent);
    component = fixture.componentInstance;

    jest.spyOn(console, 'error').mockImplementation(() => {});
    fixture.detectChanges();

    expect(console.error).toHaveBeenCalled();
  });
});