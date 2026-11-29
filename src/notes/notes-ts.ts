// type anonation
let username: string = "Ahmed";
const age: number = 25;
const isActive: boolean = true;
let family: any = "500";

username='ali';
family= 100;


// Type Inference
const user = 'ahmed';
const ages = 33;
const isNinga= true;

// -------------------------------------------------------------------------------------------------------

// The any Type
let value: any = "Hello";

value = 100;
value = true;
value = { name: "Ahmed" };

let people = value.name


// The unknown Type
function processData(data: unknown) {
  if (typeof data === "number") {
    return data * 2;
  }

  if (typeof data === "string") {
    return data.toUpperCase();
  }

  return "Unsupported type";
}

console.log(processData(10));
console.log(processData("hello"));
console.log(processData(true));


// The never Type
function throwError(message: string): never {
  throw new Error(message);
}

function infiniteLoop(): never {
  while (true) {
    // Infinite loop
  }
}

type Status = "pending" | "success" | "failed";

function handleStatus(status: Status) {
  switch (status) {
    case "pending":
      return "Waiting";

    case "success":
      return "Completed";

    case "failed":
      return "Something went wrong";

    default: {
      const exhaustiveCheck: never = status;
      return exhaustiveCheck;
    }
  }
}

// ----------------------------------------------------------------------------------------
// Basic Types
// Type Annotation
// Type Inference
// any
// unknown
// Type Narrowing باستخدام typeof
// never
// Exhaustive Checking
// ----------------------------------------------------------------------------------------

// Arrays

let products: string[] = ["Laptop", "Phone", "Tablet"];
let productss: Array<string> = ["Laptop", "Phone", "Tablet"];


let valuess: (string | number)[] = ["Laptop",1500,"Phone",800];


type Product = {
  id: number;
  name: string;
  price: number;
};

const products: Product[] = [
  {
    id: 1,
    name: "Laptop",
    price: 1500
  },
  {
    id: 2,
    name: "Phone",
    price: 800
  }
];

products.push({
  id: 3,
  name: "Tablet",
  price: 500
});


// Tuples (number-type-arrange)

let user: [number, string, boolean];

user = [1, "Ahmed", true];

// -----------------------------------------------------------------------

// Inline Object Type Annotation
const user: {
  id: number;
  name: string;
  email: string;
} = {
  id: 1,
  name: "Ahmed",
  email: "ahmed@example.com"
};


// Type Alias
type User = {
  id: number;
  name: string;
  email: string;
};

const users: User[] = [
  {
    id: 1,
    name: "Ahmed",
    email: "ahmed@example.com"
  },
  {
    id: 2,
    name: "Mohamed",
    email: "mohamed@example.com"
  }
];


// interface
interface User {
  id: number;
  name: string;
}

interface Admin extends User {
  permissions: string[];
}

interface DetailedProduct extends Product {
  description: string;
}


// Nested Objects
interface User {
  id: number;
  name: string;

  address: {
    city: string;
    country: string;
    postalCode: string;
  };
}

const user: User = {
  id: 1,
  name: "Ahmed",
  address: {
    city: "Cairo",
    country: "Egypt",
    postalCode: "11511"
  }
};


interface Address {
  city: string;
  country: string;
  postalCode: string;
}

interface User {
  id: number;
  name: string;
  address: Address;
}


// Optional Properties
interface User {
  id: number;
  name: string;
  email?: string;
}


//---------------------------------------------------------------------------------------

// type vs interface
type ID = string | number;
type Status = "pending" | "success" | "failed";
type Coordinates = [number, number];


// Extending
interface User {
  id: number;
}

interface Admin extends User {
  permissions: string[];
}


type User = {
  id: number;
};

type Admin = User & {
  permissions: string[];
};


// Declaration Merging
// Intersection Type

interface User {
  id: number;
}

interface User {
  name: string;
}

type Status = "active" | "inactive";

type Admin = User & {
  permissions: string[];
};


// --------------------------------------------------------------

// Functions & Function Types
// Event Handlers - Data Fetching - Utility Functions - Server Actions - Callback Functions

// Function Parameters
function calculateTotal(
  price: number,
  quantity: number
): number {
  return price * quantity;
}


function getUsername(): string {
  return "Ahmed";
}


// void
function printMessage(message: string): void {
  console.log(message);
}


// Return & Void & Never
function throwError(message: string): never {
  throw new Error(message);
}


// Optional Parameters
function greet(name: string, age?: number) {
  console.log(name);

  if (age !== undefined) {
    console.log(age);
  }
}


// Default Parameters
function greet(name: string, country = "Egypt") {
  console.log(`${name} from ${country}`);
}


// Function Type Annotations
type Calculator = (a: number, b: number) => number;

const add: Calculator = (a, b) => {
  return a + b;
};

const subtract: Calculator = (a, b) => {
  return a - b;
};


// Arrow Functions
const multiply = (a: number, b: number): number => {
  return a * b;
};


type Multiply = (a: number, b: number) => number;

const multiply: Multiply = (a, b) => a * b;


// Callback Functions
function processUser(
  name: string,
  callback: (username: string) => void
): void {
  callback(name);
}

processUser("Ahmed", (username) => {
  console.log(`Hello ${username}`);
});


