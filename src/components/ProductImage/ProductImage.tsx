import Image from "next/image";

export default function Product() {
  return (
    <>
    <Image
      src="/land.jpg"
      alt="land"
      width={500}
      height={300}
      sizes="(max-width: 768px) 100vw, 50vw"
    />

        <Image
      src="https://example.com/product.jpg"
      alt="Product"
      width={500}
      height={300}
      priority
    />
    </>
  );
}