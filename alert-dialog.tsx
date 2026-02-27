import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Code, Palette, Globe, Zap, Star, TrendingUp, Award, BookOpen } from 'lucide-react';

const SkillsSection = () => {
  const [selectedSkillModal, setSelectedSkillModal] = useState<string | null>(null);

  const skills = [
    {
      id: "frontend",
      category: "Frontend Development",
      icon: <Code className="w-6 h-6" />,
      technologies: ["JavaScript", "React.js", "HTML5", "CSS3", "TypeScript", "Tailwind CSS"],
      color: "bg-primary/10 text-primary",
      experience: "3+ Years",
      description: "Creating responsive, interactive user interfaces with modern JavaScript frameworks and cutting-edge CSS techniques.",
      detailedSkills: [
        { name: "React.js", level: 90, description: "Advanced hooks, context, performance optimization" },
        { name: "JavaScript", level: 85, description: "ES6+, async/await, functional programming" },
        { name: "TypeScript", level: 80, description: "Type safety, interfaces, generic types" },
        { name: "Tailwind CSS", level: 88, description: "Utility-first styling, responsive design" },
        { name: "HTML5", level: 92, description: "Semantic markup, accessibility, SEO" },
        { name: "CSS3", level: 85, description: "Flexbox, Grid, animations, preprocessors" }
      ],
      projects: ["E-commerce Platform", "Portfolio Website", "Task Management App"],
      tools: ["VS Code", "React DevTools", "Chrome DevTools", "Figma"]
    },
    {
      id: "backend",
      category: "Backend Development",
      icon: <Globe className="w-6 h-6" />,
      technologies: ["Node.js", "Express.js", "REST APIs", "Database Design", "MongoDB", "SQL"],
      color: "bg-secondary/10 text-secondary",
      experience: "2+ Years",
      description: "Building robust server-side applications, APIs, and database architectures that scale.",
      detailedSkills: [
        { name: "Node.js", level: 82, description: "Server-side JavaScript, npm ecosystem" },
        { name: "Express.js", level: 85, description: "RESTful APIs, middleware, authentication" },
        { name: "MongoDB", level: 78, description: "NoSQL database design, aggregation" },
        { name: "REST APIs", level: 87, description: "API design, documentation, testing" },
        { name: "SQL", level: 75, description: "Relational databases, complex queries" },
        { name: "Authentication", level: 80, description: "JWT, OAuth, security best practices" }
      ],
      projects: ["API Gateway", "User Management System", "Real-time Chat App"],
      tools: ["Postman", "MongoDB Compass", "Docker", "AWS"]
    },
    {
      id: "design",
      category: "Design & UX",
      icon: <Palette className="w-6 h-6" />,
      technologies: ["Web Design", "Responsive Design", "UI/UX", "Figma", "User Experience", "Prototyping"],
      color: "bg-accent/30 text-accent-foreground",
      experience: "2+ Years",
      description: "Crafting intuitive user experiences through thoughtful design and user-centered approach.",
      detailedSkills: [
        { name: "UI Design", level: 83, description: "Visual hierarchy, color theory, typography" },
        { name: "UX Research", level: 75, description: "User interviews, usability testing" },
        { name: "Prototyping", level: 80, description: "Interactive prototypes, user flows" },
        { name: "Responsive Design", level: 90, description: "Mobile-first, cross-device compatibility" },
        { name: "Figma", level: 82, description: "Design systems, component libraries" },
        { name: "Accessibility", level: 78, description: "WCAG guidelines, inclusive design" }
      ],
      projects: ["Design System", "Mobile App UI", "Website Redesign"],
      tools: ["Figma", "Adobe XD", "Sketch", "InVision"]
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I specialize in modern web technologies and enjoy creating beautiful, 
            functional applications that provide great user experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill) => (
            <Dialog key={skill.id} open={selectedSkillModal === skill.id} onOpenChange={(open) => setSelectedSkillModal(open ? skill.id : null)}>
              <DialogTrigger asChild>
                <Card className="card-gradient p-6 text-center cursor-pointer group hover:scale-105 transition-transform">
                  <div className={`inline-flex p-4 rounded-full ${skill.color} mb-6 group-hover:scale-110 transition-transform`}>
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{skill.category}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{skill.experience}</p>
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {skill.technologies.slice(0, 4).map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        variant="secondary" 
                        className="bg-muted hover:bg-accent transition-colors text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {skill.technologies.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{skill.technologies.length - 4} more
                      </Badge>
                    )}
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    View Details
                  </Button>
                </Card>
              </DialogTrigger>
              
              <DialogContent className="max-w-4xl w-full max-h-[85vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold gradient-text flex items-center gap-3">
                    {skill.icon}
                    {skill.category}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6 pt-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {skill.description}
                      </p>
                      
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg flex items-center gap-2">
                          <Star className="w-5 h-5 text-primary" />
                          Skill Proficiency
                        </h4>
                        <div className="space-y-4">
                          {skill.detailedSkills.map((detailSkill, index) => (
                            <div key={index} className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="font-medium text-sm">{detailSkill.name}</span>
                                <span className="text-xs text-muted-foreground">{detailSkill.level}%</span>
                              </div>
                              <Progress value={detailSkill.level} className="h-2" />
                              <p className="text-xs text-muted-foreground">{detailSkill.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Award className="w-4 h-4 text-primary" />
                          Experience Level
                        </h4>
                        <div className="text-2xl font-bold gradient-text">{skill.experience}</div>
                        <p className="text-sm text-muted-foreground mt-1">Professional Experience</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-secondary" />
                          Recent Projects
                        </h4>
                        <div className="space-y-2">
                          {skill.projects.map((project, index) => (
                            <div key={index} className="p-2 rounded bg-muted/50 text-sm">
                              {project}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Zap className="w-4 h-4 text-accent-foreground" />
                          Tools & Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {skill.tools.map((tool, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tool}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-border/50">
                    <h4 className="font-semibold mb-3">All Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {skill.technologies.map((tech, index) => (
                        <Badge key={index} variant="secondary" className="bg-primary/10 text-primary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* Featured Skills Highlight */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-semibold mb-8">Core Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["JavaScript", "React.js", "Node.js", "MongoDB", "TypeScript", "Tailwind CSS"].map((tech, index) => (
              <div 
                key={index}
                className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow cursor-pointer hover:scale-105"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;