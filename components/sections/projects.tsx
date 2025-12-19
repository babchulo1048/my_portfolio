"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ExternalLink,
  Github,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  images: string[];
  github: string;
  category: string;
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [filter, setFilter] = useState("all");

  const projects: Project[] = [
    {
      id: 1,
      title: "Cross-Border Remittance System",
      description:
        "Ongoing remittance platform with Bank of Abyssinia integration",
      longDescription:
        "A secure financial platform facilitating cross-border money transfers. I am currently handling both frontend and backend development, focusing on the integration with Bank of Abyssinia for seamless local settlements. The system includes multi-currency support, real-time transaction tracking, and high-security authentication protocols to ensure safe and reliable money movement.",
      tech: ["Next.js", "Spring Boot", "MySQL", "Bank API", "JWT"],
      images: [
        "/remit/remit.png?height=400&width=600&text=Remittance+Dashboard",
        // "/remit/r2.png?height=400&width=600&text=Transaction+Flow",
      ],
      github: "",
      category: "fullstack",
    },
    {
      id: 2,
      title: "AI Shoplifting Detection System",
      description: "Real-time Computer Vision solution for a Swedish client",
      longDescription:
        "An advanced security solution developed for a client in Sweden. This project utilizes Computer Vision to detect and track individuals in video footage to identify suspicious behavior. I built the early logic for behavior-based risk assessment and delivered a real-time detection demo with risk scoring. It bridges high-performance backend AI models with an intuitive monitoring interface.",
      tech: ["Python", "Computer Vision", "React", "Docker", "Risk Scoring"],
      images: [
        "/cv/shoplifting1.png?height=400&width=600&text=Detection+Interface",
      ],
      github: "",
      category: "ai",
    },
    {
      id: 3,
      title: "NahuPay Merchant Platform",
      description: "Secure platform for merchant transaction management",
      longDescription:
        "An advanced merchant platform built to offer seamless transaction management, payment processing, and real-time financial tracking. Key features include multi-bank API integrations, wallet service support, and a comprehensive dashboard for monitoring sales and payouts. Designed to empower businesses to optimize their financial operations with ease.",
      tech: ["React", "MySQL", "Node.js", "JWT", "Postman"],
      images: [
        "/merchant/N1.png?height=400&width=600&text=Admin+Dashboard",
        "/merchant/N2.png?height=400&width=600&text=Merchant+Portal",
      ],
      github: "",
      category: "frontend",
    },
    {
      id: 4,
      title: "Payment Processor Documentation",
      description: "Developer documentation portal and SDK references",
      longDescription:
        "A complete documentation portal for the Nahu Payment Processor. It provides API references, authentication guides, and SDK samples for multiple languages. It features a testing sandbox and quick-start tutorials to help developers integrate secure payment services into mobile and web applications efficiently.",
      tech: ["Markdown", "Docusaurus", "GitHub", "API Docs"],
      images: [
        "/documentation/d1.png?height=400&width=600&text=API+Overview",
        "/documentation/d2.png?height=400&width=600&text=SDK+Tutorials",
      ],
      github: "",
      category: "documentation",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "fullstack", label: "Full Stack" },
    { id: "frontend", label: "Frontend" },
    { id: "ai", label: "AI" },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  const openProjectModal = (project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) =>
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <section id="projects" className="section-padding">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">My Projects</h2>
          <div className="w-12 h-1 bg-orange-400 mx-auto mb-8"></div>
          <p className="text-slate-300 max-w-2xl mx-auto">
            A selection of my professional work, ranging from intelligent AI
            systems to secure financial platforms and developer tools.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={filter === category.id ? "default" : "outline"}
              className={`${
                filter === category.id
                  ? "bg-orange-500 hover:bg-orange-600 rounded-xl"
                  : "border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white rounded-xl"
              } transition-all duration-300`}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className="bg-slate-800 border-slate-700 rounded-xl overflow-hidden group hover:border-orange-400 hover:shadow-lg hover:shadow-orange-400/20 transition-all duration-300 cursor-pointer animate-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => openProjectModal(project)}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={project.images[0] || "/placeholder.svg"}
                  alt={project.title}
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    size="sm"
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    View Details
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-300 mb-4 line-clamp-2 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className="bg-slate-700 text-orange-300 font-medium border border-slate-600"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.tech.length > 3 && (
                    <Badge
                      variant="secondary"
                      className="bg-slate-700 text-slate-400"
                    >
                      +{project.tech.length - 3}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-slate-800 rounded-xl max-w-6xl w-full max-h-[95vh] overflow-y-auto border border-slate-700">
              <div className="sticky top-0 bg-slate-800 border-b border-slate-700 p-4 flex justify-between items-center z-10">
                <h3 className="text-2xl font-bold text-white">
                  {selectedProject.title}
                </h3>
                <Button variant="ghost" size="sm" onClick={closeProjectModal}>
                  <X className="w-6 h-6" />
                </Button>
              </div>

              <div className="p-6">
                {/* Image Gallery */}
                <div className="relative mb-6">
                  <div className="relative h-auto min-h-[300px] max-h-[500px] rounded-xl overflow-hidden border border-slate-700 bg-slate-900 flex items-center justify-center p-4">
                    <Image
                      src={
                        selectedProject.images[currentImageIndex] ||
                        "/placeholder.svg"
                      }
                      alt={`${selectedProject.title} - Image ${
                        currentImageIndex + 1
                      }`}
                      width={800}
                      height={600}
                      className="w-full h-auto object-contain rounded-lg"
                      style={{ maxHeight: "70vh" }}
                    />
                    {selectedProject.images.length > 1 && (
                      <>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            prevImage();
                          }}
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white"
                          onClick={(e) => {
                            e.stopPropagation();
                            nextImage();
                          }}
                        >
                          <ChevronRight className="w-6 h-6" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-bold mb-2 text-white">
                      Project Overview
                    </h4>
                    <p className="text-slate-200 leading-relaxed">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold mb-3 text-white">Stack</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tech.map((tech, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="bg-slate-700 text-orange-300 font-medium border border-slate-600"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <Button
                      variant="outline"
                      className="border-orange-400 text-orange-400 hover:bg-orange-400 hover:text-white"
                      onClick={() =>
                        window.open(selectedProject.github, "_blank")
                      }
                    >
                      <Github className="w-4 h-4 mr-2" />
                      View Project
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
