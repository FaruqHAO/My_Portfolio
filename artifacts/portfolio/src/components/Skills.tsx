import { motion } from "framer-motion";
import { skills } from "@/lib/cv-data";
import { Code, Database, Layout, Server, Settings, Smartphone } from "lucide-react";
import { Badge } from "./ui/badge";

const iconMap: Record<string, React.ReactNode> = {
  "Frontend": <Layout className="w-5 h-5" />,
  "Backend": <Server className="w-5 h-5" />,
  "Mobile": <Smartphone className="w-5 h-5" />,
  "Cloud & DevOps": <Settings className="w-5 h-5" />,
  "Databases": <Database className="w-5 h-5" />,
  "Tools & Practices": <Code className="w-5 h-5" />,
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
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Skills Matrix</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl text-lg">
            A comprehensive overview of my technical expertise, categorized by domain. 
            Constantly learning and adopting new modern technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {iconMap[skillGroup.category] || <Code className="w-5 h-5" />}
                </div>
                <h3 className="text-xl font-bold">{skillGroup.category}</h3>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground font-medium">Proficiency</span>
                  <span className="text-primary font-bold">{skillGroup.proficiency}%</span>
                </div>
                <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skillGroup.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 + (idx * 0.1) }}
                    className="h-full bg-gradient-to-r from-primary/80 to-primary rounded-full relative"
                  >
                    <div className="absolute top-0 right-0 bottom-0 w-10 bg-white/20 blur-[2px] animate-pulse" />
                  </motion.div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {skillGroup.items.map(item => (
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
