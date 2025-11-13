import { Component } from '@angular/core';
import { Service } from '../../services/service';

@Component({
  selector: 'app-home',
  imports: [],
  template: `
    <div>
      <h2>Main Home</h2>
      <p>Selecciona un archivo</p>
      <div class="flex gap-2">
        <input  type="file" class="bg-blue-500 p-1 cursor-pointer border rounded" (change)="onFileSelected($event)">
        <button class="bg-green-500 cursor-pointer p-1 rounded" (click)="subirArchivo()">Subir archivo</button>
      </div>
    </div>
  `,
})
export class Home {
  selectedFile: File | null = null;
  fileService: Service = new Service();

  async onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      console.log('Archivo seleccionado:', this.selectedFile.name);
    }
  }

  async subirArchivo() {
    if (this.selectedFile) {
      try {
        const result = await this.fileService.uploadFile(this.selectedFile);
        console.log('Archivo subido:', result);
        alert('Archivo subido exitosamente');
      } catch (error) {
        console.error('Error:', error);
        alert('Error al subir archivo');
      }
    } else {
      alert('Selecciona un archivo primero');
    }
  }
}
