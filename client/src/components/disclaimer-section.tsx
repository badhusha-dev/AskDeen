import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function DisclaimerSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-r from-secondary/10 to-primary/10 rounded-2xl p-8 lg:p-12 border-2 border-secondary/20">
            <div className="flex items-start space-x-4">
              <div className="bg-secondary text-white w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Important Disclaimer
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-disclaimer">
                  AskDeen provides educational Islamic perspectives only. For binding religious rulings (fatāwā), 
                  always consult a qualified scholar. This AI assistant is designed to support your learning journey, 
                  not replace traditional Islamic scholarship.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
