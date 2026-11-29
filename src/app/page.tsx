import Link from "next/link";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "My Store",
  description: "The best online store",
  // only in server component not client componenet

   openGraph: {
    title: "My Store",
    description: "Explore our products",
    images: ["/og-image.jpg"],
   }
};


export default function Home() {
  console.log('this is log')

  return (
    <>
    <main className="p-8">
      <h1 className="text-3xl font-bold">مدونتي</h1>
    </main>

    <nav>
       <Link href="/products">Products</Link>
       <Link href="/products/categories">categorie</Link>

       <Link href="/products/posts">posts</Link>
      </nav>
    </>
  )
}