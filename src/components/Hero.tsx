import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_hsl(var(--primary)/0.1)_0%,_transparent_65%)]" />
      
      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-foreground">
              Automate your workflow
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in [animation-delay:100ms] text-foreground leading-tight">
            From Slack message to{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              GitHub PR
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-10 text-muted-foreground max-w-2xl animate-fade-in [animation-delay:200ms]">
            Listen to your Slack channels and automatically create pull requests. 
            No context switching. No manual work. Just pure automation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in [animation-delay:300ms]">
            <Button variant="hero" size="lg" className="group" asChild>
              <a href="https://github.com/melvinadu/cash-pr-bot" target="_blank" rel="noopener noreferrer">
                Add to Slack
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="https://github.com/melvinadu/cash-pr-bot" target="_blank" rel="noopener noreferrer">
                View Demo
              </a>
            </Button>
          </div>

          <div className="mt-16 text-sm text-muted-foreground animate-fade-in [animation-delay:400ms]">
            Trusted by developers at innovative teams
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  );
};
