import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Experiencia } from '../../../Experiencia';
import { ExperienciaService } from '../../../servicos/experiencia.service';

@Component({
  selector: 'app-experiencias-dados',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './experiencias-dados.component.html',
  styleUrl: './experiencias-dados.component.css'
})
export class ExperienciasDadosComponent implements OnInit {
  experiencia: Experiencia = {
    titulo: '',
    categoria: '',
    bairro: '',
    descricao: '',
    data: '',
    horario: '',
    preco: 0,
    imagem: '',
    empresa: ''
  };
  tipoOperacao: string = 'ALTERAR';

  private experienciaService = inject(ExperienciaService);
  private cdr = inject(ChangeDetectorRef);

  constructor(private activatedRoute: ActivatedRoute, private rota: Router) {}

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.params['id'];
    if (id) {
      this.experienciaService.getExperienciaById(id).subscribe((dado) => {
        this.experiencia = dado;
        this.cdr.detectChanges();
      });
    }
  }

  novaExperiencia() {
    this.tipoOperacao = 'INCLUIR';
  }

  submit() {
    if (this.tipoOperacao === 'INCLUIR') {
      const novaExp = { ...this.experiencia };
      delete novaExp.id;
      this.experienciaService.incluirExperiencia(novaExp).subscribe(() => {
        this.tipoOperacao = 'ALTERAR';
        alert('Nova experiência salva com sucesso!');
        this.rota.navigate(['/experiencias']);
      });
    } else {
      this.experienciaService.alterarExperiencia(this.experiencia).subscribe(() => {
        alert('Dados alterados com sucesso!');
        this.rota.navigate(['/experiencias']);
      });
    }
  }

  abrirModal() {
    const modalDiv = document.getElementById('myModal');
    if (modalDiv != null) {
      modalDiv.style.display = 'block';
    }
  }

  fecharModal() {
    const modalDiv = document.getElementById('myModal');
    if (modalDiv != null) {
      modalDiv.style.display = 'none';
    }
  }

  excluirExperiencia() {
    this.fecharModal();
    this.experienciaService.excluirExperiencia(this.experiencia).subscribe(() => {
      alert('Experiência excluída!');
      this.rota.navigate(['/experiencias']);
    });
  }
}
