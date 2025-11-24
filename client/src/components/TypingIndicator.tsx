import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sparkles } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-slide-in-left" data-testid="typing-indicator">
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarFallback className="bg-accent text-accent-foreground">
          <Sparkles className="h-4 w-4" />
        </AvatarFallback>
      </Avatar>
      <div className="flex items-center gap-1 px-4 py-3 rounded-3xl bg-gradient-to-br from-secondary/80 to-secondary/60 shadow-md">
        <div className="w-2 h-2 rounded-full bg-secondary-foreground/40 animate-bounce-gentle" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 rounded-full bg-secondary-foreground/40 animate-bounce-gentle" style={{ animationDelay: '200ms' }} />
        <div className="w-2 h-2 rounded-full bg-secondary-foreground/40 animate-bounce-gentle" style={{ animationDelay: '400ms' }} />
      </div>
    </div>
  );
}
