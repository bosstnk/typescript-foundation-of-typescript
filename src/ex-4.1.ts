type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return typeof user.age === "number" ? user.age >= 18 : false;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ
//error เพราะ argument ในบรรทัดที่ 11 ไม่ได้ส่งค่า age ไป ทำให้ undefined ทำให้บรรทัดที่ 8 ไม่สามารถเทียบค่ากันได้
