import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // 👈 แก้ตรงนี้จาก App เป็น AppComponent

bootstrapApplication(AppComponent, appConfig) // 👈 แก้ตรงนี้ด้วยครับ
  .catch((err) => console.error(err));
