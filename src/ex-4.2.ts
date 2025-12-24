function processData(data: unknown): string {
  return typeof data === "string" ? data.toUpperCase() : "Not a string";
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ 
// data.toUpperCase() เพราะ เรากำหนดให้ data เป็น unknown ต้องมีการเช็ค type ของ argument ที่เข้ามาก่อนว่าสามารถใช้กับ function toUpperCase ได้ไหม
