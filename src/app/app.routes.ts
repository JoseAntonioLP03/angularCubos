import { Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { CubosMarcaComponent } from './components/cubos-marca-component/cubos-marca-component';
import { LoginComponent } from './components/login-component/login-component';
import { PerfilComponent } from './components/perfil-component/perfil-component';
import { ComprasComponent } from './components/compras-component/compras-component';

export const routes: Routes = [
    {path:"", component: HomeComponent},
    {path:"marca/:marca", component: CubosMarcaComponent},
    {path:"login", component: LoginComponent},
    {path:"perfil", component: PerfilComponent},
    {path:"compras", component: ComprasComponent},

];
