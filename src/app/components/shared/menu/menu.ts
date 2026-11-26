import { Component } from '@angular/core';
import { MenuItem } from './menu-item/menu-item';

@Component({
  imports: [MenuItem],
  standalone: true,
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
}
