import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ExternalLink, Github, Calendar, Users, Zap, Code, Star, TrendingUp } from 'lucide-react';

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const projects = [
    {
      id: "portfolio",
      title: "Portfolio Website",
      description: "A personal portfolio site built with React showcasing my skills, projects, and professional background. Features modern design with smooth animations.",
      technologies: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      category: "Frontend",
      duration: "2 weeks",
      team: "Solo Project",
      status: "Completed",
      image: "/api/placeholder/400/250",
      demoLink: "#",
      codeLink: "#",
      fullDescription: "This portfolio website represents my journey as a Full Stack Developer. Built using modern React.js with TypeScript for type safety and Tailwind CSS for responsive styling. The site features interactive animations powered by Framer Motion, creating smooth transitions and engaging user experiences.",
      features: [
        "Responsive design across all devices",
        "Interactive animations and micro-interactions", 
        "SEO optimized with proper meta tags",
        "Performance optimized with lazy loading",
        "Clean, modern UI with accessibility features"
      ],
      challenges: [
        "Implementing complex animations while maintaining performance",
        "Creating a design system that scales",
        "Ensuring cross-browser compatibility"
      ],
      results: [
        "98% performance score on Lighthouse",
        "Fully responsive across all device types",
        "Professional online presence established"
      ]
    },
    {
      id: "ecommerce",
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with user authentication, product management, and payment integration. Built for scalability and performance.",
      technologies: ["React.js", "Node.js", "MongoDB", "Stripe API"],
      category: "Full Stack",
      duration: "6 weeks",
      team: "3 developers",
      status: "In Production",
      image: "/api/placeholder/400/250",
      demoLink: "#",
      codeLink: "#",
      fullDescription: "A comprehensive e-commerce platform handling everything from product catalog management to secure payment processing. The platform features a modern React frontend with a robust Node.js backend, MongoDB for data persistence, and Stripe integration for secure payments.",
      features: [
        "User authentication and authorization",
        "Product catalog with search and filtering",
        "Shopping cart and checkout process",
        "Payment processing with Stripe",
        "Admin dashboard for inventory management",
        "Order tracking and history"
      ],
      challenges: [
        "Implementing secure payment processing",
        "Designing scalable database architecture",
        "Managing complex state across the application"
      ],
      results: [
        "Successfully handles 1000+ concurrent users",
        "Processing $50k+ monthly transactions",
        "99.9% uptime with robust error handling"
      ]
    },
    {
      id: "taskmanager",
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, team collaboration features, and intuitive user interface.",
      technologies: ["React.js", "Express.js", "Socket.io", "PostgreSQL"],
      category: "Full Stack",
      duration: "4 weeks",
      team: "2 developers",
      status: "Completed",
      image: "/api/placeholder/400/250",
      demoLink: "#",
      codeLink: "#",
      fullDescription: "A real-time collaborative task management application that enables teams to organize, track, and complete projects efficiently. Built with React.js frontend and Express.js backend, featuring Socket.io for real-time communication and PostgreSQL for reliable data storage.",
      features: [
        "Real-time collaboration with Socket.io",
        "Drag-and-drop task organization",
        "Team member assignment and notifications",
        "Project timeline and milestone tracking",
        "File attachments and comments",
        "Mobile-responsive design"
      ],
      challenges: [
        "Implementing real-time synchronization",
        "Managing complex relational data",
        "Optimizing performance for large datasets"
      ],
      results: [
        "Improved team productivity by 40%",
        "Successfully deployed for 5+ teams",
        "Real-time updates with <100ms latency"
      ]
    }
  ];

  return (
    <section id="projects" className="section-padding bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Recent <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills in 
            full-stack development and modern web technologies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Dialog key={project.id} open={selectedProject === project.id} onOpenChange={(open) => setSelectedProject(open ? project.id : null)}>
              <DialogTrigger asChild>
                <Card className="card-gradient overflow-hidden group cursor-pointer hover:scale-105 transition-transform">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-muted-foreground relative">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <ExternalLink className="w-8 h-8" />
                      </div>
                      <p className="text-sm">Click to explore</p>
                    </div>
                    <Badge className="absolute top-3 right-3 bg-secondary/20 text-secondary">
                      {project.category}
                    </Badge>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <Badge variant="outline" className="text-xs">
                        {project.status}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {project.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {project.team}
                      </span>
                    </div>
                  </div>
                </Card>
              </DialogTrigger>
              
              <DialogContent className="max-w-5xl w-full max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-3xl font-bold gradient-text">
                    {project.title}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="grid md:grid-cols-3 gap-8 pt-4">
                  <div className="md:col-span-2 space-y-6">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                      <div className="text-center text-muted-foreground">
                        <div className="w-20 h-20 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Code className="w-10 h-10" />
                        </div>
                        <p>Project Screenshots & Demo</p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-lg mb-3">Project Overview</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.fullDescription}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <Star className="w-5 h-5 text-primary" />
                        Key Features
                      </h4>
                      <div className="grid md:grid-cols-2 gap-3">
                        {project.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Zap className="w-4 h-4 text-secondary" />
                          Challenges
                        </h4>
                        <div className="space-y-2">
                          {project.challenges.map((challenge, index) => (
                            <div key={index} className="p-3 rounded-lg bg-muted/50 text-sm">
                              {challenge}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          Results
                        </h4>
                        <div className="space-y-2">
                          {project.results.map((result, index) => (
                            <div key={index} className="p-3 rounded-lg bg-green-50 text-sm text-green-800 border border-green-200">
                              {result}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
                      <h4 className="font-semibold mb-4">Project Details</h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Category:</span>
                          <Badge variant="secondary">{project.category}</Badge>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Duration:</span>
                          <span className="font-medium">{project.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Team Size:</span>
                          <span className="font-medium">{project.team}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status:</span>
                          <Badge variant="outline" className="text-xs">
                            {project.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <Badge key={index} variant="secondary" className="bg-primary/10 text-primary text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <Button className="w-full" variant="default">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Live Demo
                      </Button>
                      <Button className="w-full" variant="outline">
                        <Github className="w-4 h-4 mr-2" />
                        View Source Code
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="px-8 hover:scale-105 transition-transform"
          >
            <Github className="w-4 h-4 mr-2" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;