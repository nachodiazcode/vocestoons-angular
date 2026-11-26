import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet />`,
})
export class App {
  // Inicializa sincronización de tema al arrancar en cualquier ruta (/ o /gracias)
  private readonly _theme = inject(ThemeService);
}
