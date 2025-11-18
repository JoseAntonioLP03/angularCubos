import { Component } from '@angular/core';
import ServiceCubos from '../services/serviceCubos';
import { User } from '../../models/User';
import { Router, RouterLink } from '@angular/router';
import { Usuario } from '../../models/Usuario';

@Component({
  selector: 'app-perfil-component',
  imports: [RouterLink],
  templateUrl: './perfil-component.html',
  styleUrl: './perfil-component.css',
  providers:[ServiceCubos]
})
export class PerfilComponent {

    public usuario!: Usuario;

    constructor(
    private _service:ServiceCubos,
    private _router:Router
  ) {}
  

  ngOnInit(): void {
    if(sessionStorage.length===0){
      this._router.navigate(["/login"]);
    }else{
      this._service.cargarPerfil().subscribe(response =>{
        this.usuario = response
      })
    }
  }
}
