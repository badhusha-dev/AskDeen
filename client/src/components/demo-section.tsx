import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, BookOpen } from "lucide-react";
import Logo from "./logo";

export default function DemoSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Experience AskDeen</h2>
          <p className="text-xl text-muted-foreground">See how easy it is to get Islamic guidance</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <Card className="shadow-2xl border border-border overflow-hidden">
            {/* Chat Header */}
            <div className="bg-primary text-primary-foreground p-4 flex items-center space-x-3">
              <Logo size="sm" variant="light" />
              <div>
                <h4 className="font-semibold" data-testid="text-demo-assistant-name">AskDeen Assistant</h4>
                <p className="text-primary-foreground/80 text-sm">Online • Ready to help</p>
              </div>
            </div>
            
            {/* Chat Messages */}
            <div className="p-6 space-y-4 bg-muted/20" style={{ minHeight: "400px" }}>
              {/* User Message */}
              <div className="flex justify-end">
                <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-3 max-w-sm">
                  <p data-testid="text-demo-user-message">What are the pillars of Islam?</p>
                </div>
              </div>
              
              {/* Bot Response */}
              <div className="flex justify-start">
                <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3 max-w-lg">
                  <p className="mb-3" data-testid="text-demo-bot-response">The five pillars of Islam (Arkān al-Islām) are:</p>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                    <li><strong>Shahada</strong> - Declaration of faith</li>
                    <li><strong>Salah</strong> - Five daily prayers</li>
                    <li><strong>Zakat</strong> - Giving to charity</li>
                    <li><strong>Sawm</strong> - Fasting during Ramadan</li>
                    <li><strong>Hajj</strong> - Pilgrimage to Mecca</li>
                  </ol>
                  <div className="mt-3 text-xs text-muted-foreground">
                    <BookOpen className="w-3 h-3 inline mr-1 text-primary" />
                    Referenced from Sahih al-Bukhari 8:1
                  </div>
                </div>
              </div>
              
              {/* User Follow-up */}
              <div className="flex justify-end">
                <div className="bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-3 max-w-sm">
                  <p>Can you explain Zakat in more detail?</p>
                </div>
              </div>
              
              {/* Typing Indicator */}
              <div className="flex justify-start">
                <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: "0.2s" }}></div>
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: "0.4s" }}></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Chat Input */}
            <div className="p-4 border-t border-border bg-muted/10">
              <div className="flex space-x-3">
                <Input 
                  type="text" 
                  placeholder="Ask anything about Islam..." 
                  className="flex-1 bg-background border-border"
                  disabled 
                  data-testid="input-demo-message"
                />
                <Button 
                  className="bg-primary text-primary-foreground hover:bg-accent"
                  disabled
                  data-testid="button-demo-send"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
