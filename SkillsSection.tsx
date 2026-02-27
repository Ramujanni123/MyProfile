import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ArrowDown, Github, Linkedin, Mail, Play, Download, Code, Palette, Globe, Star, Award, Calendar } from 'lucide-react';

const HeroSection = () => {
  const [isIntroModalOpen, setIsIntroModalOpen] = useState(false);
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const achievements = [
    { icon: <Code className="w-5 h-5" />, label: "Full Stack Developer", value: "Professional" },
    { icon: <Award className="w-5 h-5" />, label: "Years Experience", value: "0" },
    { icon: <Star className="w-5 h-5" />, label: "Projects Completed", value: "4+" },
    { icon: <Star className="w-5 h-5" />, label: "Current Work in", value: "Null" },
  ];

  const techStack = ["Html", "Css" , "JavaScript" , React.js","Tailwind CSS"];

  return (
    <section className="min-h-screen flex items-center justify-center hero-gradient relative">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image Placeholder */}
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-muted flex items-center justify-center text-4xl font-bold text-muted-foreground border-4 border-primary/20">
            JR
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Hey, <span className="gradient-text">there</span>
          </h1>
          
          <div className="text-2xl md:text-3xl font-semibold mb-4">
            I AM <span className="gradient-text">JANNI RAMU</span>
          </div>
          
          <div className="text-xl md:text-2xl text-muted-foreground mb-6">
            Full Stack Developer
          </div>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Building modern web experiences with React and creativity. 
            Passionate about creating clean, user-friendly interfaces.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3"
            >
              View My Work
            </Button>
            
            {/* Interactive Modal Trigger */}
            <Dialog open={isIntroModalOpen} onOpenChange={setIsIntroModalOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-3 group"
                >
                  <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                  Interactive Intro
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl w-full h-[80vh] overflow-hidden">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold gradient-text">
                    Welcome to My Digital World
                  </DialogTitle>
                </DialogHeader>
                
                <div className="grid md:grid-cols-2 gap-8 h-full overflow-y-auto">
                  {/* Left Column - Personal Info */}
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-white">
                        JR
                      </div>
                      <h3 className="text-xl font-semibold">Janni Ramu</h3>
                      <p className="text-muted-foreground">Full Stack Developer @ Infofs</p>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Award className="w-4 h-4 text-primary" />
                        Key Achievements
                      </h4>
                      <div className="grid grid-cols-2 gap-3">
                        {achievements.map((achievement, index) => (
                          <div key={index} className="p-3 rounded-lg bg-muted/50 text-center">
                            <div className="flex justify-center mb-2 text-primary">
                              {achievement.icon}
                            </div>
                            <div className="text-sm font-medium">{achievement.value}</div>
                            <div className="text-xs text-muted-foreground">{achievement.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <h4 className="font-semibold flex items-center gap-2">
                        <Code className="w-4 h-4 text-primary" />
                        Tech Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {techStack.map((tech, index) => (
                          <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Column - Interactive Elements */}
                  <div className="space-y-6">
                    <div className="p-6 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
                      <h4 className="font-semibold mb-4 flex items-center gap-2">
                        <Palette className="w-4 h-4 text-secondary" />
                        What I Bring
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <span className="text-sm">Modern React.js Development</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-secondary"></div>
                          <span className="text-sm">Clean, Maintainable Code</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-accent-foreground"></div>
                          <span className="text-sm">User-Centered Design</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <span className="text-sm">Performance Optimization</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <Button 
                        variant="outline" 
                        className="h-20 flex-col gap-2"
                        onClick={() => {
                          setIsIntroModalOpen(false);
                          scrollToSection('projects');
                        }}
                      >
                        <Globe className="w-6 h-6" />
                        <span className="text-xs">View Projects</span>
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-20 flex-col gap-2"
                        onClick={() => {
                          setIsIntroModalOpen(false);
                          scrollToSection('contact');
                        }}
                      >
                        <Mail className="w-6 h-6" />
                        <span className="text-xs">Get In Touch</span>
                      </Button>
                    </div>
                    
                    <div className="p-4 rounded-lg bg-card border">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-medium">Download Resume</span>
                        <Download className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <Button size="sm" className="w-full">
                        Download PDF
                      </Button>
                    </div>
                    
                    <div className="text-center pt-4">
                      <p className="text-sm text-muted-foreground mb-4">
                        "Passionate about creating digital experiences that make a difference"
                      </p>
                      <div className="flex justify-center gap-3">
                        <Button size="sm" variant="ghost" className="p-2">
                          <Github className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="p-2">
                          <Linkedin className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="p-2">
                          <Mail className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3"
            >
              Get In Touch
            </Button>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-2xl mx-auto">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
                <div className="text-primary mb-2 flex justify-center">
                  {achievement.icon}
                </div>
                <div className="font-bold text-lg">{achievement.value}</div>
                <div className="text-xs text-muted-foreground">{achievement.label}</div>
              </div>
            ))}
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12">
          <a
              href="https://www.linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card hover:bg-accent transition-colors shadow-md"
              aria-label="LinkedIn"
          >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/Ramujanni123"
              className="p-3 rounded-full bg-card hover:bg-accent transition-colors shadow-md"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.gmail.com"
              className="p-3 rounded-full bg-card hover:bg-accent transition-colors shadow-md"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
          
          {/* Scroll indicator */}
          <button
            onClick={() => scrollToSection('about')}
            className="animate-bounce text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Scroll to about section"
          >
            <ArrowDown className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
