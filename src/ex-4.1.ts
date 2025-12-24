type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return typeof user.age === "number" ? user.age >= 18 : false;;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ 
// user.age key age เราตั้งให้เป็น optional เมื่อเราเรียกใช้ function isAdult ส่งค่า object เข้าไปแต่ไม่มีค่า age user.age จึงมีค่าเป็น undefined ทำให้ไม่สามารถเทียบค่าได้
