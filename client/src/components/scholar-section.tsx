import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Send, UserCheck, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Send,
    title: "Submit Question",
    description: "Send complex queries to our scholar network",
    color: "primary"
  },
  {
    icon: UserCheck,
    title: "Scholar Review",
    description: "Qualified scholars provide detailed responses",
    color: "secondary"
  },
  {
    icon: CheckCircle,
    title: "Receive Answer",
    description: "Get authentic religious guidance",
    color: "accent"
  }
];

export default function ScholarSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 gradient-text">Scholar Review</h2>
          <Card className="shadow-lg border border-border">
            <CardContent className="p-8 lg:p-12">
              <div className="flex justify-center mb-6">
                <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-10 h-10 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-6">Human Scholar Involvement</h3>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6" data-testid="text-scholar-description">
                For complex or sensitive questions, AskDeen offers the option to submit your inquiry to qualified Islamic scholars. 
                This ensures you receive authentic, traditional scholarship when AI guidance isn't sufficient.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                {steps.map((step, index) => (
                  <motion.div
                    key={step.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="text-center"
                  >
                    <div className={`
                      w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4
                      ${step.color === "primary" ? "bg-primary/10" : 
                        step.color === "secondary" ? "bg-secondary/10" : "bg-accent/10"}
                    `}>
                      <step.icon className={`
                        w-6 h-6
                        ${step.color === "primary" ? "text-primary" : 
                          step.color === "secondary" ? "text-secondary" : "text-accent"}
                      `} />
                    </div>
                    <h4 className="font-semibold mb-2" data-testid={`text-scholar-step-${index}`}>
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
