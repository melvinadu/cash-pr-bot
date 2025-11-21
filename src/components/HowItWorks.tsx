import { Card } from "@/components/ui/card";

const steps = [
  {
    number: "01",
    title: "Connect to Slack",
    description: "Install our bot and select the channels you want to monitor",
  },
  {
    number: "02",
    title: "Configure Triggers",
    description: "Set up keywords or commands that trigger PR creation",
  },
  {
    number: "03",
    title: "Link GitHub",
    description: "Connect your GitHub repository and set permissions",
  },
  {
    number: "04",
    title: "Start Automating",
    description: "Watch as messages automatically become pull requests",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Set up in minutes
          </h2>
          <p className="text-xl text-muted-foreground">
            Get started with our simple four-step process
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="p-6 border-2 hover:border-primary/50 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-5xl font-bold text-primary/20 mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">
                {step.title}
              </h3>
              <p className="text-muted-foreground">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
