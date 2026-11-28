import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../Usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  urlAPI = 'http://localhost:3000/usuarios';
  private http = inject(HttpClient);

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.urlAPI);
  }

  getUsuarioById(id: string | number): Observable<Usuario> {
    return this.http.get<Usuario>(this.urlAPI + '/' + id);
  }

  incluirUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.urlAPI, usuario);
  }

  alterarUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(this.urlAPI + '/' + usuario.id, usuario);
  }

  excluirUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.delete<Usuario>(this.urlAPI + '/' + usuario.id);
  }
}
