import { Component, DOCUMENT,inject, OnInit } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faInfo, faTrash, faPencil, faPlus, faPrint, faCircleXmark, faXmark, faSearch } from '@fortawesome/free-solid-svg-icons';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AdministradoresService } from '../../shared/services/administradores-service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [FontAwesomeModule, ReactiveFormsModule, NgClass],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin implements OnInit{
  doc = inject(DOCUMENT);
  builder = inject(FormBuilder);
  frmAdministradores : FormGroup;
  faInfo = faInfo; faTrash = faTrash; faPencil = faPencil; faPrint = faPrint; faCircleXmark = faCircleXmark; faPlus = faPlus; faSearch = faSearch;
 
 
    administradores : any; //(new MascotaClass()).data;
    srvAdministradores = inject(AdministradoresService)
    prev_page = 1;
    page = 1;
    per_page = 3;
    pages = [0];
    last_page : number = 0;
    admin : any

 constructor(){
  

        this.frmAdministradores = this.builder.group({
         id: [0],
         nombre: [''],
         especialidad: [''],
         telefono : [''],
         correo: [''],

        });
  }
  
  
  onNuevo(){
    this.frmAdministradores.reset();
    this.frmAdministradores.patchValue(
      {function : 0}
    )
  }
  onEditar(id : number) {
    this.srvAdministradores.getAdministrador(id)
    .subscribe((data)=> {this.frmAdministradores.setValue({

      id : Object(data).id,
      nombre : Object(data).nombre,
      especialidad : Object(data).especialidad,
      telefono : Object(data).telefono,
      correo : Object(data).correo,
      function : 1
    }
    )})
  }
  onEliminar(id : number){
    // alert("Eliminar doctor con id" + id)
    this.srvAdministradores.deleteAdministrador(id)
      .subscribe(
        (data) => {
          console.log(data);
          //this.Doctor = data;
        }
      )
  }
  onInfo(id : number){
    this.srvAdministradores.getAdministrador(id) 
      .subscribe((data) => {
        this.admin = data
        console.log(data)
      })
  }
  onGuardar(){
    const datos = this.frmAdministradores.value;
    console.log(datos);
    delete datos.functio;
    console.log(datos);

    if (datos.function ===0){
       this.srvAdministradores.createAdministrador(datos)
      .subscribe((res) => console.log(res));
    } else {
       this.srvAdministradores.updateAdministrador(datos.id, datos)
      .subscribe((res) => console.log(res));
    }     
  }
  onElementosPaginas(e : any){
    //console.log(e.target.value);
    this.per_page = e.target.value;
    this.onPaginar();
  }
  onPaginar(page : number = 1){ 
     this.srvAdministradores.getAdministradores(page, this.per_page)
    .subscribe(
      (data) => {
        this.administradores = Object(data).data;
        this.last_page = Object(data).last,
        console.log(this.last_page)
        this.pages.length = 0;
        for (let i = 1; i <= Object(data).pages; i++) {
          this.pages.push(i);
        }
      }
      
    )
    this.doc.getElementById("page"+this.prev_page)?.classList.remove('active')
    this.doc.getElementById("page1")?.classList.add('active');
    this.prev_page = 1;
  }
  onPaginarSig(){
    if (this.prev_page == this.last_page) {
      this.onPaginaClick(1);
    } else {
      this.onPaginaClick(this.prev_page + 1);
    }
  }
  onPaginarAnt(){
    if (this.prev_page == 1) {
      this.onPaginaClick(this.last_page);
    } else {
      this.onPaginaClick(this.prev_page - 1);
    }
  }
  onPaginaClick(page : number){
    this.doc.getElementById("page"+this.prev_page)?.classList.remove('active')
    this.doc.getElementById("page"+page)?.classList.add('active');
    this.prev_page = page;
    this.srvAdministradores.getAdministradores(page, this.per_page)
  .subscribe(
    (data) => {
      this.administradores = Object(data).data
    }
  )


  }
  ngOnInit(): void {
    this.page = 1;
    this.per_page = 5;
    this.onPaginar();
  }

}