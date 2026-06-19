import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Order from "@/components/Order";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import { getProducts } from "@/lib/products";

// Re-fetch products at most once a minute so Supabase edits show up without a
// rebuild, while keeping the page fast and cacheable.
export const revalidate = 60;

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Products products={products} />
        <Gallery />
        <Order />
      </main>
      <Footer />
    </>
  );
}
