import { HttpClient } from '@angular/common/http';
import { inject,Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdministradoresService {
  private apiURL = 'http://localhost:3000'

  http = inject(HttpClient)
    constructor(){
    this.getAdministradores().subscribe((data) => console.log(data))
  }

  getAdministradores(page : number = 1, per_page : number = 3){
    return this.http.get(`${this.apiURL}/admin?_page=${page}&_per_page=${per_page}`);
  }
  getAdministrador(id: number){
    return this.http.get(`${this.apiURL}/admin/${id}`);
  }
  deleteAdministrador(id : number){
    return this.http.delete(`${this.apiURL}/admin/${id}`);

  }
  updateAdministrador(id : number , data : any){
    delete data.function; 
    return this.http.put(`${this.apiURL}/admin/ ${id}`, data) ; //put es actualizar con un id
    
  }   
  createAdministrador(data : any){
    delete data.function;  
    return this.http.post(`${this.apiURL}/admin/`, data)

  } 
}