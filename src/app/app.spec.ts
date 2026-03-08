import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app';
import { User } from './models/user.model';

describe('Unit Test Project: FESD-FN-O1O', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  // ส่วนที่ 1: ตรวจสอบการสร้าง Component
  it('ควรสร้างตัวแอปพลิเคชันขึ้นมาได้ (Component Creation)', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // ส่วนที่ 2: การทดสอบเมธอด getAge() ตาม Test Case TC-01 ถึง TC-10
  describe('User Model: getAge() Method Comprehensive Tests', () => {
    it('TC-01: วันเกิดผ่านมาแล้วในปีนี้ (1990-01-01)', () => {
      const user = new User({ dateOfBirth: '1990-01-01' });
      // ปีปัจจุบัน 2026: 2026 - 1990 = 36 ปี
      expect(user.getAge()).toBe(36);
    });

    it('TC-02: วันนี้ตรงกับวันเกิดพอดี (1990-03-08)', () => {
      // สมมติวันนี้คือ 8 มี.ค. 2026
      const user = new User({ dateOfBirth: '1990-03-08' });
      expect(user.getAge()).toBe(36);
    });

    it('TC-03: วันเกิดยังมาไม่ถึงในปีนี้ (1990-12-31)', () => {
      const user = new User({ dateOfBirth: '1990-12-31' });
      // ยังไม่ถึงวันเกิดปีนี้ อายุต้องเป็น 35
      expect(user.getAge()).toBe(35);
    });

    it('TC-04: เพิ่งเกิดวันนี้ / เด็กแรกเกิด (2026-03-08)', () => {
      const user = new User({ dateOfBirth: '2026-03-08' });
      expect(user.getAge()).toBe(0);
    });

    it('TC-05: วันเกิดปีอธิกสุรทิน (2000-02-29)', () => {
      const user = new User({ dateOfBirth: '2000-02-29' });
      // ปี 2026 ผ่านกุมภาพันธ์มาแล้ว: 2026 - 2000 = 26 ปี
      expect(user.getAge()).toBe(26);
    });

    it('TC-06: วันเกิดในอนาคต - Invalid Date (2027-01-01)', () => {
      const user = new User({ dateOfBirth: '2027-01-01' });
      expect(() => user.getAge()).toThrowError('Invalid Date: วันเกิดอยู่ในอนาคตไม่ได้');
    });

    it('TC-07: รูปแบบวันที่ผิดพลาด - ไม่มีอยู่จริง (31/02/1990)', () => {
      const user = new User({ dateOfBirth: '1990-02-31' }); // ISO Format ที่ผิดพลาด
      expect(() => user.getAge()).toThrowError('Invalid Date Format: รูปแบบวันที่ไม่ถูกต้อง');
    });

    it('TC-08: ค่าว่างหรือ Null (null/undefined)', () => {
      const user = new User({ dateOfBirth: '' });
      expect(() => user.getAge()).toThrowError('Missing Data: ไม่พบข้อมูลวันเกิด');
    });

    it('TC-09: อายุขัยสูงสุด - Edge Case (1900-01-01)', () => {
      const user = new User({ dateOfBirth: '1900-01-01' });
      // 2026 - 1900 = 126 ปี
      expect(user.getAge()).toBe(126);
    });

    it('TC-10: รอยต่อเดือน - วันก่อนวันเกิด 1 วัน (1990-03-09)', () => {
      // วันนี้ 8 มี.ค. วันเกิดคือพรุ่งนี้ 9 มี.ค.
      const user = new User({ dateOfBirth: '1990-03-09' });
      expect(user.getAge()).toBe(35);
    });
  });
});
