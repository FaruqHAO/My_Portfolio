import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { Badge } from "./ui/badge";

const educationData = [
  {
    degree: "Your Degree",
    institution: "Your University",
    period: "Year – Year",
    description: "Update with your education details.",
  },
];

const certifications = [
  "Add your certifications here",
];

export function Education() {
  return (
    <section id="education" className="py-24 bg-secondary/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Education & Certifications</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <GraduationCap className="w-5 h-5" />
              </div>
              Education
            </h3>
            <div className="space-y-6">
              {educationData.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors"
                >
                  <h4 className="text-lg font-bold text-foreground">{edu.degree}</h4>
                  <p className="text-primary font-medium mt-1">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mt-2">{edu.period}</p>
                  <p className="text-muted-foreground mt-3 leading-relaxed">{edu.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/10 text-primary">
                <Award className="w-5 h-5" />
              </div>
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:border-primary/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-sm py-1.5 px-3">{cert}</Badge>
                </motion.div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-6 italic">
              Update this section with your education and certification details.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
