import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Experiencia } from '../../../Experiencia';
import { ExperienciaService } from '../../../servicos/experiencia.service';
import { ExperienciasItemComponent } from '../experiencias-item/experiencias-item.component';

@Component({
  selector: 'app-experiencias',
  standalone: true,
  imports: [ExperienciasItemComponent, FormsModule],
  templateUrl: './experiencias.component.html',
  styleUrl: './experiencias.component.css'
})
export class ExperienciasComponent implements OnInit {
  experiencias: Experiencia[] = [];
  private experienciaService = inject(ExperienciaService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.experienciaService.getExperiencias().subscribe((dado) => {
      this.experiencias = dado;
      this.cdr.detectChanges();
      console.log(this.experiencias);
    });
  }
}
