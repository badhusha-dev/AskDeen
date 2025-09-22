import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MessageCircle, Play } from "lucide-react";
import Logo from "./logo";

export default function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="flex justify-center mb-8"
          >
            <Logo size="lg" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-5xl lg:text-7xl font-bold mb-6"
          >
            <span className="gradient-text">AskDeen</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          >
            Guidance from an Islamic perspective, anytime.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/chat">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold hover:bg-accent transition-all transform hover:scale-105 hover:shadow-lg"
                data-testid="button-hero-start-asking"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Asking
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="border-border text-foreground px-8 py-4 text-lg font-semibold hover:bg-muted transition-all"
              data-testid="button-hero-watch-demo"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
