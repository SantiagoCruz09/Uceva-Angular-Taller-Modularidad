import { Component, inject, OnInit } from '@angular/core';
import { Game } from '../../interfaces/juegos.interface';
import { JuegosService } from '../../services/juegos.service';

@Component({
  selector: 'app-list-juegos',
  template: `<app-table-juegos [juegos]="juegos"></app-table-juegos>`,
  standalone: false,
})
export class ListJuegosComponent implements OnInit {
  juegos: Game[] = [];
  private juegosService = inject(JuegosService);

  ngOnInit(): void {
    this.juegosService.getAllGames().subscribe({
      next: (juegos) => this.juegos = juegos,
      error: (error) => console.error(error),
    });
  }
}