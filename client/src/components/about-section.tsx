import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 gradient-text">
            What is AskDeen?
          </h2>
          <Card className="shadow-lg border border-border">
            <CardContent className="p-8 lg:p-12">
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-6">
                AskDeen is an AI-powered assistant that provides answers from an Islamic perspective. 
                It cites Qur'an, Hadith, and classical sources where possible.
              </p>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
                AskDeen is designed for educational purposes and is not a substitute for a qualified scholar.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
