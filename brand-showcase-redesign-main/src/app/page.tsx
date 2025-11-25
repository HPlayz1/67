import Header from "@/components/sections/header";
import SocialSidebar from "@/components/sections/social-sidebar";
import HeroTitle from "@/components/sections/hero-title";
import BenefitsList from "@/components/sections/benefits-list";
import ProductCatalogHeader from "@/components/sections/product-catalog-header";
import ProductGrid from "@/components/sections/product-grid";
import QuoteForm from "@/components/sections/quote-form";
import FooterNavigation from "@/components/sections/footer-navigation";
import FooterCopyright from "@/components/sections/footer-copyright";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <SocialSidebar />
      <main>
        <HeroTitle />
        <BenefitsList />
        <ProductCatalogHeader />
        <ProductGrid />
        <QuoteForm />
      </main>
      <FooterNavigation />
      <FooterCopyright />
    </div>
  );
}