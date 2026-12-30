import { motion } from "framer-motion";
import { skills } from "@/lib/cv-data";
import { Code, Database, Layout, Server, Settings, ShieldCheck } from "lucide-react";
import { Badge } from "./ui/badge";

const iconMap: Record<string, React.ReactNode> = {
  ".NET & Backend": <Server className="w-5 h-5" />,
  "Frontend": <Layout className="w-5 h-5" />,
  "SQL & Data": <Database className="w-5 h-5" />,
  "Azure & DevOps": <Settings className="w-5 h-5" />,
  "Security & Integration": <ShieldCheck className="w-5 h-5" />,
  "Practices": <Code className="w-5 h-5" />,
};

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Technical Skills</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl text-lg">
            Technologies and engineering practices drawn from my professional work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {iconMap[skillGroup.category] || <Code className="w-5 h-5" />}
                </div>
                <h3 className="text-xl font-bold">{skillGroup.category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map((item) => (
                  <Badge key={item} variant="outline" className="bg-background">
                    {item}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
