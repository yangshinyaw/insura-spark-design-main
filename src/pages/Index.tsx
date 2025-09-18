import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import NewsSection from "@/components/NewsSection";
import TeamSection from "@/components/TeamSection";
import QuickAccessSidebar from "@/components/QuickAccessSidebar";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="flex">
        {/* Main Content */}
        <div className="flex-1">
          <HeroSection />
          <MissionSection />
          <NewsSection />
          <TeamSection />
          <Footer />
        </div>
        
        {/* Sidebar */}
        <QuickAccessSidebar />
      </div>
    </div>
  );
};

export default Index;
