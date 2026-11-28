import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  public email: string = '';
  public password: string = '';

  constructor(private rota: Router) {}

  login() {
    if (this.email.trim() === '' || this.password.trim() === '') {
      alert('Digitação do Login e Password é obrigatória!');
      return;
    } else {
      this.rota.navigate(['/home']);
    }
  }
}
