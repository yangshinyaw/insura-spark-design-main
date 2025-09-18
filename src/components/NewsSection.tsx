import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User, Eye } from "lucide-react";

const NewsSection = () => {
  const newsItems = [
    {
      id: 1,
      category: "Product Update",
      title: "New Digital Claims Processing System Launch",
      excerpt: "We're excited to announce the launch of our streamlined digital claims processing system that reduces processing time by 60%.",
      author: "Sarah Johnson",
      date: "Dec 15",
      readTime: "3 min read",
      views: 245,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400",
      featured: true
    },
    {
      id: 2,
      category: "Training",
      title: "Advanced Risk Assessment Workshop Series",
      excerpt: "Join our comprehensive workshop series focusing on modern risk assessment techniques and market analysis.",
      author: "Michael Chen",
      date: "Dec 12",
      readTime: "5 min read", 
      views: 189,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 3,
      category: "Company News",
      title: "Q4 Performance Recognition Awards",
      excerpt: "Celebrating outstanding achievements and recognizing team members who have gone above and beyond this quarter.",
      author: "Emily Rodriguez",
      date: "Dec 10",
      readTime: "2 min read",
      views: 156,
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div className="fade-in">
            <h2 className="text-3xl font-bold mb-4 text-foreground">What's New?</h2>
            <p className="text-muted-foreground">Stay updated with the latest news, updates, and insights.</p>
          </div>
          <Button variant="outline" className="hidden md:flex items-center gap-2">
            View All News
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <Card 
              key={item.id}
              className={`card-shadow hover:card-shadow-hover scale-hover transition-all duration-300 overflow-hidden group ${
                item.featured ? 'lg:col-span-2 lg:row-span-1' : ''
              }`}
            >
              <div className={`relative overflow-hidden ${item.featured ? 'h-64' : 'h-48'}`}>
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    {item.category}
                  </Badge>
                </div>
                {item.featured && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      Featured
                    </Badge>
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className={`font-bold mb-3 text-foreground hover:text-primary transition-colors ${
                  item.featured ? 'text-xl' : 'text-lg'
                }`}>
                  {item.title}
                </h3>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {item.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{item.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{item.views}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {item.readTime}
                    </Badge>
                  </div>
                </div>

                <Button 
                  variant="ghost" 
                  className="w-full mt-4 justify-between group-hover:bg-accent transition-colors"
                >
                  Read More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Button variant="outline" className="w-full">
            View All News
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;