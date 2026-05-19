import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { BarChart3, Bookmark, Loader2, Trash2, Zap } from "lucide-react";
import { useLocation } from "wouter";

export default function Dashboard() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  const { data: ideas, isLoading } = trpc.ideas.getUserIdeas.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const deleteMutation = trpc.ideas.delete.useMutation({
    onSuccess: () => {
      trpc.useUtils().ideas.getUserIdeas.invalidate();
    },
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <Card className="neon-border p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold neon-pink mb-4">Authentication Required</h2>
          <p className="text-muted-foreground mb-6">Please sign in to view your dashboard</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 flex justify-between items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold neon-pink mb-2">
              📊 DASHBOARD
            </h1>
            <p className="text-lg text-neon-cyan">// Your generated startup ideas</p>
          </div>
          <Button
            onClick={() => setLocation("/generator")}
            className="neon-border bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Zap className="mr-2 h-5 w-5" />
            Generate New
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-8 w-8 animate-spin neon-pink" />
          </div>
        ) : ideas && ideas.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ideas.map((idea) => (
              <Card
                key={idea.id}
                className="hud-frame p-6 bg-card/50 border-primary/30 hover:border-primary/60 transition-all cursor-pointer group"
                onClick={() => setLocation(`/idea/${idea.id}`)}
              >
                <div className="hud-corner-tl"></div>
                <div className="hud-corner-tr"></div>
                <div className="hud-corner-bl"></div>
                <div className="hud-corner-br"></div>

                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold neon-cyan flex-1">{idea.title}</h3>
                  {idea.isSaved && (
                    <Bookmark className="h-5 w-5 neon-pink fill-current" />
                  )}
                </div>

                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {idea.problem}
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs">
                    <span className="text-neon-cyan">Demand</span>
                    <span className="neon-pink font-bold">{idea.demandScore ? Math.round(Number(idea.demandScore)) : 0}%</span>
                  </div>
                  <div className="w-full bg-card rounded h-2">
                    <div
                      className="bg-gradient-to-r from-neon-cyan to-neon-pink h-full rounded"
                      style={{ width: `${idea.demandScore || 0}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 neon-border bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLocation(`/idea/${idea.id}`);
                    }}
                  >
                    <BarChart3 className="h-4 w-4 mr-1" />
                    View
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="neon-border"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteMutation.mutate({ id: idea.id });
                    }}
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="hud-frame p-12 bg-card/50 border-primary/30 text-center">
            <div className="hud-corner-tl"></div>
            <div className="hud-corner-tr"></div>
            <div className="hud-corner-bl"></div>
            <div className="hud-corner-br"></div>

            <h3 className="text-2xl font-bold neon-pink mb-4">No Ideas Yet</h3>
            <p className="text-muted-foreground mb-6">
              Start generating startup ideas to see them here
            </p>
            <Button
              onClick={() => setLocation("/generator")}
              className="neon-border bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Zap className="mr-2 h-5 w-5" />
              Generate Your First Idea
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