// -----------------------------------------------------------------------------------------------------
// Function Parameters
// Return Types
// Return Type Inference
// Void & Never
// Optional Parameters
// Default Parameters
// Function Type Annotations
// Arrow Functions
// Callback Functions
// -----------------------------------------------------------------------------------------------------


// Union Types
type Userrr = {
  id: string | number;
  name: string;
};


// Literal Types
type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

type Order = {
  id: number;
  status: OrderStatus;
};

//----------------------------------------------------------------------------------------

// Type Narrowing & Type Guards
function printId(id: string | number) {
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(2));
  }
}


// in (object)
type Admin = {
  name: string;
  permissions: string[];
};

type Customer = {
  name: string;
  purchases: number;
};

function showUser(user: Admin | Customer) {
  if ("permissions" in user) {
    console.log(user.permissions);
  } else {
    console.log(user.purchases);
  }
}


//insteadof (object.classes) 
function handleDate(value: Date | string) {
  if (value instanceof Date) {
    console.log(value.getFullYear());
  } else {
    console.log(value.toUpperCase());
  }
}


// Custom Type Guards
type Customer = {
  name: string;
  shippingAddress: string;
};

type Admin = {
  name: string;
  permissions: string[];
};

function isAdmin(user: Customer | Admin): user is Admin {
  return "permissions" in user;
}


// Discriminated Unions
type PendingOrder = {
  status: "pending";
  createdAt: Date;
};

type ShippedOrder = {
  status: "shipped";
  trackingNumber: string;
};

type DeliveredOrder = {
  status: "delivered";
  deliveredAt: Date;
};

type Order =
  | PendingOrder
  | ShippedOrder
  | DeliveredOrder;

function getOrderInfo(order: Order) {
  switch (order.status) {
    case "pending":
      console.log(order.createdAt);
      break;

    case "shipped":
      console.log(order.trackingNumber);
      break;

    case "delivered":
      console.log(order.deliveredAt);
      break;
  }
}  


// ------------------------------------------------------------------------------

// Generics
function returnValue<T>(value: T): T {
  return value;
}

const numberResult = returnValue<number>(100);

const stringResult = returnValue<string>("Hello");

const booleanResult = returnValue<boolean>(true);


// Type Argument Inference
const result = returnValue(100);


// T = Type
// K = Key
// V = Value
// U = Type إضافي


// Generic Interfaces
interface Box<T> {
  content: T;
}

const numberBox: Box<number> = {
  content: 100,
};


// Generic Constraints
function getId<T extends { id: number }>(item: T) {
  return item.id;
}

getId({ id: 10, name: "Laptop" }); // Valid

getId({ id: 20, email: "test@test.com" }); // Valid

getId({ name: "Ahmed" }); // Error


// Generic Constraints - keyof
type User = {
  id: number;
  name: string;
  email: string;
};

type UserKeys = keyof User;
type UserKeys = "id" | "name" | "email";


function getProperty<T, K extends keyof T>(obj: T, key: K) {
  return obj[key];
}

const user = { id: 1, name: "Ahmed" };

const result = getProperty(user, "name");


// ---------------------------------------------------------------------------------

// Utility Types
type User = {
  id: number;
  name: string;
  email: string;
  password: string;
};

type CreateUser = Omit<User, "id">;
type ProductSummary = Pick<Product, "name" | "price">;
type UpdateUser = Partial<User>;
type CompleteUser = Required<User>;
type RolePermissions = Record<User, boolean>;

type ReadonlyProduct = Readonly<Product>;

const product: ReadonlyProduct = {
  id: 1,
  name: "Laptop",
  price: 1000,
};


// ---------------------------------------------------------------------------------

// Enum
enum OrderStatus {
  Pending,
  Processing,
  Shipped,
  Delivered,
  Cancelled,
}

const status = OrderStatus.Pending;


// String Enums
enum OrderStatus {
  Pending = "PENDING",
  Processing = "PROCESSING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
  Cancelled = "CANCELLED",
}


// enum - function
enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}

function updateOrderStatus(status: OrderStatus) {
  console.log(status);
}

// Union of Literal Types vs Enum
type OrderStatus = "PENDING" | "SHIPPED" | "DELIVERED";
const status: OrderStatus = "SHIPPED";


enum OrderStatus {
  Pending = "PENDING",
  Shipped = "SHIPPED",
  Delivered = "DELIVERED",
}
const status: OrderStatus = OrderStatus.Shipped;
// ملحوظة مهمة: الـ Enum في TypeScript له وجود وقت التشغيل في JavaScript، بينما الـ Union Type بيختفي بعد تحويل الكود إلى JavaScript.


// ------------------------------------------------------------------------------------------------

// Type Assertions
const input = document.querySelector(
  "#username"
) as HTMLInputElement;


// Type Assertion - unknown
const response: unknown = {
  name: "Ahmed",
  age: 25,
};

const user = response as {
  name: string;
  age: number;
};

console.log(user.name);


// Non-null Assertion Operator !
const input = document.querySelector("#email")!;


//Assertion Angle Brackets
let value: unknown = "Hello";
const result = (<string>value).toUpperCase();
const result = (value as string).toUpperCase();


// Practical Review
