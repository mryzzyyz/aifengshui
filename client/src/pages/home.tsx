import { useState } from "react";
import ChatMessage from "@/components/ChatMessage";
import ChatInput from "@/components/ChatInput";
import TypingIndicator from "@/components/TypingIndicator";
import CompassDial from "@/components/CompassDial";
import PlacementSelector from "@/components/PlacementSelector";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";

// Fengshui Master Messages with rotation //todo: remove mock functionality
const bedMessages = [
  "For restful qi, aligning your bed toward the North or East invites calmness and steady vitality.",
  "The bed should rest in a direction where the qi flows gently — North brings stability, East brings renewal.",
  "Avoid facing harsh directions. A quiet Northern orientation nurtures peaceful sleep and clarity.",
  "If possible, let your bed lean toward the East. It symbolises growth and a fresh cycle each morning.",
  "A stable sleeping direction supports the heart-mind. North and East are the most balanced for rest.",
];

const deskMessages = [
  "For focus and productivity, position the desk facing South-East, where the rising qi supports clear thinking.",
  "Let your desk face an open direction. South-East helps ideas flow and keeps distractions away.",
  "When working, avoid facing walls. The South-East orientation symbolises movement and opportunity.",
  "A desk placed toward the South-East receives active, uplifting qi — ideal for study and planning.",
  "Face the direction where new energy enters. South-East often enhances motivation and focus.",
];

const plantMessages = [
  "Greenery thrives when placed toward the East — the direction of wood energy and natural growth.",
  "Let your plant greet the morning qi. East-facing positions help it stay vibrant and balanced.",
  "Plants are carriers of gentle wood qi. Keep them near the East to harmonise their energy with your space.",
  "A plant placed in the East strengthens renewal and vitality within the room.",
  "For healthy growth, guide your plant toward the East or near light-facing areas where qi circulates softly.",
];

const neutralMessages = [
  "That's a wonderful question! In Fengshui, we focus on creating harmonious energy flow. Consider the placement, direction, and surrounding elements to optimize the space.",
  "Great insight! Balance is key in Fengshui. Think about how natural elements - wood, fire, earth, metal, and water - interact in your space to create harmony.",
  "I love your curiosity! Remember, Fengshui is about intention and awareness. Small adjustments can create meaningful shifts in energy and wellbeing.",
  "Excellent question! In traditional Fengshui, we observe the flow of Chi (energy). Open pathways, natural light, and thoughtful placement all contribute to positive energy.",
];

let bedIndex = 0;
let deskIndex = 0;
let plantIndex = 0;

type ItemType = 'bed' | 'desk' | 'plant' | null;

const getFengshuiResponse = (userMessage: string): { message: string; item: ItemType } => {
  const text = userMessage.toLowerCase();
  
  // Bed detection
  if (text.includes('bed') || text.includes('sleep') || text.includes('rest') || text.includes('bedroom')) {
    const msg = bedMessages[bedIndex];
    bedIndex = (bedIndex + 1) % bedMessages.length;
    return { message: msg, item: 'bed' };
  }
  
  // Desk detection
  if (text.includes('desk') || text.includes('study') || text.includes('work') || text.includes('office') || text.includes('table')) {
    const msg = deskMessages[deskIndex];
    deskIndex = (deskIndex + 1) % deskMessages.length;
    return { message: msg, item: 'desk' };
  }
  
  // Plant detection
  if (text.includes('plant') || text.includes('tree') || text.includes('greenery') || text.includes('green') || text.includes('garden')) {
    const msg = plantMessages[plantIndex];
    plantIndex = (plantIndex + 1) % plantMessages.length;
    return { message: msg, item: 'plant' };
  }
  
  // Neutral fallback
  return { 
    message: neutralMessages[Math.floor(Math.random() * neutralMessages.length)],
    item: null
  };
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
  const [selectedItem, setSelectedItem] = useState<ItemType>(null);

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
      const { message: aiResponse, item } = getFengshuiResponse(text);
      
      // Update selected item for compass
      setSelectedItem(item);
      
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

              <PlacementSelector selected={selectedItem} onSelect={setSelectedItem} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
