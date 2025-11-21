import { MessageSquare, GitPullRequest, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Listen to Channels",
    description: "Monitor specific Slack channels for trigger phrases or commands",
  },
  {
    icon: GitPullRequest,
    title: "Auto-Create PRs",
    description: "Automatically generate pull requests with contextual information",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "From message to PR in seconds, not minutes",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your data stays secure with enterprise-grade encryption",
  },
];

export const Features = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            How it works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to automate your development workflow
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
