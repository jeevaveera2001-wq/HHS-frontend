import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import PackagesSection from "../../components/PackagesSection/PackagesSection";
import PopularPlaces from "../../components/PopularPlaces/PopularPlaces";
import FeaturedProperties from "../../components/FeaturedProperties/FeaturedProperties";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import Testimonials from "../../components/Testimonials/Testimonials";
import AppDownload from "../../components/AppDownload/AppDownload";
import Newsletter from "../../components/Newsletter/Newsletter";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <PackagesSection />
      <PopularPlaces />
      <FeaturedProperties />
      <Testimonials />
      <WhyChooseUs />
      <AppDownload />
      <Newsletter />
    </>
  );
}

export default Home;
