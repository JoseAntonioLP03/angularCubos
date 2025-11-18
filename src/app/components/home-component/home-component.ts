import { Component, OnInit } from '@angular/core';
import ServiceCubos from '../services/serviceCubos';

@Component({
  selector: 'app-home-component',
  imports: [],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
  providers:[ServiceCubos]
})
export class HomeComponent implements OnInit{

    public cubos!: Array<any>;
    
    constructor(
      private _service:ServiceCubos,
    ) {}
  
    ngOnInit(): void {
      this._service.cargarCubos().subscribe(response =>{
      this.cubos = response
      console.log(this.cubos)
      })
    }
}
