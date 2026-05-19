import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, Plus } from "lucide-react";

export default function Comparisons() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <Card className="neon-border p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold neon-pink mb-4">Authentication Required</h2>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold neon-pink mb-2">
            🔄 IDEA COMPARISONS
          </h1>
          <p className="text-lg text-neon-cyan">// Side-by-side analysis of your startup ideas</p>
        </div>

        <Card className="hud-frame p-12 bg-card/50 border-primary/30 text-center">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          <h3 className="text-2xl font-bold neon-pink mb-4">No Comparisons Yet</h3>
          <p className="text-muted-foreground mb-6">
            Generate multiple ideas and compare them side-by-side to find the best opportunity
          </p>
          <Button className="neon-border bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="mr-2 h-5 w-5" />
            Create Comparison
          </Button>
        </Card>
      </div>
    </div>
  );
}
