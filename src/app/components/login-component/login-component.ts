import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import ServiceCubos from '../services/serviceCubos';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment.development';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../models/User';


@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
    providers:[ServiceCubos]

})
export class LoginComponent {
public user!: User;
  @ViewChild("email") cajaemail!: ElementRef;
  @ViewChild("password") cajapassword!: ElementRef;


  constructor(
    private _service:ServiceCubos,
    private _router:Router
  ){}

  login(): void{
    let userName = this.cajaemail.nativeElement.value;
    let password = this.cajapassword.nativeElement.value;
    let user = new User(userName,password);
    this._service.login(user).subscribe(response =>{
      alert("Logueado Correctamente")
      let token = response.response
      sessionStorage.setItem('token', token);
      this._router.navigate(["/perfil"]);
    })
  }
}
