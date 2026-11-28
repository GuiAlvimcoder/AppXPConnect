import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Usuario } from '../../../Usuario';
import { UsuarioService } from '../../../servicos/usuario.service';

@Component({
  selector: 'app-usuarios-dados',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './usuarios-dados.component.html',
  styleUrl: './usuarios-dados.component.css'
})
export class UsuariosDadosComponent {
  usuario: Usuario = {
    nome: '',
    email: '',
    telefone: '',
    senha: '',
    interesses: ''
  };
  confirmarSenha: string = '';

  private usuarioService = inject(UsuarioService);

  constructor(private rota: Router) {}

  cadastrarUsuario() {
    if (this.usuario.senha !== this.confirmarSenha) {
      alert('As senhas não conferem!');
      return;
    }

    const novoUsuario = { ...this.usuario };
    delete novoUsuario.id;

    this.usuarioService.incluirUsuario(novoUsuario).subscribe(() => {
      alert('Usuário cadastrado com sucesso!');
      this.rota.navigate(['/login']);
    });
  }
}
