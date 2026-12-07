import BrandIdentity from "@/components/section/inicio/BrandIdentity";
import HeroSection from "@/components/section/inicio/herosection2";
import ProductSection from "@/components/section/inicio/productosSection2";
import FormulasSection from "@/components/section/inicio/botanicaProcesoExtraccionSection";
export default function Home() {
  return (
    <div className="min-h-screen">
        <HeroSection/>
        <BrandIdentity/>
        <ProductSection/>
        <FormulasSection/>
    </div>
  );
}
