import { Component, ChangeDetectionStrategy } from '@angular/core';
import { OpcionesMenu } from "./opciones-menu/opciones-menu";
import { MarcaMenu } from "./marca-menu/marca-menu";

@Component({
  selector: 'menu-lateral',
  imports: [OpcionesMenu, MarcaMenu],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './menu-lateral.html',
})
export class MenuLateral {

}
