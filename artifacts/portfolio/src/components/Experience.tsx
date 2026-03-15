import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences } from "@/lib/cv-data";
import { Badge } from "./ui/badge";
import { Briefcase, ChevronDown, Calendar, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(experiences[0].id);

  return (
    <section id="experience" className="py-24 bg-secondary/20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Work Experience</h2>
          <div className="h-1 w-20 bg-primary rounded-full mx-auto" />
        </motion.div>

        <div className="relative border-l-2 border-border ml-4 md:ml-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="mb-8 pl-8 relative"
            >
              {/* Timeline dot */}
              <div className="absolute w-4 h-4 bg-primary rounded-full -left-[9px] top-6 ring-4 ring-background" />

              <div 
                className={cn(
                  "bg-card rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden",
                  expandedId === exp.id ? "border-primary/50 shadow-lg shadow-primary/5" : "border-border hover:border-primary/30"
                )}
                onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
              >
                <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Briefcase className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground">{exp.title}</h3>
                        <p className="text-lg text-primary font-medium">{exp.company}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-4 mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-2 md:mt-0">
                    <div className="hidden md:flex flex-wrap justify-end gap-2 max-w-[250px]">
                      {exp.tech.slice(0, 3).map(t => (
                        <Badge key={t} variant="secondary" className="text-[10px]">{t}</Badge>
                      ))}
                      {exp.tech.length > 3 && (
                        <Badge variant="outline" className="text-[10px]">+{exp.tech.length - 3}</Badge>
                      )}
                    </div>
                    <ChevronDown className={cn(
                      "w-6 h-6 text-muted-foreground transition-transform duration-300 ml-auto",
                      expandedId === exp.id ? "rotate-180 text-primary" : ""
                    )} />
                  </div>
                </div>

                <AnimatePresence>
                  {expandedId === exp.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-8 pb-8 pt-0 border-t border-border mt-2">
                        <ul className="space-y-3 mt-6">
                          {exp.bullets.map((bullet, i) => (
                            <li key={i} className="flex items-start gap-3 text-muted-foreground">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                              <span className="leading-relaxed">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <div className="mt-8">
                          <p className="text-sm font-semibold text-foreground mb-3">Technologies Used:</p>
                          <div className="flex flex-wrap gap-2">
                            {exp.tech.map(t => (
                              <Badge key={t} variant="default" className="bg-primary/10 hover:bg-primary/20">{t}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
