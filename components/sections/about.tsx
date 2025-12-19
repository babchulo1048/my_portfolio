"use client";

import { Code, Smartphone, Server, Zap, Brain } from "lucide-react";

export default function About() {
  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Next.js & Frontend Architecture",
      description:
        "Developing high-performance, SEO-friendly web applications and complex administrative dashboards using Next.js and Tailwind CSS.",
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI & Computer Vision",
      description:
        "Engineering recommendation systems, real-time object detection, and behavior-based risk models.",
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: "Full-Stack Integration",
      description:
        "Seamlessly connecting modern frontends with robust backends using Node.js, Laravel, and RESTful APIs.",
    },
  ];

  const stats = [
    {
      number: "3+",
      label: "Projects Completed",
      icon: <Zap className="w-6 h-6" />,
    },
    {
      number: "98%",
      label: "Client Satisfaction",
      icon: <Smartphone className="w-6 h-6" />,
    },
    {
      number: "2+",
      label: "Years Experience",
      icon: <Code className="w-6 h-6" />,
    },
  ];

  return (
    <section id="about" className="section-padding bg-slate-800/30">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Services */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold mb-8">What I Do</h2>
            {services.map((service, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 group animate-in slide-in-from-left duration-700"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative">
                  <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center text-orange-400 group-hover:bg-orange-400 group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </div>
                  {index < services.length - 1 && (
                    <div className="absolute top-12 left-6 w-0.5 h-16 bg-gradient-to-b from-orange-400 to-transparent"></div>
                  )}
                  <div className="absolute top-4 left-4 w-4 h-4 bg-orange-400 rounded-full animate-pulse"></div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-orange-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* About Content */}
          <div className="space-y-8 animate-in slide-in-from-right duration-700">
            <h2 className="text-4xl font-bold">About Me</h2>
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                As a developer focused on{" "}
                <strong>Next.js and modern JavaScript ecosystems</strong>, I
                specialize in engineering sophisticated, data-driven dashboards
                that transform complex datasets into intuitive, high-performance
                user interfaces. My work involves crafting centralized
                administrative panels and multi-functional platforms where I
                manage everything from real-time data visualization on the
                frontend to secure logic and integration on the backend.
              </p>

              <p>
                My expertise extends to <strong>AI and Computer Vision</strong>,
                where I have developed real-time detection systems for security
                monitoring and predictive models for behavior analysis. By
                combining Next.js with powerful backend tools like Python and
                Node.js, I build intelligent architectures that bridge the gap
                between complex data processing and seamless user experiences.
              </p>

              <p>
                I thrive on solving complex problems, whether it's optimizing
                Docker-based CI/CD pipelines or integrating secure financial
                processing flows. I am committed to delivering clean,
                maintainable code that balances technical rigor with a smooth,
                responsive user experience.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 group cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-center mb-3 text-orange-400 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold mb-2 gradient-text">
                    {stat.number}
                  </div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
