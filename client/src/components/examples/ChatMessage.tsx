import ChatMessage from '../ChatMessage';

export default function ChatMessageExample() {
  return (
    <div className="flex flex-col gap-4 p-4 bg-background">
      <ChatMessage
        message="How can I improve the energy flow in my bedroom?"
        isUser={true}
        timestamp="2:30 PM"
      />
      <ChatMessage
        message="Great question! For better energy flow in your bedroom, consider placing your bed in a commanding position where you can see the door. Also, adding plants near the window can bring fresh, vibrant energy into the space. 🌿"
        isUser={false}
        timestamp="2:31 PM"
      />
      <ChatMessage
        message="What about my desk placement?"
        isUser={true}
        timestamp="2:32 PM"
      />
    </div>
  );
}
