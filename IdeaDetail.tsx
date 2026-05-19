import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Download, Loader2, Sparkles, TrendingUp } from "lucide-react";
import { useParams } from "wouter";

export default function IdeaDetail() {
  const { isAuthenticated } = useAuth();
  const params = useParams();
  const ideaId = parseInt(params?.id || "0");

  const { data: idea, isLoading } = trpc.ideas.getById.useQuery(
    { id: ideaId },
    { enabled: isAuthenticated && ideaId > 0 }
  );

  const { data: monetization } = trpc.monetization.getModels.useQuery(
    { ideaId },
    { enabled: !!idea }
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <Card className="neon-border p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold neon-pink mb-4">Authentication Required</h2>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin neon-pink" />
      </div>
    );
  }

  if (!idea) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <Card className="neon-border p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold neon-pink mb-4">Idea Not Found</h2>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold neon-pink mb-2">{idea.title}</h1>
          <p className="text-neon-cyan text-lg">// Detailed validation and analysis</p>
        </div>

        {/* Main Idea Content */}
        <Card className="hud-frame p-8 bg-card/50 border-primary/30 mb-8">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold neon-cyan mb-2">PROBLEM</h3>
              <p className="text-muted-foreground">{idea.problem}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold neon-cyan mb-2">SOLUTION</h3>
              <p className="text-muted-foreground">{idea.solution}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold neon-cyan mb-2">TARGET MARKET</h3>
              <p className="text-muted-foreground">{idea.targetMarket}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold neon-cyan mb-2">UNIQUE SELLING PROPOSITION</h3>
              <p className="text-muted-foreground">{idea.usp}</p>
            </div>
          </div>
        </Card>

        {/* Validation Metrics */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="hud-frame p-6 bg-card/50 border-primary/30">
            <div className="hud-corner-tl"></div>
            <div className="hud-corner-tr"></div>
            <div className="hud-corner-bl"></div>
            <div className="hud-corner-br"></div>

            <h3 className="text-sm font-bold neon-cyan mb-4">DEMAND SCORE</h3>
            <div className="text-4xl font-bold neon-pink mb-4">
              {idea.demandScore ? Math.round(Number(idea.demandScore)) : 0}%
            </div>
            <div className="w-full bg-card rounded h-2">
              <div
                className="bg-gradient-to-r from-neon-cyan to-neon-pink h-full rounded"
                style={{ width: `${idea.demandScore || 0}%` }}
              ></div>
            </div>
          </Card>

          <Card className="hud-frame p-6 bg-card/50 border-primary/30">
            <div className="hud-corner-tl"></div>
            <div className="hud-corner-tr"></div>
            <div className="hud-corner-bl"></div>
            <div className="hud-corner-br"></div>

            <h3 className="text-sm font-bold neon-cyan mb-4">COMPETITION</h3>
            <div className="text-4xl font-bold neon-pink mb-4">
              {idea.competitionScore ? Math.round(Number(idea.competitionScore)) : 0}%
            </div>
            <div className="w-full bg-card rounded h-2">
              <div
                className="bg-gradient-to-r from-neon-cyan to-neon-pink h-full rounded"
                style={{ width: `${idea.competitionScore || 0}%` }}
              ></div>
            </div>
          </Card>

          <Card className="hud-frame p-6 bg-card/50 border-primary/30">
            <div className="hud-corner-tl"></div>
            <div className="hud-corner-tr"></div>
            <div className="hud-corner-bl"></div>
            <div className="hud-corner-br"></div>

            <h3 className="text-sm font-bold neon-cyan mb-4">RISK LEVEL</h3>
            <div className="text-4xl font-bold neon-pink mb-4">
              {idea.demandScore ? Math.round(Number(idea.demandScore)) : 0}%
            </div>
            <div className="w-full bg-card rounded h-2">
              <div
                className="bg-gradient-to-r from-neon-cyan to-neon-pink h-full rounded"
                style={{ width: `${idea.riskScore || 0}%` }}
              ></div>
            </div>
          </Card>
        </div>

        {/* Monetization Models */}
        {monetization && monetization.length > 0 && (
          <Card className="hud-frame p-8 bg-card/50 border-primary/30 mb-8">
            <div className="hud-corner-tl"></div>
            <div className="hud-corner-tr"></div>
            <div className="hud-corner-bl"></div>
            <div className="hud-corner-br"></div>

            <h2 className="text-2xl font-bold neon-cyan mb-6">💰 MONETIZATION MODELS</h2>

            <div className="space-y-4">
              {monetization.map((model) => (
                <div
                  key={model.id}
                  className="p-4 border border-primary/30 rounded bg-card/30 hover:bg-card/50 transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold neon-pink capitalize">{model.modelType}</h3>
                    <span className="text-neon-cyan font-bold">
                      ${model.estimatedRevenue?.toLocaleString() || 0}/year
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{model.description}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Complexity: {model.implementationComplexity}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button className="neon-border bg-primary text-primary-foreground hover:bg-primary/90">
            <Sparkles className="mr-2 h-5 w-5" />
            Improve Idea
          </Button>
          <Button variant="outline" className="neon-border">
            <TrendingUp className="mr-2 h-5 w-5" />
            View Trends
          </Button>
          <Button variant="outline" className="neon-border">
            <Download className="mr-2 h-5 w-5" />
            Export PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
