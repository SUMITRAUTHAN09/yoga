import Footer from "@/components/footer";
import Grid from "@/components/grid";
import GridCarousel from "@/components/GridCarousel";
import Header from "@/components/header";
import Hero from "@/components/hero";
import PhotoDataGrid from "@/components/yogaImages1";

export default function Home() {
  return (
    <main className="flex w-full flex-col bg-gray-300 dark:bg-black">
      <Header />
      <Hero />
      <Grid />
      <PhotoDataGrid />
      <GridCarousel />
      <Footer />
    </main>
  );
}