import { useState } from "react";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import TypingIndicator from "@/components/TypingIndicator";
import CompassDial from "@/components/CompassDial";
import PlacementSelector from "@/components/PlacementSelector";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { apiRequest } from "@/lib/queryClient";

type ItemType = 'bed' | 'desk' | 'plant' | null;

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("chat");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Welcome! I'm your AI Fengshui Assistant. 🌿 Ask me anything about harmonizing your living space, from furniture placement to color choices.",
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ItemType>(null);

  const handleSendMessage = async (text: string) => {
    const now = Date.now();
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add user message
    const userMessage: Message = {
      id: now,
      text,
      isUser: true,
      timestamp,
    };
    setMessages((prev) => [...prev, userMessage]);

    // Show typing indicator
    setIsTyping(true);

    try {
      // Prepare conversation history for context
      const conversationHistory = messages
        .slice(-10) // Keep last 10 messages for context
        .map((msg) => ({
          role: msg.isUser ? ("user" as const) : ("assistant" as const),
          content: msg.text,
        }));

      // Call the API
      const response = await apiRequest("POST", "/api/chat", {
        message: text,
        conversationHistory,
      });

      const data = await response.json();
      
      // Update selected item for compass
      if (data.item) {
        setSelectedItem(data.item);
      }
      
      const aiMessage: Message = {
        id: now + 1,
        text: data.message,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = {
        id: now + 1,
        text: "I apologize, but I'm having trouble connecting right now. Please try again in a moment.",
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="shrink-0 p-4 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-serif font-bold text-center bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            AI Fengshui Assistant
          </h1>
          <p className="text-sm text-muted-foreground text-center mt-1">
            Harmonize your space with ancient wisdom
          </p>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          {/* Tab navigation */}
          <div className="shrink-0 p-2 backdrop-blur-md bg-background/60">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-card/50" data-testid="tabs-navigation">
              <TabsTrigger value="chat" className="font-medium" data-testid="tab-chat">
                Chat
              </TabsTrigger>
              <TabsTrigger value="compass" className="font-medium" data-testid="tab-compass">
                Compass
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Chat tab */}
          <TabsContent value="chat" className="flex-1 m-0 mt-0 flex flex-col overflow-hidden">
            <ScrollArea className="flex-1 px-4" data-testid="chat-messages-container">
              <div className="max-w-2xl mx-auto py-6 space-y-4">
                {messages.map((msg) => (
                  <ChatMessage
                    key={msg.id}
                    message={msg.text}
                    isUser={msg.isUser}
                    timestamp={msg.timestamp}
                  />
                ))}
                {isTyping && <TypingIndicator />}
              </div>
            </ScrollArea>
            <ChatInput onSend={handleSendMessage} disabled={isTyping} />
          </TabsContent>

          {/* Compass tab */}
          <TabsContent value="compass" className="flex-1 m-0 mt-0 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-auto">
              <div className="max-w-2xl mx-auto p-4 sm:p-6 space-y-6">
                <div className="space-y-2 text-center pt-2">
                  <h2 className="text-xl font-serif font-semibold text-foreground">
                    Digital Luopan Compass
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Find optimal directions for furniture placement
                  </p>
                </div>
                
                <div className="py-4">
                  <CompassDial />
                </div>

                <PlacementSelector selected={selectedItem} onSelect={setSelectedItem} />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
