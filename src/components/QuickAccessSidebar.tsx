import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Calculator, 
  Users, 
  BookOpen, 
  Settings, 
  HelpCircle,
  TrendingUp,
  Shield,
  Clock,
  Phone,
  Mail,
  Download
} from "lucide-react";

const QuickAccessSidebar = () => {
  const agencyTools = [
    { icon: FileText, label: "Claims Hub", badge: "New" },
    { icon: Calculator, label: "Rate Calculator" },
    { icon: Users, label: "Client Portal" },
    { icon: TrendingUp, label: "Analytics" },
    { icon: Shield, label: "Risk Assessment" },
    { icon: BookOpen, label: "Policy Library" },
    { icon: Download, label: "Forms Center" },
  ];

  const carrierTools = [
    { icon: FileText, label: "Underwriting", badge: "Hot" },
    { icon: Clock, label: "Processing Queue" },
    { icon: Phone, label: "Carrier Direct" },
    { icon: Mail, label: "Communications" },
    { icon: Settings, label: "Admin Tools" },
    { icon: HelpCircle, label: "Support Center" },
  ];

  return (
    <div className="w-80 bg-muted/30 border-l border-border min-h-screen p-6">
      <div className="space-y-8">
        {/* Agency Self Service Portal */}
        <Card className="card-shadow">
          <div className="p-4 bg-primary text-primary-foreground rounded-t-lg">
            <h2 className="font-semibold text-lg">Agency Self Service Portal</h2>
          </div>
          <div className="p-4 space-y-2">
            {agencyTools.map((tool, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start gap-3 h-12 text-left hover:bg-accent"
              >
                <tool.icon className="w-4 h-4 text-primary" />
                <span className="flex-1">{tool.label}</span>
                {tool.badge && (
                  <Badge variant="secondary" className="ml-auto text-xs">
                    {tool.badge}
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </Card>

        {/* Carrier Tools */}
        <Card className="card-shadow">
          <div className="p-4 bg-secondary text-secondary-foreground rounded-t-lg">
            <h2 className="font-semibold text-lg">Carrier Tools</h2>
          </div>
          <div className="p-4 space-y-2">
            {carrierTools.map((tool, index) => (
              <Button
                key={index}
                variant="ghost"
                className="w-full justify-start gap-3 h-12 text-left hover:bg-accent"
              >
                <tool.icon className="w-4 h-4 text-secondary" />
                <span className="flex-1">{tool.label}</span>
                {tool.badge && (
                  <Badge variant="outline" className="ml-auto text-xs border-secondary text-secondary">
                    {tool.badge}
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="card-shadow p-6">
          <h3 className="font-semibold mb-4 text-foreground">Today's Overview</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Active Claims</span>
              <Badge variant="outline">24</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Pending Reviews</span>
              <Badge variant="secondary">7</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">New Messages</span>
              <Badge className="bg-primary">3</Badge>
            </div>
          </div>
        </Card>

        {/* Support Contact */}
        <Card className="card-shadow p-6 bg-accent/50">
          <h3 className="font-semibold mb-3 text-foreground">Need Help?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Our support team is here to assist you with any questions.
          </p>
          <Button className="w-full bg-primary hover:bg-primary-hover">
            Contact Support
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default QuickAccessSidebar;