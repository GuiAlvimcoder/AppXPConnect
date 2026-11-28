import { Routes } from '@angular/router';
import { LoginComponent } from './componentes/login/login.component';
import { HomeComponent } from './componentes/home/home.component';
import { SobreComponent } from './componentes/sobre/sobre.component';
import { ExperienciasComponent } from './componentes/experiencia/experiencias/experiencias.component';
import { ExperienciasDadosComponent } from './componentes/experiencia/experiencias-dados/experiencias-dados.component';
import { UsuariosDadosComponent } from './componentes/usuario/usuarios-dados/usuarios-dados.component';
import { CadastroEmpresaComponent } from './componentes/empresa/cadastro-empresa/cadastro-empresa.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'experiencias', component: ExperienciasComponent },
  { path: 'experiencias/:id', component: ExperienciasDadosComponent },
  { path: 'cadastro-usuario', component: UsuariosDadosComponent },
  { path: 'cadastro-empresa', component: CadastroEmpresaComponent },
  { path: 'sobre', component: SobreComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];
