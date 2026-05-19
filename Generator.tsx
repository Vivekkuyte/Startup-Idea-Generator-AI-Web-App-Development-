import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { Loader2, Zap } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Generator() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [industry, setIndustry] = useState("");
  const [budget, setBudget] = useState("");
  const [skillLevel, setSkillLevel] = useState("");
  const [audience, setAudience] = useState("");

  const generateMutation = trpc.ideas.generate.useMutation();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4">
        <Card className="neon-border p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold neon-pink mb-4">Authentication Required</h2>
          <p className="text-muted-foreground mb-6">Please sign in to generate startup ideas</p>
          <Button className="w-full neon-border bg-primary text-primary-foreground">
            Sign In
          </Button>
        </Card>
      </div>
    );
  }

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!industry || !budget || !skillLevel || !audience) return;

    try {
      const idea = await generateMutation.mutateAsync({
        industry,
        budget,
        skillLevel,
        audience,
      });

      if (idea) {
        setLocation(`/idea/${idea.id}`);
      }
    } catch (error) {
      console.error("Error generating idea:", error);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold neon-pink mb-4">
            ⚡ IDEA GENERATOR
          </h1>
          <p className="text-lg text-neon-cyan">
            // Generate innovative startup ideas powered by AI
          </p>
        </div>

        <Card className="hud-frame p-8 bg-card/50 border-primary/50">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          <form onSubmit={handleGenerate} className="space-y-6">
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
                  <SelectItem value="marketplace">Marketplace</SelectItem>
                  <SelectItem value="ai">AI/ML</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="budget" className="neon-cyan font-bold">
                BUDGET
              </Label>
              <Select value={budget} onValueChange={setBudget}>
                <SelectTrigger id="budget" className="neon-border mt-2">
                  <SelectValue placeholder="Select budget range..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-5k">Under $5K</SelectItem>
                  <SelectItem value="5k-25k">$5K - $25K</SelectItem>
                  <SelectItem value="25k-100k">$25K - $100K</SelectItem>
                  <SelectItem value="100k-500k">$100K - $500K</SelectItem>
                  <SelectItem value="500k+">$500K+</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="skill" className="neon-cyan font-bold">
                SKILL LEVEL
              </Label>
              <Select value={skillLevel} onValueChange={setSkillLevel}>
                <SelectTrigger id="skill" className="neon-border mt-2">
                  <SelectValue placeholder="Select skill level..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                  <SelectItem value="expert">Expert</SelectItem>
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
              disabled={generateMutation.isPending || !industry || !budget || !skillLevel || !audience}
              className="w-full neon-border bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-bold"
            >
              {generateMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  GENERATING...
                </>
              ) : (
                <>
                  <Zap className="mr-2 h-5 w-5" />
                  GENERATE IDEA
                </>
              )}
            </Button>
          </form>

          {generateMutation.error && (
            <div className="mt-6 p-4 bg-destructive/20 border border-destructive rounded text-destructive">
              Error: {generateMutation.error.message}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
