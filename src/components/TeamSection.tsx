import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Award } from "lucide-react";

const TeamSection = () => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Senior Insurance Advisor",
      department: "Commercial Lines",
      location: "New York, NY",
      specialties: ["Commercial Auto", "Property", "Liability"],
      experience: "8+ years",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b95107e5?auto=format&fit=crop&q=80&w=200",
      isOnline: true
    },
    {
      name: "Michael Chen",
      role: "Risk Assessment Specialist", 
      department: "Underwriting",
      location: "San Francisco, CA",
      specialties: ["Risk Analysis", "Data Analytics", "Market Research"],
      experience: "6+ years",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      isOnline: true
    },
    {
      name: "Emily Rodriguez",
      role: "Claims Processing Manager",
      department: "Claims",
      location: "Austin, TX", 
      specialties: ["Claims Management", "Customer Service", "Process Optimization"],
      experience: "10+ years",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
      isOnline: false
    },
    {
      name: "David Wilson",
      role: "Business Development Lead",
      department: "Sales",
      location: "Chicago, IL",
      specialties: ["Client Relations", "Market Expansion", "Strategic Planning"],
      experience: "12+ years", 
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
      isOnline: true
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Our Team Members</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Meet the dedicated professionals who make our insurance portal a success
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card 
              key={index}
              className="card-shadow hover:card-shadow-hover scale-hover transition-all duration-300 overflow-hidden group"
            >
              <div className="relative p-6 pb-4">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <img 
                    src={member.avatar}
                    alt={member.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-background shadow-lg"
                  />
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-background ${
                    member.isOnline ? 'bg-green-500' : 'bg-gray-400'
                  }`}></div>
                </div>

                <div className="text-center mb-4">
                  <h3 className="font-bold text-lg text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-1">{member.role}</p>
                  <Badge variant="outline" className="text-xs">
                    {member.department}
                  </Badge>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{member.location}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Award className="w-4 h-4 text-primary" />
                    <span>{member.experience}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs text-muted-foreground mb-2">Specialties:</p>
                  <div className="flex flex-wrap gap-1">
                    {member.specialties.slice(0, 2).map((specialty, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                    {member.specialties.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{member.specialties.length - 2}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 mt-6">
                  <Button size="sm" variant="outline" className="flex-1">
                    <Mail className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <Phone className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" className="px-8">
            View All Team Members
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;