import { Card } from "@/components/ui/card";
import { Target, Shield, Users, TrendingUp, Heart, Lightbulb } from "lucide-react";

const MissionSection = () => {
  const coreValues = [
    {
      icon: Shield,
      title: "Trust",
      subtitle: "Faith First",
      description: "Building lasting relationships through integrity and transparency in every interaction.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=400"
    },
    {
      icon: Users,
      title: "Accountability",
      subtitle: "Accountability & Honesty", 
      description: "Taking ownership of our commitments and delivering on our promises with complete honesty.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400"
    },
    {
      icon: Heart,
      title: "Care",
      subtitle: "Meaningful Relationships",
      description: "Fostering genuine connections and caring deeply about our clients' success and wellbeing.",
      image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=400"
    },
    {
      icon: TrendingUp,
      title: "Excellence",
      subtitle: "Integrity & Compassion",
      description: "Striving for excellence while maintaining the highest standards of integrity and compassion.",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=400"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      subtitle: "Lifelong Learning & Education",
      description: "Embracing continuous learning and innovative solutions to better serve our community.",
      image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&q=80&w=400"
    },
    {
      icon: Target,
      title: "Purpose",
      subtitle: "You are our Focus & Priority First",
      description: "Putting our clients and team members first in everything we do, ensuring their success is our success.",
      image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Mission Statement */}
        <div className="text-center mb-16 fade-in">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <Target className="w-6 h-6 text-primary-foreground" />
            </div>
            <h2 className="text-3xl font-bold text-primary">Mission Statement</h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Protect families and businesses with excellence and faith. We are committed to 
            providing comprehensive insurance solutions that safeguard what matters most.
          </p>
        </div>

        {/* Core Values */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-center mb-12 text-gradient">
            Core Values - F.A.M.I.L.Y.
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues.map((value, index) => (
              <Card 
                key={index} 
                className="card-shadow hover:card-shadow-hover scale-hover transition-all duration-300 overflow-hidden group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={value.image} 
                    alt={value.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <value.icon className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <value.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-foreground">{value.title}</h4>
                      <p className="text-sm text-primary font-medium">{value.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;