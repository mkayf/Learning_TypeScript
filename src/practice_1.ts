// Q1 Ek function likho jo input le:
// string | number
// Agar string ho → uski length return karo
// Agar number ho → usko 2 se multiply karke return karo

function getData(input: string | number) {
  if (typeof input === "string") {
    return input.length;
  }

  return input * 2;
}

console.log(getData("Kaif"));
console.log(getData(4));

// Q2
// Tumhare paas ye union type hai:
type Admin = { name: string; role: "admin"; permissions: string[] };
type User = { name: string; role: "user"; email: string };
// Ek function likho:
// getUserInfo(person)
// Agar Admin ho → "Admin with X permissions"
// Agar User ho → "User with email XYZ"
// Hint: property access par TypeScript error nahi aana chahiye.

const person: Admin = {
  name: "Kaif",
  role: "admin",
  permissions: ["create", "read", "update", "delete"],
};

function getUserInfo(person: Admin | User): string {
  if ("permissions" in person) {
    return `Admin with ${person.permissions.join(" ")} permissions`;
  }
  
  return `User with email ${person.email}`;
}

console.log(getUserInfo(person));

// Level 3: Discriminated Union
// Q3 Ye shape types hain:
type Circle = { kind: "circle"; radius: number };
type Rectangle = { kind: "rectangle"; width: number; height: number };
type Shape = Circle | Rectangle;
// Function likho:
// calculateArea(shape: Shape)
// Circle → π × r²
// Rectangle → width × height
// Extra condition:
// if/else ke bahar koi property access allowed nahi honi chahiye.

const circleObj: Shape = {
  kind: "rectangle",
  width: 12,
  height: 34,
};

const calculateArea = (shape: Shape): number => {
  if (shape.kind === "circle") {
    return Math.PI * (shape.radius * shape.radius);
  } else {
    return shape.width * shape.height;
  }
};

console.log(calculateArea(circleObj));

// Level 4: Custom Type Guard
// Q4
// Tumhein API se ye data milta hai:
type ApiResponse =
  | { success: true; data: string[] }
  | { success: false; error: string };
// Ek custom type guard likho:
// isSuccessResponse(response)
// Us guard ko use karke:
// success ho → data map karo
// failure ho → error log karo
// Compiler ko har jagah pata hona chahiye ke kaunsa case hai.

function isSuccessResponse(response: ApiResponse) {
  return response.success === true;
}

function showData(response: ApiResponse) {
  try {
    if (isSuccessResponse(response)) {
      return response.data.map((item) => item);
    }

    throw new Error(response.error);
  } catch (e) {
    console.log(e);
  }
}

// Level 5: Real-world style narrowing
// Q5 Function ko ye input milta hai:
// string | string[] | null
// Rules:
// null → "No input"
// string → "Single value"
// string[]
// empty ho → "Empty list"
// warna → "List with N items"
// Goal:
// Clean checks
// No type assertions (as)
// No any

function showText(input: string | string[] | null): string{
    if(input == null) return "No input";
    if(typeof input === "string") return "Single value";
    if(Array.isArray(input) && input.length === 0) return "Empty list";
    
    return `List with ${input.length} items`;
}

function isString(value: unknown): value is string{
    return typeof value === "string";
}

function handleVal(value: unknown){
    if(isString(value)){
        return value.toUpperCase();
    }
}

console.log(handleVal(234));