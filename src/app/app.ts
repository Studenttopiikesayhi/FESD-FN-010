import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 🟢 เพิ่ม ChangeDetectorRef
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
  users: User[] = [];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private cdr: ChangeDetectorRef, // 🟢 Inject ตัวช่วยรีเฟรชหน้าจอ
  ) {}

  ngOnInit() {
    this.registerForm = this.fb.group({
      userEmail: ['', [Validators.required, Validators.email]],
      userPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(15)]],
      userFirstName: ['', Validators.required],
      userLastName: ['', Validators.required],
      userTel: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      dateOfBirth: ['', Validators.required],
    });

    this.loadUsers();
  }

  // ดึงข้อมูลรายชื่อมาแสดงผล
  loadUsers() {
    this.http.get<any[]>('http://localhost:3000/users').subscribe({
      next: (data) => {
        this.users = data.map((item) => new User(item));
        this.cdr.detectChanges(); // 🟢 สั่งให้ Angular รีเฟรชหน้าจอทันที!
      },
      error: (err) => console.error('Error loading users', err),
    });
  }

  // เวลากดปุ่มลงทะเบียน
  onSubmit() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.http.post('http://localhost:3000/users/signup', this.registerForm.value).subscribe({
      next: (res: any) => {
        this.alertType = 'success';
        this.alertMessage = 'ลงทะเบียนสำเร็จ! (Status 201)';
        this.registerForm.reset();

        this.loadUsers(); // 🟢 โหลดข้อมูลใหม่ หน้าจอจะรีเฟรชอัตโนมัติจาก cdr ข้างบน
      },
      error: (err) => {
        this.alertType = 'danger';
        if (err.status === 409 || err.status === 422) {
          this.alertMessage = 'อีเมลนี้ใช้ลงทะเบียนไปแล้ว! (Status ' + err.status + ')';
        } else if (err.status === 400) {
          this.alertMessage = 'ข้อมูลไม่ถูกต้อง หรือเบอร์โทรไม่ใช่ตัวเลข! (Status 400)';
        } else {
          this.alertMessage = 'เกิดข้อผิดพลาดที่เซิร์ฟเวอร์! (Status 500)';
        }
        this.cdr.detectChanges(); // 🟢 บังคับรีเฟรชหน้าจอตอนโชว์ Error ด้วย
      },
    });
  }
}
