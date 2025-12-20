import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductFeature from "../components/ProductFeature";
import Footer from "../components/Footer";

function Home()
{
     return (
    <>
      <Navbar />
      <div className="pt-20">
        {/* Page content will go here */}
      </div>
      <Hero />
      <Categories />
      <ProductFeature />
      <Footer />
    </>
  );
}

export default Home