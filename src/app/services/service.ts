import { Injectable } from "@angular/core";
import { environment } from "../../environments/environment.development";
import { FileModel } from "../models/filemodel";

@Injectable({
    providedIn: "root"
})

export class Service {
    private apiPostFiles = environment.apiPostFiles

    async uploadFile(file: File): Promise<any> {
        const base64Content = await this.convertFileToBase64(file);
        
        const model: FileModel = {
            fileName: file.name,
            fileContent: base64Content
        };

        const response = await fetch(this.apiPostFiles, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(model)
        });

        return await response.json();
    }

    private convertFileToBase64(file: File): Promise<string> {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const base64 = reader.result as string;
                // Separa el contenido por la coma que hay y
                // recupera el segundo elemento con el [1]
                const base64Content = base64.split(',')[1];
                resolve(base64Content);
            };
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(file);
        });
    }
}