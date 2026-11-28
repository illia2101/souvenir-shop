import Hero from "../../src/components/home/Hero/Hero";
import Categories from "../../src/components/home/Categories/Categories";
import FeaturedProducts from "../../src/components/home/FeaturedProducts/FeaturedProducts";
import AboutPreview from "../../src/components/home/AboutPreview/AboutPreview";
import Newsletter from "../../src/components/home/Newsletter/Newsletter";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <AboutPreview />
      <Newsletter />
    </>
  );
}

export default Home;
