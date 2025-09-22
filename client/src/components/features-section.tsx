import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { 
  BookOpen, 
  Building2, 
  Shield, 
  Scale, 
  Globe, 
  Clock 
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Qur'an & Hadith References",
    description: "Direct citations from authentic Islamic sources with proper references and context.",
    color: "primary"
  },
  {
    icon: Building2,
    title: "Multi-Madhhab Perspectives",
    description: "Answers from different schools of Islamic jurisprudence including Hanafi, Shafi'i, Maliki, and Hanbali.",
    color: "secondary"
  },
  {
    icon: Shield,
    title: "Privacy-Focused",
    description: "Your conversations remain private and secure with optional anonymous usage.",
    color: "accent"
  },
  {
    icon: Scale,
    title: "Scholar Escalation",
    description: "Submit complex questions to qualified scholars for authentic religious rulings.",
    color: "primary"
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Available in English, Arabic, Malay, Urdu, and more languages coming soon.",
    color: "secondary"
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Get Islamic guidance whenever you need it, day or night, from anywhere in the world.",
    color: "accent"
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 gradient-text">Features</h2>
          <p className="text-xl text-muted-foreground">Comprehensive Islamic guidance at your fingertips</p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full shadow-lg border border-border hover:shadow-xl transition-all transform hover:-translate-y-2">
                <CardContent className="p-8">
                  <div className={`
                    w-16 h-16 rounded-xl flex items-center justify-center mb-6
                    ${feature.color === "primary" ? "bg-primary/10" : 
                      feature.color === "secondary" ? "bg-secondary/10" : "bg-accent/10"}
                  `}>
                    <feature.icon className={`
                      w-8 h-8
                      ${feature.color === "primary" ? "text-primary" : 
                        feature.color === "secondary" ? "text-secondary" : "text-accent"}
                    `} />
                  </div>
                  <h3 className="text-xl font-semibold mb-4" data-testid={`text-feature-${index}`}>
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
