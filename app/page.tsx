import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import FeaturedRoutes from "@/components/featured-routes"
import Testimonials from "@/components/testimonials"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturedRoutes />
      <Testimonials />
      <Footer />
    </div>
  )
}
