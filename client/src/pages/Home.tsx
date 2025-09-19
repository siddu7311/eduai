import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { FileText, MessageSquare, HelpCircle, Brain, Upload, Download, Zap } from "lucide-react";
import heroImage from "@assets/generated_images/AI_education_hero_illustration_9a22df32.png";

export default function Home() {
  const features = [
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: "AI Notes",
      description: "Upload your documents and get structured, student-friendly notes powered by AI.",
      link: "/notes",
      testId: "card-notes"
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-primary" />,
      title: "Smart Summaries",
      description: "Get concise bullet-point summaries of your study materials instantly.",
      link: "/summarize",
      testId: "card-summarize"
    },
    {
      icon: <HelpCircle className="w-8 h-8 text-primary" />,
      title: "Exam Questions",
      description: "Generate important exam-style questions from your uploaded content.",
      link: "/questions",
      testId: "card-questions"
    },
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: "Interactive Quiz",
      description: "Take AI-generated quizzes with multiple choice questions and instant feedback.",
      link: "/quiz",
      testId: "card-quiz"
    }
  ];

  const steps = [
    {
      icon: <Upload className="w-6 h-6 text-primary" />,
      title: "Upload Files",
      description: "Upload up to 20 PDF or text files"
    },
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "AI Processing",
      description: "Our AI analyzes and processes your content"
    },
    {
      icon: <Download className="w-6 h-6 text-primary" />,
      title: "Get Results",
      description: "Download or view your AI-generated content"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-chart-2/10" />
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="AI Education Platform" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-background/20" />
        </div>
        
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Transform Your Learning with
            <span className="text-primary block mt-2">AI-Powered Education</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Upload your study materials and let AI generate comprehensive notes, summaries, 
            practice questions, and interactive quizzes to accelerate your learning.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/notes">
              <Button size="lg" className="hover-elevate" data-testid="button-get-started">
                Get Started
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="hover-elevate" data-testid="button-learn-more">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Powerful AI Features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to enhance your learning experience with artificial intelligence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link key={index} href={feature.link}>
                <Card className="h-full hover-elevate cursor-pointer transition-all" data-testid={feature.testId}>
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Simple steps to transform your study materials into powerful learning tools
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Supercharge Your Learning?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of students using AI to accelerate their education
          </p>
          <Link href="/notes">
            <Button 
              variant="secondary" 
              size="lg" 
              className="hover-elevate" 
              data-testid="button-start-now"
            >
              Start Now - It's Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}