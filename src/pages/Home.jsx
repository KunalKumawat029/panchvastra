import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import HeroSlider from "../components/HeroSlider";
import CategorySection from "../components/CategorySection";
import ProductTabs from "../components/ProductTabs";
import NewArrivalSection from "../components/NewArrivalSection";
function Home() {
  return (
    <>
        <HeroSlider />
        <CategorySection />
        <ProductTabs />
        <NewArrivalSection />
    </>
    
  );
}

export default Home;
