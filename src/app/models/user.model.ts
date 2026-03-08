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
      throw new Error('Missing Data: ไม่พบข้อมูลวันเกิด');
    }

    // 🌟 พระเอกอยู่ตรงนี้ครับ: ตัดตัว T และเวลาทิ้ง เอาแค่วันที่ YYYY-MM-DD
    const dateStringOnly = this.dateOfBirth.split('T')[0];
    const birthDate = new Date(dateStringOnly);

    if (isNaN(birthDate.getTime())) {
      throw new Error('Invalid Date Format: รูปแบบวันที่ไม่ถูกต้อง');
    }

    // [TC-07] Strict Check
    const parts = dateStringOnly.split('-');
    if (parts.length === 3) {
      const y = parseInt(parts[0]);
      const m = parseInt(parts[1]) - 1;
      const d = parseInt(parts[2]);
      if (
        birthDate.getFullYear() !== y ||
        birthDate.getMonth() !== m ||
        birthDate.getDate() !== d
      ) {
        throw new Error('Invalid Date Format: รูปแบบวันที่ไม่ถูกต้อง');
      }
    }

    const today = new Date();

    // [TC-06] ตรวจสอบวันเกิดในอนาคต
    if (birthDate > today) {
      throw new Error('Invalid Date: วันเกิดอยู่ในอนาคตไม่ได้');
    }

    // การคำนวณอายุ
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  get displayAge(): string | number {
    try {
      return this.getAge();
    } catch (error) {
      return '-';
    }
  }
}
