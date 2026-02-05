export interface Project {
  title: string;
  description: string;
  tech: string[];
  icon: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Skill {
  name: string;
  icon: string;
  category: "cloud" | "devops" | "container" | "monitoring";
}

export const portfolioData = {
  name: "Sai Kumar",
  title: "DevOps & Cloud Engineer",
  email: "saikumar@example.com",
  linkedin: "https://linkedin.com/in/saikumar",
  github: "https://github.com/saikumar",
  location: "Open to Remote Work",

  about: `I'm a passionate DevOps & AWS Engineer with expertise in building scalable cloud infrastructure,
    automating deployment pipelines, and optimizing system reliability. I believe in automating everything
    possible and building infrastructure that scales seamlessly with business needs.`,

  skills: [
    { name: "AWS", icon: "☁️", category: "cloud" as const },
    { name: "Azure", icon: "🌐", category: "cloud" as const },
    { name: "GCP", icon: "🔷", category: "cloud" as const },
    { name: "Docker", icon: "🐳", category: "container" as const },
    { name: "Kubernetes", icon: "☸️", category: "container" as const },
    { name: "Terraform", icon: "🏗️", category: "devops" as const },
    { name: "Ansible", icon: "🔧", category: "devops" as const },
    { name: "Jenkins", icon: "🔨", category: "devops" as const },
    { name: "GitHub Actions", icon: "🚀", category: "devops" as const },
    { name: "Prometheus", icon: "📊", category: "monitoring" as const },
    { name: "Grafana", icon: "📈", category: "monitoring" as const },
    { name: "ELK Stack", icon: "🔍", category: "monitoring" as const },
  ],

  projects: [
    {
      title: "CI/CD Pipeline with GitHub Actions + AWS",
      description: "Automated deployment pipeline with staging and production environments, including automated testing and rollback capabilities.",
      tech: ["GitHub Actions", "AWS ECS", "Docker", "Terraform"],
      icon: "🚀",
      githubUrl: "https://github.com/saikumar/cicd-pipeline",
    },
    {
      title: "Kubernetes Cluster Monitoring",
      description: "Complete observability stack with Prometheus, Grafana, and custom alerting rules for production Kubernetes clusters.",
      tech: ["Kubernetes", "Prometheus", "Grafana", "Helm"],
      icon: "☸️",
      githubUrl: "https://github.com/saikumar/k8s-monitoring",
    },
    {
      title: "Dockerized Cloud Deployments",
      description: "Containerized microservices architecture with auto-scaling, load balancing, and zero-downtime deployments.",
      tech: ["Docker", "AWS ECS", "ALB", "CloudWatch"],
      icon: "🐳",
      githubUrl: "https://github.com/saikumar/docker-cloud",
    },
    {
      title: "Infrastructure as Code Framework",
      description: "Reusable Terraform modules for provisioning complete AWS environments with security best practices.",
      tech: ["Terraform", "AWS", "Python", "Ansible"],
      icon: "🏗️",
      githubUrl: "https://github.com/saikumar/iac-framework",
    },
  ] as Project[],
};

export default portfolioData;
