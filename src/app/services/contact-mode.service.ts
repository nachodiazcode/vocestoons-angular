import { Injectable, signal } from '@angular/core';

export type ContactMode = 'proyecto' | 'postula';

@Injectable({ providedIn: 'root' })
export class ContactModeService {
  readonly mode = signal<ContactMode>('proyecto');

  setMode(mode: ContactMode): void {
    this.mode.set(mode);
  }
}
