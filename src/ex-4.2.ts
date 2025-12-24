function processData(data: unknown): string {
  return typeof data === "string" ? data.toUpperCase() : "Not a string";
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// error เพราะ parameter ในบรรทัดที่ 1 เป็น unknown ทำให้ argument ที่ส่งไปเป็น type อะไรก็ได้ เมื่อส่งเป็นตัวเลขไป ทำให้ใช้ method function toUpperCase() ไม่ได้
