import { motion } from "framer-motion";
import { personalInfo } from "@/lib/cv-data";
import { Terminal, Cpu, Layout } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: <Terminal className="w-6 h-6 text-primary" />,
      title: "Clean Code",
      desc: "Writing maintainable, scalable, and well-documented software.",
    },
    {
      icon: <Cpu className="w-6 h-6 text-primary" />,
      title: "Full-Cycle",
      desc: "Adept at delivering solutions from architecture to deployment.",
    },
    {
      icon: <Layout className="w-6 h-6 text-primary" />,
      title: "User-Centric",
      desc: "Focusing on secure, responsive, and intuitive application design.",
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">About Me</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass rounded-3xl p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 group-hover:bg-primary/20 transition-colors duration-700" />
              <p className="text-lg text-foreground/90 leading-relaxed relative z-10">
                {personalInfo.summary}
              </p>
            </div>
          </motion.div>

          <div className="grid gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-2xl bg-secondary/30 border border-border hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
