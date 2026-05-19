import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Loader2, Search, Zap } from "lucide-react";
import { useState } from "react";

export default function NicheFinder() {
  const { isAuthenticated } = useAuth();
  const [industry, setIndustry] = useState("");
  const [audience, setAudience] = useState("");

  const findMutation = trpc.niches.find.useMutation();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <Card className="neon-border p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold neon-pink mb-4">Authentication Required</h2>
        </Card>
      </div>
    );
  }

  const handleFind = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!industry || !audience) return;

    await findMutation.mutateAsync({
      industry,
      audience,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold neon-pink mb-4">
            🎯 NICHE FINDER
          </h1>
          <p className="text-lg text-neon-cyan">
            // Discover low-competition market opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Search Form */}
          <Card className="hud-frame p-8 bg-card/50 border-primary/50">
            <div className="hud-corner-tl"></div>
            <div className="hud-corner-tr"></div>
            <div className="hud-corner-bl"></div>
            <div className="hud-corner-br"></div>

            <form onSubmit={handleFind} className="space-y-6">
              <div>
                <Label htmlFor="industry" className="neon-cyan font-bold">
                  INDUSTRY
                </Label>
                <Select value={industry} onValueChange={setIndustry}>
                  <SelectTrigger id="industry" className="neon-border mt-2">
                    <SelectValue placeholder="Select an industry..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fintech">FinTech</SelectItem>
                    <SelectItem value="healthtech">HealthTech</SelectItem>
                    <SelectItem value="edtech">EdTech</SelectItem>
                    <SelectItem value="saas">SaaS</SelectItem>
                    <SelectItem value="ecommerce">E-Commerce</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="audience" className="neon-cyan font-bold">
                  TARGET AUDIENCE
                </Label>
                <Textarea
                  id="audience"
                  placeholder="Describe your target audience..."
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  className="neon-border mt-2 min-h-[100px]"
                />
              </div>

              <Button
                type="submit"
                disabled={findMutation.isPending || !industry || !audience}
                className="w-full neon-border bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-bold"
              >
                {findMutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    SEARCHING...
                  </>
                ) : (
                  <>
                    <Search className="mr-2 h-5 w-5" />
                    FIND NICHES
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Results */}
          <div className="space-y-4">
            {findMutation.data && findMutation.data.length > 0 ? (
              <>
                <h3 className="text-2xl font-bold neon-cyan mb-4">OPPORTUNITIES FOUND</h3>
                {findMutation.data.map((niche, index) => (
                  <Card
                    key={index}
                    className="hud-frame p-6 bg-card/50 border-primary/30 hover:border-primary/60 transition"
                  >
                    <div className="hud-corner-tl"></div>
                    <div className="hud-corner-tr"></div>
                    <div className="hud-corner-bl"></div>
                    <div className="hud-corner-br"></div>

                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold neon-pink text-lg">{niche.nicheName}</h4>
                      <span className="text-neon-cyan font-bold text-sm">
                        Score: {niche.opportunityScore}%
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{niche.description}</p>
                    <div className="flex gap-2 text-xs">
                      <span className="px-2 py-1 bg-primary/20 text-neon-pink rounded">
                        Competition: {niche.competitionLevel}
                      </span>
                      <span className="px-2 py-1 bg-secondary/20 text-neon-cyan rounded">
                        Growth: High
                      </span>
                    </div>
                  </Card>
                ))}
              </>
            ) : (
              <Card className="hud-frame p-8 bg-card/50 border-primary/30 text-center">
                <div className="hud-corner-tl"></div>
                <div className="hud-corner-tr"></div>
                <div className="hud-corner-bl"></div>
                <div className="hud-corner-br"></div>

                <p className="text-muted-foreground">
                  Fill in the form and click "Find Niches" to discover opportunities
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
