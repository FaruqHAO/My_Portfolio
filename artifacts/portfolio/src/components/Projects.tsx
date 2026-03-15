import { motion } from "framer-motion";
import { projects } from "@/lib/cv-data";
import { Badge } from "./ui/badge";
import { ExternalLink, Github, Globe, Smartphone } from "lucide-react";

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Featured Projects</h2>
          <div className="h-1 w-20 bg-primary rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl text-lg">
            A selection of applications and platforms I've built. Add your live URLs and GitHub links to each project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {project.type === "mobile" ? (
                      <Smartphone className="w-5 h-5" />
                    ) : (
                      <Globe className="w-5 h-5" />
                    )}
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {project.type === "mobile" ? "Mobile App" : "Web App"}
                  </Badge>
                </div>

                {/* Links */}
                <div className="flex items-center gap-2">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg hover:bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors"
                      title="View source code"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  ) : (
                    <div className="p-2 rounded-lg text-muted-foreground/30 cursor-default" title="No GitHub link yet">
                      <Github className="w-5 h-5" />
                    </div>
                  )}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg hover:bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors"
                      title="View live project"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  ) : (
                    <div className="p-2 rounded-lg text-muted-foreground/30 cursor-default" title="No live link yet">
                      <ExternalLink className="w-5 h-5" />
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6 flex-1">{project.description}</p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Badge key={t} variant="secondary" className="text-xs">
                    {t}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-10 italic"
        >
          To add your live URLs and GitHub links, update the <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded">projects</code> array in <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded">src/lib/cv-data.ts</code>
        </motion.p>
      </div>
    </section>
  );
}
