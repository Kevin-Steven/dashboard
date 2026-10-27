import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MenuLateral } from "../../components/menu-lateral/menu-lateral";
import { TopBar } from "../../components/menu-lateral/top-bar/top-bar";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-dashboard-page',
  imports: [MenuLateral, TopBar, RouterOutlet],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './dashboard-page.html',
})
export default class DashboardPage {

}
