import { Component, OnInit } from '@angular/core';
import ServiceCubos from '../services/serviceCubos';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { Cubo } from '../../models/Cubo';

@Component({
  selector: 'app-cubos-marca-component',
  imports: [],
  templateUrl: './cubos-marca-component.html',
  styleUrl: './cubos-marca-component.css',
  providers:[ServiceCubos]
})
export class CubosMarcaComponent implements OnInit{
  public cubos!: Array<Cubo>;

   constructor(
    private _service:ServiceCubos,
    private _activeRoute: ActivatedRoute,
    private _router:Router
  ){}


  ngOnInit(): void {
    this._activeRoute.params.subscribe((params:Params)=>{
      let marca = params["marca"];
      this._service.cargarCubosXMarcas(marca).subscribe(response=>{
        this.cubos = response;
      })
    })
  }

  comprarCubo(idCubo:number):void{
    if(sessionStorage.length===0){
        this._router.navigate(["/login"]);
      }else{
        this._service.comprarCubo(idCubo).subscribe(response=>{
        alert("Cubo comprado correctamente")
      })
      }
    }
}

