import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sparkles, User } from "lucide-react";

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
}

export default function ChatMessage({ message, isUser, timestamp }: ChatMessageProps) {
  return (
    <div
      className={`flex gap-3 ${isUser ? "flex-row-reverse animate-slide-in-right" : "animate-slide-in-left"}`}
      data-testid={`message-${isUser ? "user" : "ai"}`}
    >
      <Avatar className="h-8 w-8 shrink-0">
        <AvatarFallback className={isUser ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"}>
          {isUser ? <User className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
        </AvatarFallback>
      </Avatar>
      <div className={`flex flex-col gap-1 max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`px-4 py-3 rounded-3xl ${
            isUser
              ? "bg-gradient-to-br from-primary/90 to-primary text-primary-foreground"
              : "bg-gradient-to-br from-secondary/80 to-secondary/60 text-secondary-foreground"
          } shadow-md`}
        >
          <p className="text-sm leading-relaxed">{message}</p>
        </div>
        {timestamp && (
          <span className="text-xs text-muted-foreground px-2">{timestamp}</span>
        )}
      </div>
    </div>
  );
}
