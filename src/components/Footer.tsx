import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  HelpCircle, 
  Shield, 
  Calendar,
  Award,
  Building,
  Phone,
  Mail,
  MapPin
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { icon: FileText, label: "Policy Documents", href: "#" },
    { icon: HelpCircle, label: "FAQ Center", href: "#" },
    { icon: Shield, label: "Security Info", href: "#" },
    { icon: Calendar, label: "Training Calendar", href: "#" }
  ];

  const officeInfo = [
    { icon: Phone, label: "(555) 123-4567", href: "tel:5551234567" },
    { icon: Mail, label: "support@insuracore.com", href: "mailto:support@insuracore.com" },
    { icon: MapPin, label: "123 Business Plaza, Suite 400", href: "#" }
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Quick Access Bar */}
      <div className="bg-secondary">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge className="bg-white text-secondary px-3 py-1">
                Document & Form Repository
              </Badge>
              <p className="text-secondary-foreground font-medium">
                One central location organized by department
              </p>
            </div>
            <Button variant="ghost" className="border border-white/30 text-white hover:bg-white/10 hover:border-white/50">
              Access Repository
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground flex items-center justify-center">
                <Building className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-xl">InsuraCore</h3>
                <p className="text-primary-foreground/80">Corporate Insurance Portal</p>
              </div>
            </div>
            
            <p className="text-primary-foreground/90 mb-6 leading-relaxed">
              Your comprehensive insurance portal providing secure access to policies, 
              claims, resources, and team collaboration tools. Protecting what matters most 
              through innovation and excellence.
            </p>

            <div className="space-y-3">
              {officeInfo.map((info, index) => (
                <a 
                  key={index}
                  href={info.href}
                  className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                >
                  <info.icon className="w-4 h-4" />
                  <span>{info.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Access</h4>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.href}
                  className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                >
                  <link.icon className="w-4 h-4" />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Support Center</h4>
            <div className="space-y-4">
              <div className="bg-primary-foreground/10 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4" />
                  <span className="font-medium">24/7 Support</span>
                </div>
                <p className="text-sm text-primary-foreground/80">
                  Get help whenever you need it
                </p>
              </div>
              
              <Button className="w-full bg-secondary hover:bg-secondary-hover text-secondary-foreground">
                Contact Support
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-primary-foreground/80 text-sm">
              © 2024 InsuraCore Corporate Portal. All rights reserved.
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Terms of Service
              </a>
              <Badge variant="outline" className="border-primary-foreground/30 text-primary-foreground">
                v2.1.0
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;