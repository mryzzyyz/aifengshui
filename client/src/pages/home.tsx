import { useState } from "react";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import TypingIndicator from "@/components/TypingIndicator";
import CompassDial from "@/components/CompassDial";
import PlacementSelector from "@/components/PlacementSelector";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { detectItemType, getRotatingResponse, getGeneralResponse } from "@/lib/fengshuiResponses";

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
      text: "Welcome, seeker of harmony. I am your Fengshui guide, versed in the ancient wisdom of energy flow and spatial balance. Ask me about bed placement, desk orientation, plant positioning, or any aspect of creating harmonious living spaces.",
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [compassItem, setCompassItem] = useState<ItemType>(null);

  const handleSendMessage = (text: string) => {
    const now = new Date();
    const timestamp = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text,
      isUser: true,
      timestamp,
    };
    setMessages((prev) => [...prev, userMessage]);

    // Simulate AI typing
    setIsTyping(true);
    
    setTimeout(() => {
      // Detect if message is about bed/desk/plant
      const itemType = detectItemType(text);
      let aiResponse: string;
      
      if (itemType) {
        // Use rotating master responses
        aiResponse = getRotatingResponse(itemType);
        // Sync compass with chatbot
        setCompassItem(itemType);
        // Switch to compass tab after a moment
        setTimeout(() => {
          setActiveTab('compass');
        }, 500);
      } else {
        // Use general responses
        aiResponse = getGeneralResponse(text);
      }
      
      const aiMessage: Message = {
        id: Date.now() + 1,
        text: aiResponse,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const handlePlacementSelect = (item: ItemType) => {
    setCompassItem(item);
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
          <div className="shrink-0 px-2 pt-2 backdrop-blur-md bg-background/60">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-card/50" data-testid="tabs-navigation">
              <TabsTrigger value="chat" className="font-medium" data-testid="tab-chat">
                Chat
              </TabsTrigger>
              <TabsTrigger value="compass" className="font-medium" data-testid="tab-compass">
                Compass
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Compass tab */}
          <TabsContent value="compass" className="flex-1 m-0 overflow-auto">
            <div className="max-w-2xl mx-auto px-6 pb-6 space-y-6">
              <div className="space-y-2 text-center pt-4">
                <h2 className="text-xl font-serif font-semibold text-foreground">
                  Digital Luopan Compass
                </h2>
                <p className="text-sm text-muted-foreground">
                  Find optimal directions for furniture placement
                </p>
              </div>
              
              <div className="py-4">
                <CompassDial activeItem={compassItem} />
              </div>

              <PlacementSelector onSelect={handlePlacementSelect} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
