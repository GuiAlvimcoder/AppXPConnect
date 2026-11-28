import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Experiencia } from '../Experiencia';

@Injectable({
  providedIn: 'root'
})
export class ExperienciaService {
  urlAPI = 'http://localhost:3000/experiencias';
  private http = inject(HttpClient);

  getExperiencias(): Observable<Experiencia[]> {
    return this.http.get<Experiencia[]>(this.urlAPI);
  }

  getExperienciaById(id: string | number): Observable<Experiencia> {
    return this.http.get<Experiencia>(this.urlAPI + '/' + id);
  }

  incluirExperiencia(experiencia: Experiencia): Observable<Experiencia> {
    return this.http.post<Experiencia>(this.urlAPI, experiencia);
  }

  alterarExperiencia(experiencia: Experiencia): Observable<Experiencia> {
    return this.http.put<Experiencia>(this.urlAPI + '/' + experiencia.id, experiencia);
  }

  excluirExperiencia(experiencia: Experiencia): Observable<Experiencia> {
    return this.http.delete<Experiencia>(this.urlAPI + '/' + experiencia.id);
  }
}
