import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Zap, Brain, TrendingUp, Lightbulb, BarChart3, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Brain,
      title: "AI Idea Generator",
      description: "Generate innovative startup ideas powered by advanced AI",
    },
    {
      icon: TrendingUp,
      title: "Trend Analysis",
      description: "Analyze real-time trends and market demand for your ideas",
    },
    {
      icon: BarChart3,
      title: "Validation Dashboard",
      description: "Comprehensive metrics on demand, competition, and risk",
    },
    {
      icon: Lightbulb,
      title: "Monetization Models",
      description: "Explore revenue strategies with estimated potential",
    },
    {
      icon: Sparkles,
      title: "AI Improver",
      description: "Refine and enhance your ideas with AI suggestions",
    },
    {
      icon: Zap,
      title: "Niche Finder",
      description: "Discover low-competition opportunities in your market",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="mb-8 inline-block">
            <div className="neon-border px-4 py-2 rounded">
              <span className="neon-pink text-sm font-mono">// STARTUP COMMAND CENTER</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 neon-pink">
            Startup Idea Generator AI
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Generate, validate, and refine startup ideas using cutting-edge AI and real-time market data
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            {isAuthenticated ? (
              <>
                <Button
                  size="lg"
                  className="neon-border bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => setLocation("/generator")}
                >
                  <Zap className="mr-2 h-5 w-5" />
                  Generate Ideas
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="neon-border"
                  onClick={() => setLocation("/dashboard")}
                >
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Dashboard
                </Button>
              </>
            ) : (
              <>
                <Button
                  size="lg"
                  className="neon-border bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => (window.location.href = getLoginUrl())}
                >
                  <Zap className="mr-2 h-5 w-5" />
                  Get Started
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="neon-border"
                  onClick={() => (window.location.href = getLoginUrl())}
                >
                  Sign In
                </Button>
              </>
            )}
          </div>

          {/* Scanlines effect */}
          <div className="scanlines absolute inset-0 pointer-events-none"></div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 neon-cyan">
            Powerful Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={index}
                  className="hud-frame p-6 bg-card/50 backdrop-blur border-primary/30 hover:border-primary/60 transition-all"
                >
                  <div className="hud-corner-tl"></div>
                  <div className="hud-corner-tr"></div>
                  <div className="hud-corner-bl"></div>
                  <div className="hud-corner-br"></div>

                  <div className="mb-4">
                    <Icon className="h-8 w-8 neon-pink" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 neon-cyan">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 neon-pink">
            How It Works
          </h2>

          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "Input Your Parameters",
                description:
                  "Tell us about your industry, budget, skill level, and target audience",
              },
              {
                step: "02",
                title: "AI Generates Ideas",
                description:
                  "Our advanced AI creates unique startup ideas with detailed analysis",
              },
              {
                step: "03",
                title: "Validate & Analyze",
                description:
                  "Get comprehensive validation metrics and market trend data",
              },
              {
                step: "04",
                title: "Refine & Compare",
                description:
                  "Improve ideas with AI suggestions and compare multiple concepts",
              },
            ].map((item, index) => (
              <div key={index} className="flex gap-6">
                <div className="neon-border rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0">
                  <span className="neon-pink font-mono font-bold">{item.step}</span>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-semibold mb-2 neon-cyan">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-20 px-4 bg-card/50 border-t border-primary/30">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6 neon-pink">
              Ready to Launch Your Next Big Idea?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of entrepreneurs using AI to validate and refine their startup concepts
            </p>
            <Button
              size="lg"
              className="neon-border bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => (window.location.href = getLoginUrl())}
            >
              <Zap className="mr-2 h-5 w-5" />
              Start Free Today
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}
