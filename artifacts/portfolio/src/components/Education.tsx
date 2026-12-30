import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";
import { Badge } from "./ui/badge";
import { certifications, education, training } from "@/lib/cv-data";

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
              {education.map((item, idx) => (
                <motion.div
                  key={item.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-colors"
                >
                  <h4 className="text-lg font-bold text-foreground">{item.degree}</h4>
                  <p className="text-primary font-medium mt-1">{item.institution}</p>
                  <p className="text-sm text-muted-foreground mt-2">{item.period}</p>
                  {item.description && <p className="text-muted-foreground mt-3 leading-relaxed">{item.description}</p>}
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
              {certifications.map((cert) => (
                <motion.div
                  key={cert}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:border-primary/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-sm py-1.5 px-3 whitespace-normal">{cert}</Badge>
                </motion.div>
              ))}
            </div>

            <h3 className="text-lg font-bold mt-10 mb-4 flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-primary" />
              Training
            </h3>
            <ul className="space-y-3 text-muted-foreground">
              {training.map((item) => <li key={item} className="leading-relaxed">• {item}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
