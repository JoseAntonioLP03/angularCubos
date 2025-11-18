import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import ServiceCubos from '../services/serviceCubos';

@Component({
  selector: 'app-menu-component',
  imports: [RouterLink],
  templateUrl: './menu-component.html',
  styleUrl: './menu-component.css',
  providers:[ServiceCubos]
})
export class MenuComponent implements OnInit{
  public marcas!: Array<any>;
  
  constructor(
    private _service:ServiceCubos,
  ) {}

  ngOnInit(): void {
    this._service.cargarMarcas().subscribe(response =>{
    this.marcas = response
    console.log(this.marcas)
    })
  }

  cerrarSesion():void{
    this._service.cerrarSesion();
  }
}
