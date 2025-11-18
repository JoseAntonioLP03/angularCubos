import { Injectable } from "@angular/core";
import { HttpClient , HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "../../../environments/environment.development";
import { Cubo } from "../../models/Cubo";
import { User } from "../../models/User";
import { Usuario } from "../../models/Usuario";
import { Compra } from "../../models/Compra";
import { Router } from "@angular/router";

@Injectable()
export default class ServiceCubos{
    constructor (private _http:HttpClient,
        private _router:Router
    ){}

    cargarCubos():Observable<Array<Cubo>>{
        let request = "api/cubos"
        let url = environment.apiCubos + request;
        return this._http.get<Array<any>>(url)
    }

    cargarMarcas():Observable<any>{
        let request = "api/cubos/marcas"
        let url = environment.apiCubos + request;
        return this._http.get<any>(url)
    }

    cargarCubosXMarcas(marca:string):Observable<Array<Cubo>>{
        let request = "/api/Cubos/CubosMarca/"+marca
        let url = environment.apiCubos + request;
        return this._http.get<Array<Cubo>>(url)
    }

    //Login
    login(user:User):Observable<any>{
        let request = "/api/Manage/Login"
        let url = environment.apiCubos + request;
        return this._http.post(url,user);
    }

    cargarPerfil():Observable<Usuario>{
        let request = "/api/Manage/PerfilUsuario"
        let url = environment.apiCubos + request;
        //CREAMOS LA CABECERA DE LA PETICION
        let header = new HttpHeaders();
        //INDICAMOS EL TIPO DE OBJETO A ENVIAR EN DATA
        header = header.set("Authorization","bearer "+sessionStorage.getItem("token"));
        return this._http.get<Usuario>(url,{headers:header})
    }

    cargarCompras():Observable<Array<Compra>>{
        let request = "/api/Compra/ComprasUsuario"
        let url = environment.apiCubos + request;
        //CREAMOS LA CABECERA DE LA PETICION
        let header = new HttpHeaders();
        //INDICAMOS EL TIPO DE OBJETO A ENVIAR EN DATA
        header = header.set("Authorization","bearer "+sessionStorage.getItem("token"));
        return this._http.get<Array<Compra>>(url,{headers:header})
    }

    comprarCubo(idCubo:number):Observable<any>{
        let request = "/api/Compra/InsertarPedido/"+idCubo
        let url = environment.apiCubos + request;
        //CREAMOS LA CABECERA DE LA PETICION
        let header = new HttpHeaders();
        let x = {}
        //INDICAMOS EL TIPO DE OBJETO A ENVIAR EN DATA
        header = header.set("Authorization","bearer "+sessionStorage.getItem("token"));
        return this._http.post(url,x,{headers:header});
    }

    cerrarSesion():void{
        sessionStorage.clear();
        alert("Sesion Cerrada Correctamente")
        this._router.navigate(["/home"]);
    }
}