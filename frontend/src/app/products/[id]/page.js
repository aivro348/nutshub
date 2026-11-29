import { PRODUCTS } from "@/data/products";
import ProductDetailClient from "@/components/ProductDetailClient";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({
    id: p.id
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) {
    return {
      title: "Product Not Found — NutsHub",
      description: "The requested dry fruit product was not found in our catalog."
    };
  }
  return {
    title: `${product.name} — Premium Health Benefits & Pricing | NutsHub`,
    description: `Learn about the protein, calcium, and medical benefits of ${product.name}. Buy premium dry fruits in Bangalore.`,
    keywords: `${product.name}, benefits, price, Bangalore, dry fruits`
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  return <ProductDetailClient id={id} initialProduct={product} />;
}
