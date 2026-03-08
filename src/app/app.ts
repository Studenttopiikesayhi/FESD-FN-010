import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { User } from './models/user.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class AppComponent implements OnInit {
  registerForm!: FormGroup;
  alertMessage: string | null = null;
  alertType: 'success' | 'danger' = 'success';
  users: User[] = []; // ไว้เก็บข้อมูลแสดงตารางข้อ 6

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {}

  ngOnInit() {
    // 🛡️ ข้อ 3.2: Form Validation ตามสั่งอาจารย์
    this.registerForm = this.fb.group({
      userEmail: ['', [Validators.required, Validators.email]],
      userPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(15)]],
      userFirstName: ['', Validators.required],
      userLastName: ['', Validators.required],
      userTel: ['', [Validators.required, Validators.pattern('^[0-9]+$')]], // ดักต้องเป็นตัวเลขเท่านั้น
      dateOfBirth: ['', Validators.required], // HTML5 input="date" ดักรูปแบบ YYYY-MM-DD ให้แล้ว
    });

    this.loadUsers(); // โหลดรายชื่อผู้ใช้งานมารอไว้
  }

  // ดึงข้อมูลรายชื่อมาแสดงผล
  loadUsers() {
    this.http.get<any[]>('http://localhost:3000/users').subscribe({
      next: (data) => {
        // แปลงข้อมูลที่ได้ให้เป็น Object ของ User เพื่อให้ใช้ getAge() ได้
        this.users = data.map((item) => new User(item));
      },
      error: (err) => console.error('Error loading users', err),
    });
  }

  // เวลากดปุ่มลงทะเบียน
  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched(); // บังคับให้แสดงสีแดงถ้ากรอกผิด
      return;
    }

    // ส่งข้อมูลไปหา Backend
    this.http.post('http://localhost:3000/users/signup', this.registerForm.value).subscribe({
      next: (res: any) => {
        // 🟢 ข้อ 4.1: สำเร็จ 201
        this.alertType = 'success';
        this.alertMessage = 'ลงทะเบียนสำเร็จ! (Status 201)';
        this.registerForm.reset();
        this.loadUsers();
      },
      error: (err) => {
        // 🔴 ข้อ 4.2: ดัก Error ตาม Status
        this.alertType = 'danger';
        if (err.status === 409 || err.status === 422) {
          this.alertMessage = 'อีเมลนี้ใช้ลงทะเบียนไปแล้ว! (Status ' + err.status + ')';
        } else if (err.status === 400) {
          this.alertMessage = 'ข้อมูลไม่ถูกต้อง หรือเบอร์โทรไม่ใช่ตัวเลข! (Status 400)';
        } else {
          this.alertMessage = 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์! (Status 500)';
        }
      },
    });
  }
}
