import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Experiencia } from '../../../Experiencia';
import { ExperienciaService } from '../../../servicos/experiencia.service';

@Component({
  selector: 'app-cadastro-empresa',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cadastro-empresa.component.html',
  styleUrl: './cadastro-empresa.component.css'
})
export class CadastroEmpresaComponent {
  experiencia: Experiencia = {
    titulo: '',
    categoria: '',
    bairro: '',
    descricao: '',
    data: '',
    horario: '',
    preco: 0,
    imagem: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
    empresa: ''
  };

  private experienciaService = inject(ExperienciaService);

  constructor(private rota: Router) {}

  cadastrarEvento() {
    const novaExp = { ...this.experiencia };
    delete novaExp.id;

    this.experienciaService.incluirExperiencia(novaExp).subscribe(() => {
      alert('Evento / Experiência cadastrado com sucesso!');
      this.rota.navigate(['/experiencias']);
    });
  }
}
