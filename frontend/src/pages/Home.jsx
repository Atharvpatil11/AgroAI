import Hero from '../components/home/Hero';
import SearchBar from '../components/home/SearchBar';
import CategoryCards from '../components/home/CategoryCards';
import FeaturedProducts from '../components/home/FeaturedProducts';
import TopFarmers from '../components/home/TopFarmers';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <SearchBar />
      <CategoryCards />
      <FeaturedProducts />
      <TopFarmers />
    </div>
  );
}
