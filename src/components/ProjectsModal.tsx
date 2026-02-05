"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  icon: string;
}

const projects: Project[] = [
  {
    title: "CI/CD Pipeline with GitHub Actions + AWS",
    description: "Automated deployment pipeline with staging and production environments, including automated testing and rollback capabilities.",
    tech: ["GitHub Actions", "AWS ECS", "Docker", "Terraform"],
    icon: "🚀",
  },
  {
    title: "Kubernetes Cluster Monitoring",
    description: "Complete observability stack with Prometheus, Grafana, and custom alerting rules for production Kubernetes clusters.",
    tech: ["Kubernetes", "Prometheus", "Grafana", "Helm"],
    icon: "☸️",
  },
  {
    title: "Dockerized Cloud Deployments",
    description: "Containerized microservices architecture with auto-scaling, load balancing, and zero-downtime deployments.",
    tech: ["Docker", "AWS ECS", "ALB", "CloudWatch"],
    icon: "🐳",
  },
  {
    title: "Infrastructure as Code Framework",
    description: "Reusable Terraform modules for provisioning complete AWS environments with security best practices.",
    tech: ["Terraform", "AWS", "Python", "Ansible"],
    icon: "🏗️",
  },
];

interface ProjectsModalProps {
  isOpen: boolean;
  close: () => void;
}

export function ProjectsModal({ isOpen, close }: ProjectsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-2xl w-[800px] max-w-[90vw] max-h-[80vh] overflow-y-auto border border-gray-800 shadow-2xl"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white">Projects</h2>
              <button
                onClick={close}
                className="p-2 rounded-full hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="grid gap-4">
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-5 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-colors group"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{project.icon}</span>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white group-hover:text-orange-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-gray-400 mt-2">{project.description}</p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-gray-900 text-orange-400 text-sm rounded-full border border-gray-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors">
                        <Github className="w-4 h-4 text-gray-300" />
                      </button>
                      <button className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors">
                        <ExternalLink className="w-4 h-4 text-gray-300" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <button
              onClick={close}
              className="mt-8 w-full py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectsModal;
