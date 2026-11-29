export default function Tailiwind(){


    return(
        <>
<h1>Tailiwind</h1>

{/*  Introduction & Utility-First CSS */}
{/*  Flexbox - Grid - Position - Margin & Padding - Responsive Design */}


{/*  Colors & Backgrounds */}
<h1 className="text-red-500">Hello World</h1>
<p className="text-blue-700">Welcome</p>
<span className="text-green-600">Success</span>

<div className="bg-blue-500">Hello Tailwind</div>

<div className="bg-blue-500/50">  Semi Transparent Background</div>


{/* Custom Colors */}
<div className="bg-[#1e293b]">  Custom Background</div>
<p className="text-[#ff5733]">  Custom Text Color</p>


{/* Background Images */}
<div className="bg-[url('/images/banner.jpg')] bg-cover bg-center">  Content</div>

{/* ------------------------------------------------------------------------------------ */}

{/* Typography */}
{/* Font Size */}
<h1 className="text-3xl">Heading</h1>
<p className="text-base">Normal paragraph</p>
<small className="text-sm">Small text</small>

{/* Font Weight */}
<p className="font-light">Light</p>
<p className="font-normal">Normal</p>
<p className="font-medium">Medium</p>
<p className="font-semibold">Semi Bold</p>
<p className="font-bold">Bold</p>

{/* Text Alignment */}
<p className="text-left">Left</p>
<p className="text-center">Center</p>
<p className="text-right">Right</p>

{/* Line Height */}
<p className="leading-tight">  This is a paragraph with tight line spacing.</p>
<p className="leading-relaxed">  This is a paragraph with relaxed line spacing.</p>

{/* Letter Spacing */}
<h1 className="tracking-tight">Hello World</h1>
<h1 className="tracking-normal">Hello World</h1>
<h1 className="tracking-wide">Hello World</h1>


{/* Text Decoration & Transformation */}
<p className="underline">Underlined Text</p>
<p className="line-through">Deleted Text</p>
<p className="no-underline">Normal Decoration</p>
<p className="uppercase">hello world</p>
<p className="lowercase">HELLO WORLD</p>
<p className="capitalize">hello world</p>

{/* ------------------------------------------------------------------------------------ */}

{/* Spacing */}
{/* Padding */}
<div className="p-4">  Content</div>
<div className="pt-4">  Content</div>
<div className="pb-4">  Content</div>
<div className="pl-4">  Content</div>
<div className="pr-4">  Content</div>
<div className="px-4">  Content</div>
<div className="py-4">  Content</div>

{/* Margin */}
<div className="m-4">  Content</div>

{/* Negative Margin */}
<div className="-mt-4">  Content</div>

{/* Space Between Elements */}
<div className="space-y-4">
  <div className="bg-blue-100 p-4">Item 1</div>
  <div className="bg-blue-100 p-4">Item 2</div>
  <div className="bg-blue-100 p-4">Item 3</div>
</div>

{/* ------------------------------------------------------------------------------------ */}

{/* Sizing – Width & Height */}
<div className="w-64 bg-blue-500">  Content</div>
<div className="w-full bg-blue-500">  Content</div>
<div className="w-screen bg-blue-500">  Content</div>

<div className="h-32 bg-green-500">  Content</div>

{/* Min Width & Max Width */}
<div className="min-w-64">  Content</div>
<div className="w-full max-w-4xl mx-auto">  Page Content</div>
<div className="min-h-screen">  Page Content</div>
<div className="max-h-64 overflow-y-auto">  Long Content...</div>

{/* ------------------------------------------------------------------------------------ */}

{/* Borders, Radius & Shadows */}
{/* Borders */}
<div className="border" border-2 border-blue-500>  Product Card</div>
<div className="border-t-2 border-b-2">  Content</div>

{/* Radius */}
<div className="rounded-sm">Small</div>
<div className="rounded-lg">Large</div>
<div className="rounded-xl">Extra Large</div>
<div className="rounded-full">Full</div>

{/* Shadows */}
<div className="shadow-sm">  Product Card</div>
<div className="shadow-lg">  Product Card</div>
<div className="shadow-xl">  Product Card</div>

{/* ------------------------------------------------------------------------------------ */}

{/* Flexbox */}
<div className="flex">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<div className="flex flex-row">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

<div className="flex flex-col">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>

{/* Justify Content - Main Axis*/}
<div className="flex justify-start"> <div>Logo</div><div>Login</div> </div>
<div className="flex justify-center"> <div>Logo</div><div>Login</div> </div>
<div className="flex justify-end"> <div>Logo</div><div>Login</div> </div>
<div className="flex justify-between"> <div>Logo</div><div>Login</div> </div>
<div className="flex justify-around"> <div>Logo</div><div>Login</div> </div>
<div className="flex justify-evenly"> <div>Logo</div><div>Login</div> </div>

{/* ------------------------------------------------------------------------------------ */}

{/* Align Items - Cross Axis */}
{/* Align Items */}
<div className="flex items-start">  <div><h2>Product Name</h2><p>Product Description</p></div></div>
<div className="flex items-center">  <div><h2>Product Name</h2><p>Product Description</p></div></div>
<div className="flex items-end">  <div><h2>Product Name</h2><p>Product Description</p></div></div>
<div className="flex items-stretch">  <div><h2>Product Name</h2><p>Product Description</p></div></div>
<div className="flex items-baseline">  <div><h2>Product Name</h2><p>Product Description</p></div></div>

{/* Gap */}
<div className="flex gap-4">  <button>Login</button>  <button>Register</button></div>
<div className="flex gap-y-4">  <button>Login</button>  <button>Register</button></div>
<div className="flex gap-x-4">  <button>Login</button>  <button>Register</button></div>

{/* Flex Wrap */}
<div className="flex flex-nowrap gap-4">  <div className="w-40">Item 1</div>  <div className="w-40">Item 2</div></div>
<div className="flex flex-wrap gap-4">  <div className="w-40">Item 1</div>  <div className="w-40">Item 2</div></div>
<div className="flex flex-wrap-reverse gap-4">  <div className="w-40">Item 1</div>  <div className="w-40">Item 2</div></div>

{/* Flex Grow & Shrink */}
<div className="flex gap-4"><div className="grow">Main Content</div><div>Sidebar</div></div>
<div className="flex gap-4"><div className="grow-0">Main Content</div><div>Sidebar</div></div>
<div className="flex gap-4"><div className="shrink-0">Main Content</div><div>Sidebar</div></div>
<div className="flex gap-4"><div className="shrink">Main Content</div><div>Sidebar</div></div>

{/* ------------------------------------------------------------------------------------ */}

{/* CSS Grid */}
{/* Display Grid */}
<div className="grid grid-cols-3 gap-4">
  <div>Product 1</div>
  <div>Product 2</div>
  <div>Product 3</div>
  <div>Product 4</div>
  <div>Product 5</div>
  <div>Product 6</div>
</div>

{/* Grid Rows */}
<div className="grid grid-rows-3 grid-flow-col gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  <div>Item 4</div>
  <div>Item 5</div>
  <div>Item 6</div>
</div>

{/* ------------------------------------------------------------------------------------ */}

{/* Column Span & Row Span */}
<div className="grid grid-cols-3 gap-4">
  <div className="col-span-2">Product 1</div>
  <div>Product 2</div>
  <div>Product 3</div>
  <div className="row-span-2">Product 4</div>
</div>

{/* Arbitrary Values */}
<div className="grid grid-cols-[200px_1fr_2fr] gap-4">
  <div>Sidebar</div>
  <div>Main Content</div>
  <div>Extra Content</div>
</div>

{/* ------------------------------------------------------------------------------------ */}

{/* Responsive Grid ( auto-fill / auto-fit ) */}
<div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
<div> html </div>
<div> html </div>
<div> html </div>
<div> html </div>
</div>

{/* Positioning & Display */}
{/* Display */}
<div className="block">Block Element</div>
<span className="inline">Inline Element</span>
<div className="inline-block w-32 h-20">  Inline Block</div>
<div className="hidden">  Hidden Content</div>
<div className="flex">  Hidden Content</div>
<div className="grid">  Hidden Content</div>

{/* Position (page - parent element) */}
  <div className="sticky top-0 right-0">    Badge  </div>
  <div className="static top-0 right-0">    Default  </div>
<div className="relative">
  <div className="absolute top-0 right-0">    Badge  </div>
  <div className="fixed top-0 right-0">    Badge  </div>
</div>

{/* position Offsets */}
<div className="relative">
  <div className="absolute top-4 right-4">  New</div>
  <div className="absolute bottom-4 left-4">  New</div>
</div>

{/* Inset */}
<div className="relative">
  <div className="absolute inset-0 right-4">  New</div>
  <div className="absolute inset-x-0 left-4">  New</div>
  <div className="absolute inset-y-0 left-4">  New</div>
  <div className="absolute top-0 left-4">  New</div>
</div>

{/* Z-Index */}
<div className="relative">
  <div className="absolute z-0">Element 1</div>
  <div className="absolute z-10">Element 1</div>
  <div className="absolute z-20">Element 2</div>
  <div className="absolute z-auto">Element 2</div>
</div>

{/* ------------------------------------------------------------------------------------ */}
{/* Responsive Design  (Mobile - Tablet - Desktop)*/}
{/* sm:	640px | md: 768px | lg: 1024px | xl: 1280px | 2xl: 1536px */}
{/* Mobile First Approach */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  <p>ProductCard </p>
  <p>ProductCard </p>
  <p>ProductCard </p>
  <p>ProductCard </p>
</div>

{/* Responsive Display */}
<div className="block md:hidden">  Mobile Menu</div>
<div className="hidden md:block">  Desktop Menu</div>

{/* Responsive Flexbox */}
<div className="flex flex-col md:flex-row gap-4">
  <div>Product Image</div>
  <div>Product Details</div>
</div>

{/* Responsive Spacing & Sizing */}
<div className="p-4 md:p-8 lg:p-12"> 
    <h1 className="text-2xl md:text-4xl">  Welcome  </h1>
    </div>

{/* Custom Breakpoints */}
<div className="text-sm min-[900px]:text-xl">  Responsive Text</div>


{/* ------------------------------------------------------------------------------------ */}
{/* Hover */}
<button className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded">  Click Me</button>

{/* Focus */}
<input
  type="text"
  className="border border-gray-300 focus:border-blue-500 focus:outline-none rounded p-2"
  />

{/* Active */}
<button className="bg-blue-500 hover:bg-blue-600 active:bg-blue-800 text-white p-2 rounded">Submit</button>

{/* Disabled */}
<button
  disabled
  className="bg-blue-500 text-white px-4 py-2 rounded
             disabled:bg-gray-400 disabled:cursor-not-allowed">  Submit</button>

{/* Group Hover */}
<div className="group p-4 border rounded-lg hover:shadow-lg">
  <img src="/product.jpg" alt="Product" />
  <h2 className="text-gray-800 group-hover:text-blue-500">
    Product Name
  </h2>
</div>

{/* Peer - Peer-checked   (siblings) */}
<label>
  <input type="checkbox" className="peer" />
  <span className="peer-checked:text-blue-600">
    Accept Terms & Conditions
  </span>
</label>


{/* ------------------------------------------------------------------------------------ */}
{/* Dark Mode (prefers-color-scheme) */}
<div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white p-6 rounded-lg">
  <h1 className="text-2xl font-bold">
    Welcome Back
  </h1>
  <p className="text-gray-600 dark:text-gray-300">
    This is a dashboard.
  </p>
</div>

{/* Configure Dark Mode - Local Storage */}
<div className={isDark ? "dark" : ""}>
    <button onClick={() => setIsDark(!isDark)}>
    Toggle Theme
    </button>
    </div>

{/* ------------------------------------------------------------------------------------ */}
{/* Transitions */}
<button className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors duration-300">
  Click Me </button>
<button className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded transition-all">
  Click Me </button>
<button className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded transition-500">
  Click Me </button>

{/* Animations */}
<div className="animate-spin">  Loading...</div>

<div className="relative">
  <span className="animate-ping absolute h-4 w-4 rounded-full bg-green-400"></span>
  <span className="relative h-4 w-4 rounded-full bg-green-500 block"></span>
</div>

<div className="animate-pulse bg-gray-300 rounded h-6 w-32"></div>

<div className="animate-bounce">  ↓</div>

{/* Duration */}
<button className="transition-colors duration-500 hover:bg-blue-700">  Click Me</button>

{/* Delay */}
<div className="transition-opacity delay-300 hover:opacity-50">  Hover Me</div>

{/* Easing */}
<div className="transition-transform duration-500 ease-linear hover:scale-110">  Product Card</div>
<div className="transition-transform duration-500 ease-in hover:scale-110">  Product Card</div>
<div className="transition-transform duration-500 ease-out hover:scale-110">  Product Card</div>
<div className="transition-transform duration-500 ease-in-out hover:scale-110">  Product Card</div>

{/* Custom Animations */}

{/* Custom (color-font-fontSize-Spacing-) */}
{/* @theme {
    --color-brand: #123456;

    --font-brand: "Cairo", sans-serif;

    --text-display: 3.5rem;
    --text-heading: 2rem;
    --text-body: 1rem;

    --spacing-18: 4.5rem;
    --spacing-22: 5.5rem;

    --radius-card: 1.25rem;
    --radius-button: 0.75rem;

    --shadow-card: 0 4px 20px rgb(0 0 0 / 0.08);
}
    */}


    {/* Custom Utilities */}
    {/* @utility text-shadow-custom {
  text-shadow: 2px 2px 4px rgb(0 0 0 / 0.3);
} */}


    {/* Theme Variables vs CSS Variables */}
    <div className="bg-brand">  Hello</div>
    <div className="p-[var(--my-custom-value)]">  Hello</div>


{/* ------------------------------------------------------------------------------------ */}
{/* Reusable Components */}
{/* function Button({ children, variant = "primary" }) {
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700",
    danger: "bg-red-600 hover:bg-red-700",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-900",
  };

  return (
    <button
      className={`${variants[variant]} text-white px-4 py-2 rounded-lg transition-colors`}
    >
      {children}
    </button>
  );


  <Button variant="primary">Save</Button>
  <Button variant="danger">Delete</Button>
  <Button variant="secondary">Cancel</Button> */}


  {/* Conditional Classes - clsx library - tailwind-merge */}
  {/* function Button({ isActive }) {
  return (
    <button
      className={`px-4 py-2 rounded ${
        isActive ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
      }`}
    >
      Dashboard
    </button>
  );
} */}

{/* import clsx from "clsx";

function Button({ isActive, isDisabled }) {
  return (
    <button
      disabled={isDisabled}
      className={clsx(
        "px-4 py-2 rounded transition-colors",
        isActive && "bg-blue-600 text-white",
        !isActive && "bg-gray-200 text-gray-800",
        isDisabled && "opacity-50 cursor-not-allowed"
      )}
    >
      Dashboard
    </button>
  );
} */}


{/* Class Names */}
{/* Layout: flex, grid, block
Sizing: w-full, h-48
Spacing: p-4, gap-3
Typography: text-xl, font-bold
Colors & Backgrounds: bg-white, text-gray-900
Borders & Shadows: rounded-xl, shadow-sm
States & Responsive: hover:, dark:, md: */}
{/* <divide comppnwnrts/> */}
{/* npm install -D prettier prettier-plugin-tailwindcss */}


{/* Avoiding Dynamic Class Names */}
{/* Complete Class Names */}


{/* Component Classes - @apply */}
{/* @import "tailwindcss";
.btn-primary {
  @apply bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg;
} */}


{/* Component Variants */}
<Button variant="primary">Save</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="danger">Delete</Button>

{/* Composition */}
<ProductCard>
  <ProductImage />
  <ProductDetails />
  <Button>Add to Cart</Button>
</ProductCard>
</>
    )
}