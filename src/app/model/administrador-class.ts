import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdministradorClass {
        data : any;
      constructor(){
         this.data = [
            {
                id: 1,
                idAdmin : '703340198',
                nombre : 'Satoru',
                especialidad : 'Forense',

                telefono : 'pedrito1273@gmail.com',
                correo : '6547830',
            },
            {
                id: 2,
                idAdmin : '703340198',
                nombre : 'Yuji',
                especialidad : 'Forense',

                telefono : 'Benito1263@gmail.com',
                correo : '236986872',
            },
            {
                id: 3,
                idAdmin : '703340198',
                nombre : 'Shoko',
                especialidad : 'Forense',

                telefono : 'camela1243@gmail.com',
                correo : '575293470',
            },
        ]

        
    }
}
