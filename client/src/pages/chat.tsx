import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowLeft, Send, MessageCircle, AlertTriangle } from "lucide-react";
import Logo from "@/components/logo";

type Message = {
  id: number;
  type: "system" | "user" | "bot";
  content: string;
  timestamp: Date;
};

export default function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "system" as const,
      content: "Assalamu alaikum! I'm AskDeen, your Islamic guidance assistant. How can I help you today?",
      timestamp: new Date()
    }
  ]);

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    const newMessage = {
      id: messages.length + 1,
      type: "user" as const,
      content: message,
      timestamp: new Date()
    };
    
    setMessages([...messages, newMessage]);
    setMessage("");
    
    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: "bot" as const,
        content: "Thank you for your question. This is a demo version of AskDeen. In the full version, I would provide detailed Islamic guidance with proper citations from Qur'an and Hadith.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="islamic-pattern fixed inset-0 pointer-events-none"></div>
      
      {/* Header */}
      <header className="relative z-10 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" data-testid="button-back-home">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="flex items-center space-x-3">
                <Logo size="sm" />
                <div>
                  <h1 className="text-xl font-bold gradient-text">AskDeen</h1>
                  <p className="text-sm text-muted-foreground">Islamic Guidance Assistant</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Chat Interface */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="bg-primary text-primary-foreground">
              <div className="flex items-center space-x-3">
                <Logo size="sm" variant="light" />
                <div>
                  <h2 className="font-semibold" data-testid="text-assistant-name">AskDeen Assistant</h2>
                  <p className="text-primary-foreground/80 text-sm">Online • Ready to help</p>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-muted/20">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-sm lg:max-w-lg px-4 py-3 rounded-2xl ${
                        msg.type === "user"
                          ? "bg-primary text-primary-foreground rounded-br-md"
                          : msg.type === "system"
                          ? "bg-secondary/20 text-foreground border border-border rounded-bl-md"
                          : "bg-card border border-border rounded-bl-md"
                      }`}
                      data-testid={`message-${msg.type}-${msg.id}`}
                    >
                      <p>{msg.content}</p>
                      {msg.type === "bot" && (
                        <div className="mt-3 text-xs text-muted-foreground">
                          <MessageCircle className="w-3 h-3 inline mr-1" />
                          Demo response - Full version coming soon
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Input */}
              <div className="p-4 border-t border-border bg-muted/10">
                <div className="flex space-x-3">
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask anything about Islam..."
                    className="flex-1"
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    data-testid="input-chat-message"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!message.trim()}
                    data-testid="button-send-message"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6"
          >
            <Card className="bg-secondary/10 border-secondary/20">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="w-5 h-5 text-secondary mt-0.5" />
                  <div className="text-sm text-muted-foreground">
                    <strong>Disclaimer:</strong> This is a demonstration version. AskDeen provides educational Islamic perspectives only. 
                    For binding religious rulings (fatāwā), always consult a qualified scholar.
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
