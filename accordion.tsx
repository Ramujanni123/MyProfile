import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Monitor, Smartphone, Code, Palette, Star, TrendingUp, Clock, DollarSign, CheckCircle } from 'lucide-react';

const ServicesSection = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    {
      id: "web-dev",
      icon: <Monitor className="w-8 h-8" />,
      title: "Web Development",
      description: "Full-stack web applications using modern technologies like React.js, Node.js, and MongoDB. From concept to deployment.",
      features: ["Responsive Design", "Performance Optimization", "SEO Friendly", "Cross-browser Compatibility"],
      price: "Starting at $2,000",
      timeline: "2-6 weeks",
      deliverables: [
        "Fully functional web application",
        "Responsive design for all devices",
        "Clean, documented code",
        "Performance optimization",
        "SEO implementation",
        "Testing and deployment"
      ],
      technologies: ["React.js", "Node.js", "MongoDB", "TypeScript", "Tailwind CSS"],
      process: [
        "Requirements gathering and planning",
        "UI/UX design and prototyping",
        "Frontend development",
        "Backend development and API integration",
        "Testing and optimization",
        "Deployment and launch"
      ]
    },
    {
      id: "ui-ux",
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Creating beautiful, intuitive user interfaces that provide excellent user experiences and drive engagement.",
      features: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
      price: "Starting at $800",
      timeline: "1-3 weeks",
      deliverables: [
        "User research and personas",
        "Wireframes and user flows",
        "High-fidelity mockups",
        "Interactive prototypes",
        "Design system and style guide",
        "Developer handoff documentation"
      ],
      technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Principle"],
      process: [
        "User research and discovery",
        "Information architecture",
        "Wireframing and user flows",
        "Visual design exploration",
        "Prototyping and testing",
        "Final design delivery"
      ]
    },
    {
      id: "mobile-responsive",
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Responsive",
      description: "Ensuring your website looks and works perfectly on all devices, from desktop to mobile phones.",
      features: ["Mobile-First Design", "Touch Optimization", "Fast Loading", "App-like Experience"],
      price: "Starting at $500",
      timeline: "1-2 weeks",
      deliverables: [
        "Mobile-optimized layouts",
        "Touch-friendly interactions",
        "Performance optimization",
        "Cross-device testing",
        "Progressive Web App features",
        "Mobile accessibility compliance"
      ],
      technologies: ["CSS Grid", "Flexbox", "Media Queries", "PWA", "Responsive Images"],
      process: [
        "Current site audit",
        "Mobile strategy planning",
        "Responsive implementation",
        "Performance optimization",
        "Cross-device testing",
        "Launch and monitoring"
      ]
    },
    {
      id: "custom-solutions",
      icon: <Code className="w-8 h-8" />,
      title: "Custom Solutions",
      description: "Tailored web solutions to meet your specific business needs and requirements with clean, maintainable code.",
      features: ["Custom Features", "API Integration", "Database Design", "Scalable Architecture"],
      price: "Custom quote",
      timeline: "3-12 weeks",
      deliverables: [
        "Custom feature development",
        "Third-party integrations",
        "Database architecture",
        "API development",
        "Documentation and training",
        "Ongoing support plan"
      ],
      technologies: ["React.js", "Node.js", "Python", "PostgreSQL", "AWS", "Docker"],
      process: [
        "Requirements analysis",
        "Technical architecture design",
        "Development sprints",
        "Integration and testing",
        "Deployment and scaling",
        "Maintenance and support"
      ]
    }
  ];

  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What I <span className="gradient-text">Do</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I offer comprehensive web development services to help bring your ideas to life 
            with modern, efficient, and beautiful solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <Dialog key={service.id} open={selectedService === service.id} onOpenChange={(open) => setSelectedService(open ? service.id : null)}>
              <DialogTrigger asChild>
                <Card className="card-gradient p-8 group hover:scale-105 transition-transform duration-300 cursor-pointer">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-primary to-secondary text-white group-hover:shadow-lg transition-shadow">
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          {service.price}
                        </Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {service.timeline}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                            <CheckCircle className="w-3 h-3 text-green-600 mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button variant="ghost" size="sm" className="mt-4 text-primary hover:text-primary/80">
                        Learn More →
                      </Button>
                    </div>
                  </div>
                </Card>
              </DialogTrigger>
              
              <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-bold gradient-text flex items-center gap-3">
                    {service.icon}
                    {service.title}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="grid md:grid-cols-3 gap-8 pt-4">
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                        {service.description}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                        <Star className="w-5 h-5 text-primary" />
                        What You Get
                      </h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {service.deliverables.map((deliverable, index) => (
                          <div key={index} className="flex items-start gap-2 p-3 rounded-lg bg-muted/50">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{deliverable}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-secondary" />
                        My Process
                      </h4>
                      <div className="space-y-3">
                        {service.process.map((step, index) => (
                          <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-gradient-to-r from-primary/5 to-secondary/5 border border-border/50">
                            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                              {index + 1}
                            </div>
                            <span className="text-sm">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
                      <h4 className="font-semibold mb-4">Investment</h4>
                      <div className="text-2xl font-bold gradient-text mb-2">{service.price}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Clock className="w-4 h-4" />
                        {service.timeline}
                      </div>
                      <Button className="w-full">
                        Get Started
                      </Button>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-3">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech, index) => (
                          <Badge key={index} variant="secondary" className="bg-primary/10 text-primary text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="p-4 rounded-lg bg-card border">
                      <h4 className="font-semibold mb-3">Why Choose This Service?</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span>Professional quality</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span>Modern best practices</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span>Ongoing support</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-border/50">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Let's discuss your ideas and create something amazing together. 
              I offer free consultations to understand your needs.
            </p>
            <Button size="lg" className="px-8">
              Schedule a Free Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;