import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Code, Heart, MapPin, Calendar, Trophy, BookOpen, Target, Coffee } from 'lucide-react';

const AboutSection = () => {
  const [selectedModal, setSelectedModal] = useState<string | null>(null);

  const personalInfo = {
    hobbies: ["Coding", "Learning New Tech", "Problem Solving", "UI/UX Design", "Open Source"],
    values: ["Clean Code", "User Experience", "Continuous Learning", "Team Collaboration", "Innovation"],
    goals: ["Master Advanced React Patterns", "Contribute to Open Source", "Mentor Junior Developers", "Build Scalable Applications"]
  };

  const detailedInfo = [
    {
      id: "journey",
      title: "My Journey",
      icon: <Target className="w-6 h-6" />,
      content: {
        title: "From Student to Professional Developer",
        description: "My journey into web development started during my diploma at MVR College. What began as curiosity about how websites work evolved into a passion for creating digital experiences.",
        timeline: [
          { year: "2019", event: "Started learning HTML & CSS" },
          { year: "2020", event: "Discovered JavaScript and fell in love" },
          { year: "2021", event: "Mastered React.js and modern frameworks" },
          { year: "2022", event: "Joined Infofs as Full Stack Developer" },
          { year: "2024", event: "Leading complex projects and mentoring" }
        ]
      }
    },
    {
      id: "philosophy",
      title: "Development Philosophy",
      icon: <BookOpen className="w-6 h-6" />,
      content: {
        title: "Code with Purpose, Design with Empathy",
        description: "I believe great software is not just about clean code, but about understanding user needs and creating solutions that truly make a difference.",
        principles: [
          { title: "User-Centric Design", desc: "Every line of code should enhance user experience" },
          { title: "Clean Architecture", desc: "Write code that others can understand and maintain" },
          { title: "Continuous Improvement", desc: "Always learning, always growing, always innovating" },
          { title: "Team Collaboration", desc: "Great products are built by great teams working together" }
        ]
      }
    },
    {
      id: "interests",
      title: "Beyond Code",
      icon: <Coffee className="w-6 h-6" />,
      content: {
        title: "Life Outside Development",
        description: "When I'm not coding, I'm exploring new technologies, contributing to open source, or sharing knowledge with the developer community.",
        activities: [
          { icon: <Code className="w-5 h-5" />, title: "Open Source", desc: "Contributing to React ecosystem projects" },
          { icon: <BookOpen className="w-5 h-5" />, title: "Learning", desc: "Exploring AI/ML integration with web development" },
          { icon: <Trophy className="w-5 h-5" />, title: "Mentoring", desc: "Helping junior developers grow their skills" },
          { icon: <Heart className="w-5 h-5" />, title: "Community", desc: "Active in local developer meetups" }
        ]
      }
    }
  ];

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I am a Full Stack Developer currently working at Infofs. I specialize in modern JavaScript 
            development using React.js and enjoy building clean, user-friendly web interfaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            {detailedInfo.map((info) => (
              <Dialog key={info.id} open={selectedModal === info.id} onOpenChange={(open) => setSelectedModal(open ? info.id : null)}>
                <DialogTrigger asChild>
                  <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-card/50 cursor-pointer transition-colors group">
                    <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{info.title}</h3>
                      <p className="text-muted-foreground">
                        Click to explore more about my {info.title.toLowerCase()}...
                      </p>
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-3xl w-full max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold gradient-text flex items-center gap-3">
                      {info.icon}
                      {info.content.title}
                    </DialogTitle>
                  </DialogHeader>
                  
                  <div className="space-y-6 pt-4">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {info.content.description}
                    </p>
                    
                    {info.content.timeline && (
                      <div className="space-y-4">
                        <h4 className="font-semibold text-lg">My Timeline</h4>
                        <div className="space-y-3">
                          {info.content.timeline.map((item, index) => (
                            <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                              <Badge variant="secondary" className="bg-primary/10 text-primary">
                                {item.year}
                              </Badge>
                              <span className="text-sm">{item.event}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {info.content.principles && (
                      <div className="grid md:grid-cols-2 gap-4">
                        {info.content.principles.map((principle, index) => (
                          <div key={index} className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-secondary/5 border border-border/50">
                            <h5 className="font-semibold mb-2">{principle.title}</h5>
                            <p className="text-sm text-muted-foreground">{principle.desc}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {info.content.activities && (
                      <div className="grid md:grid-cols-2 gap-4">
                        {info.content.activities.map((activity, index) => (
                          <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-card border">
                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                              {activity.icon}
                            </div>
                            <div>
                              <h5 className="font-semibold mb-1">{activity.title}</h5>
                              <p className="text-sm text-muted-foreground">{activity.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>

          <div className="flex justify-center">
            <Card className="card-gradient p-8 max-w-sm">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-white">
                  JR
                </div>
                <h3 className="text-2xl font-bold mb-2">Janni Ramu</h3>
                <p className="text-muted-foreground mb-4">Full Stack Developer</p>
                <div className="space-y-2 text-sm mb-6">
                  <div className="flex justify-between">
                    <span>Experience:</span>
                    <span className="font-semibold">3+ Years</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span className="font-semibold">Vijayawada</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Company:</span>
                    <span className="font-semibold">Infofs</span>
                  </div>
                </div>
                
                {/* Quick Personal Info */}
                <div className="space-y-4 pt-4 border-t border-border/50">
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Heart className="w-4 h-4 text-primary" />
                      Core Values
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {personalInfo.values.slice(0, 3).map((value, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {value}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                      <Coffee className="w-4 h-4 text-secondary" />
                      Interests
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {personalInfo.hobbies.slice(0, 3).map((hobby, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {hobby}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;