import { useState } from "react";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import TypingIndicator from "@/components/TypingIndicator";
import CompassDial from "@/components/CompassDial";
import PlacementSelector from "@/components/PlacementSelector";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

// Simple keyword-based responses for demo //todo: remove mock functionality
const getFengshuiResponse = (userMessage: string): string => {
  const msg = userMessage.toLowerCase();
  
  if (msg.includes('bed') || msg.includes('bedroom') || msg.includes('sleep')) {
    return "For optimal rest and energy, place your bed in a commanding position where you can see the door. Face it toward North or East for calm, peaceful sleep. Avoid mirrors directly facing the bed, as they can disrupt your rest.";
  }
  
  if (msg.includes('desk') || msg.includes('office') || msg.includes('work') || msg.includes('study')) {
    return "Position your desk facing an open, inspiring direction - ideally toward a window. The Southeast direction supports focus and productivity. Ensure you have a solid wall behind you for support and stability.";
  }
  
  if (msg.includes('plant') || msg.includes('green') || msg.includes('garden')) {
    return "Plants bring wonderful life energy! Place them near East or South-facing windows to harness growth energy. Jade plants and bamboo are especially auspicious. Avoid large plants in the bedroom, they're better in living areas.";
  }
  
  if (msg.includes('color') || msg.includes('paint')) {
    return "Colors carry powerful energy! Earth tones like beige and terracotta bring stability. Soft greens promote growth and healing. Gentle blues create calm. Choose based on the room's purpose and the energy you want to cultivate.";
  }
  
  if (msg.includes('mirror') || msg.includes('reflection')) {
    return "Mirrors are energy amplifiers! Place them to reflect beautiful views or natural light. Avoid mirrors facing the bed or main door. In the dining area, mirrors can symbolically double your abundance.";
  }
  
  if (msg.includes('water') || msg.includes('fountain')) {
    return "Water features bring prosperity and flow! Place them in the North area for career luck, or Southeast for wealth. Ensure water is always clean and flowing. Avoid water features in the bedroom.";
  }
  
  if (msg.includes('door') || msg.includes('entrance') || msg.includes('entry')) {
    return "Your main entrance is crucial - it's where energy enters! Keep it well-lit, welcoming, and clutter-free. A beautiful plant or artwork near the entrance sets positive intentions for all who enter.";
  }
  
  // Default responses //todo: remove mock functionality
  const defaultResponses = [
    "That's a wonderful question! In Fengshui, we focus on creating harmonious energy flow. Consider the placement, direction, and surrounding elements to optimize the space.",
    "Great insight! Balance is key in Fengshui. Think about how natural elements - wood, fire, earth, metal, and water - interact in your space to create harmony.",
    "I love your curiosity! Remember, Fengshui is about intention and awareness. Small adjustments can create meaningful shifts in energy and wellbeing.",
    "Excellent question! In traditional Fengshui, we observe the flow of Chi (energy). Open pathways, natural light, and thoughtful placement all contribute to positive energy.",
  ];
  
  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
};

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
      const aiResponse = getFengshuiResponse(text);
      const aiMessage: Message = {
        id: Date.now() + 1,
        text: aiResponse,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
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
          <TabsContent value="chat" className="flex-1 m-0 flex flex-col overflow-hidden">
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
          <TabsContent value="compass" className="flex-1 m-0 overflow-auto">
            <div className="max-w-2xl mx-auto p-6 space-y-8">
              <div className="space-y-2 text-center">
                <h2 className="text-xl font-serif font-semibold text-foreground">
                  Digital Luopan Compass
                </h2>
                <p className="text-sm text-muted-foreground">
                  Find optimal directions for furniture placement
                </p>
              </div>
              
              <div className="py-8">
                <CompassDial />
              </div>

              <PlacementSelector />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
