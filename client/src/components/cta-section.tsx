import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MessageCircle, Download } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary to-accent text-primary-foreground relative overflow-hidden">
      <div className="islamic-pattern absolute inset-0 opacity-10"></div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl lg:text-2xl mb-8 text-primary-foreground/90">
            Join thousands of Muslims seeking Islamic guidance through AskDeen
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/chat">
              <Button
                size="lg"
                className="bg-white text-primary px-8 py-4 text-lg font-semibold hover:bg-muted transition-all transform hover:scale-105 hover:shadow-lg"
                data-testid="button-cta-start-chatting"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Start Chatting with AskDeen
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white text-white px-8 py-4 text-lg font-semibold hover:bg-white hover:text-primary transition-all"
              data-testid="button-cta-download"
            >
              <Download className="w-5 h-5 mr-2" />
              Download App
            </Button>
          </div>
          <p className="text-sm text-primary-foreground/70 mt-6" data-testid="text-cta-features">
            Free to use • Available on all devices • Always learning
          </p>
        </motion.div>
      </div>
    </section>
  );
}
