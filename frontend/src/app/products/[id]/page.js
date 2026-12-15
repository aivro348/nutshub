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
      title: "Product Not Found",
      description: "The requested dry fruit product was not found in our catalog."
    };
  }
  const imgPath = product.image?.startsWith("/") ? product.image : `/${product.image || "images/almonds.png"}`;
  return {
    title: `${product.name} (${product.unit || "250g"}) — Price, Nutrition & Benefits`,
    description: `${product.desc || ""} Buy authentic ${product.name} at ${product.price} (${product.unit || "250g"}) from NutsHub Bangalore with 30-min express delivery.`,
    keywords: [product.name, ...(product.tags || []), "NutsHub", "dry fruits Bangalore", "buy online"],
    alternates: {
      canonical: `/products/${product.id}`,
    },
    openGraph: {
      title: `${product.name} — NutsHub Bangalore`,
      description: product.fullDesc || product.desc,
      url: `https://www.nutshub.online/products/${product.id}`,
      images: [{ url: imgPath, alt: product.name }],
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  const numericPrice = product?.price
    ? parseFloat(String(product.price).replace(/[^0-9.]/g, "")) || 0
    : 0;
  const imgUrl = product?.image
    ? `https://www.nutshub.online/${product.image.replace(/^\//, "")}`
    : "https://www.nutshub.online/images/almonds.png";

  const jsonLd = product
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Product",
            "name": product.name,
            "image": imgUrl,
            "description": product.fullDesc || product.desc,
            "sku": product.code || product.id,
            "brand": { "@type": "Brand", "name": "NutsHub" },
            "offers": {
              "@type": "Offer",
              "url": `https://www.nutshub.online/products/${product.id}`,
              "priceCurrency": "INR",
              "price": numericPrice,
              "availability": "https://schema.org/InStock",
              "seller": { "@type": "Organization", "name": "NutsHub" }
            }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.nutshub.online/" },
              { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.nutshub.online/products" },
              { "@type": "ListItem", "position": 3, "name": product.name, "item": `https://www.nutshub.online/products/${product.id}` }
            ]
          }
        ]
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProductDetailClient id={id} initialProduct={product} />
    </>
  );
}
