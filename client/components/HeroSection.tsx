import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { ArrowUp, Github, Figma, Puzzle, Download } from "lucide-react";

export default function HeroSection() {
  const [prompt, setPrompt] = useState("");

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/20 to-primary/10 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        {/* Beta badge */}
        <div className="flex justify-center mb-8">
          <Badge variant="secondary" className="text-primary bg-primary/10 border-primary/20 px-4 py-2">
            INTRODUCING SATYHUB
            <span className="ml-2 bg-primary/20 px-2 py-0.5 rounded text-xs">BETA</span>
          </Badge>
        </div>

        {/* Main heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 max-w-4xl mx-auto leading-tight">
          What should we{" "}
          <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            build?
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
          using your existing design & code context
        </p>

        {/* Interactive prompt area */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-gradient-to-br from-primary to-purple-600 rounded"></div>
                </div>
              </div>
              <div className="flex-1">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Ask SatyHub to build a multi-step user onboarding flow!"
                  className="w-full bg-transparent text-foreground placeholder-muted-foreground resize-none outline-none text-lg min-h-[60px]"
                  rows={3}
                />
              </div>
              <Button size="sm" className="mt-2">
                <ArrowUp className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <span>+</span>
                <span>Attach</span>
              </Button>
              <div className="text-sm text-muted-foreground">
                Press Enter to send
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <Button variant="outline" className="flex items-center space-x-2">
            <Github className="w-4 h-4" />
            <span>Connect a repo</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Figma className="w-4 h-4" />
            <span>Figma Import</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Puzzle className="w-4 h-4" />
            <span>MCP Servers</span>
          </Button>
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Get Extension</span>
          </Button>
        </div>

        {/* Company logos */}
        <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
          <div className="text-2xl font-bold text-muted-foreground">Acme</div>
          <div className="text-2xl font-bold text-muted-foreground">Zapier</div>
          <div className="text-2xl font-bold text-muted-foreground">J.Crew</div>
          <div className="text-2xl font-bold text-muted-foreground">Harry's</div>
          <div className="text-2xl font-bold text-muted-foreground">Serasa</div>
          <div className="text-2xl font-bold text-muted-foreground">Faire</div>
          <div className="text-2xl font-bold text-muted-foreground">Vista</div>
          <div className="text-2xl font-bold text-muted-foreground">Alo</div>
        </div>
      </div>
    </section>
  );
}
