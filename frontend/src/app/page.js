import HomePageClient from "@/components/HomePageClient";
import { PRODUCTS } from "@/data/products";

export const metadata = {
  title: "NutsHub — Royal Dry Fruits & Botanical Atelier | Panathur & Koramangala, Bangalore",
  description: "Experience Bangalore's leading boutique for dry fruits, nuts, berries & dates. Direct Kashmiri Mamra imports, W180 King Cashews, Persian Pistachios, 30-min delivery.",
};

export default function HomePage() {
  return <HomePageClient products={PRODUCTS} />;
}
