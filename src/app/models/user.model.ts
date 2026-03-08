export class User {
  userEmail?: string;
  userPassword?: string;
  userFirstName?: string;
  userLastName?: string;
  userTel?: string;
  dateOfBirth?: string;

  constructor(data?: Partial<User>) {
    Object.assign(this, data);
  }

  getAge(): number {
    if (!this.dateOfBirth || this.dateOfBirth === '') {
      throw new Error('Missing Data: ไม่พบข้อมูลวันเกิด'); // สำหรับ TC-08
    }

    const birthDate = new Date(this.dateOfBirth);

    // 1. ตรวจสอบเบื้องต้นว่ารูปแบบวันที่ถูกต้องไหม (เช่น ใส่ตัวอักษรแทนตัวเลข)
    if (isNaN(birthDate.getTime())) {
      throw new Error('Invalid Date Format: รูปแบบวันที่ไม่ถูกต้อง');
    }

    // 2. [TC-07] Strict Check: ป้องกัน JavaScript ปัดวันที่ (เช่น 31 ก.พ. -> 3 มี.ค.)
    const parts = this.dateOfBirth.split('-');
    if (parts.length === 3) {
      const y = parseInt(parts[0]);
      const m = parseInt(parts[1]) - 1; // เดือนใน JS เริ่มที่ 0
      const d = parseInt(parts[2]);
      if (
        birthDate.getFullYear() !== y ||
        birthDate.getMonth() !== m ||
        birthDate.getDate() !== d
      ) {
        throw new Error('Invalid Date Format: รูปแบบวันที่ไม่ถูกต้อง'); // ดักจับวันที่ไม่มีอยู่จริง
      }
    }

    const today = new Date();

    // 3. [TC-06] ตรวจสอบวันเกิดในอนาคต
    if (birthDate > today) {
      throw new Error('Invalid Date: วันเกิดอยู่ในอนาคตไม่ได้'); //
    }

    // 4. การคำนวณอายุ (Logic ตาม TC-01 ถึง TC-10)
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }
}
