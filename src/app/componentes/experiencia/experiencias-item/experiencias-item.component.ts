import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Experiencia } from '../../../Experiencia';

@Component({
  selector: 'app-experiencias-item',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './experiencias-item.component.html',
  styleUrl: './experiencias-item.component.css'
})
export class ExperienciasItemComponent {
  @Input() experiencia!: Experiencia;
}
