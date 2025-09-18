import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Shield, Users, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-insurance.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Professional team collaboration" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient opacity-85"></div>
      </div>
      
      {/* Content */}
      <div className="relative container mx-auto px-6 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white fade-in">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Welcome to InsuraCore
              <span className="block text-secondary">Corporate Portal</span>
            </h1>
            <p className="text-xl mb-8 text-white/90 leading-relaxed">
              Your comprehensive hub for insurance resources, collaboration tools, 
              and staying connected to our team. Everything you need to excel in 
              your insurance career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 group">
                Get Started
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="ghost" className="border border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                Explore Resources
              </Button>
            </div>
          </div>
          
          <div className="hidden lg:block slide-up">
            <div className="grid grid-cols-1 gap-6">
              <Card className="bg-white/10 backdrop-blur-md p-6 border border-white/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="font-semibold mb-1">Secure Access</h3>
                    <p className="text-white/90 text-sm">Protected portal with encrypted data</p>
                  </div>
                </div>
              </Card>
              
              <Card className="bg-white/10 backdrop-blur-md p-6 border border-white/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="font-semibold mb-1">Team Collaboration</h3>
                    <p className="text-white/90 text-sm">Connect with colleagues and resources</p>
                  </div>
                </div>
              </Card>
              
              <Card className="bg-white/10 backdrop-blur-md p-6 border border-white/20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="font-semibold mb-1">Performance Tools</h3>
                    <p className="text-white/90 text-sm">Track progress and achievements</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom curve */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" className="w-full h-20 text-background">
          <path d="M0,120 C300,0 900,0 1200,120 L1200,120 L0,120 Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;