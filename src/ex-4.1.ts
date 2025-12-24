type User = {
  id: string;
  name: string;
  age?: number;
};

function isAdult(user: User): boolean {
  return typeof user.age === "number" && user.age >= 18 ? true : false;
}

const result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false

// Error ที่เจอคือ
// ไม่ได้เชคก่อนว่า user.age เป็น number ไหม จึงเกิด error 