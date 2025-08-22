"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ArcneticPortfolio() {
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [expertiseOpen, setExpertiseOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedExpertise, setSelectedExpertise] = useState<string | null>(
    null
  );
  useEffect(() => {
    // Smooth scroll logic for anchor links
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.closest('a[href^="#"]')) {
        const anchor = target.closest('a[href^="#"]');
        if (anchor && (anchor as HTMLAnchorElement).hash) {
          e.preventDefault();
          const hash = (anchor as HTMLAnchorElement).hash;
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }
        }
      }
    };

    document.addEventListener("click", handleSmoothScroll);
    return () => {
      document.removeEventListener("click", handleSmoothScroll);
    };
  }, []);

  const projects = [
    {
      id: "carepulse",
      title: "Carepulse: A Next-Generation Web App for Healthcare Management",
      category: "Healthcare",
      industry: "Healthcare / Technology",
      expertise: [
        "UI/UX Design",
        "Web App Development",
        "Cloud Architecture",
        "Data Security",
      ],
      description:
        "A comprehensive web application for healthcare providers, featuring patient management, appointment scheduling, and secure data handling.",
      image: "/carepulse.png",
      technologies: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "Tailwind CSS",
        "Vercel",
      ],
      link: "/case-study/carepulse",
    },
    {
      id: "rysunenergy",
      title:
        "RysunEnergy: Powering the Future with a Dynamic WordPress Solar Platform",
      category: "Energy",
      industry: "Renewable Energy",
      expertise: [
        "Web Design",
        "CMS Development",
        "PHP Development",
        "Client Portal",
      ],
      description:
        "A custom WordPress solution for a leading solar company, enabling client engagement and project showcases.",
      image: "/rysun.png",
      technologies: ["WordPress", "PHP", "CodeIgniter", "MySQL", "JavaScript"],
      link: "/case-study/rysunenergy",
    },
    {
      id: "deark",
      title: "Deark: A Digital Showcase for Construction and Architecture",
      category: "Construction",
      industry: "Construction / Architecture",
      expertise: [
        "Web Development",
        "UI/UX Design",
        "CMS Integration",
        "Portfolio Management",
      ],
      description:
        "A bespoke WordPress site for building developers and architects to display portfolios and manage client inquiries.",
      image: "/deark.png",
      technologies: ["WordPress", "PHP", "CodeIgniter", "MySQL", "jQuery"],
      link: "/case-study/deark",
    },
    {
      id: "treetrace",
      title:
        "Tree Trace: Advanced Geo-Data Collection for Environmental Studies",
      category: "Environmental Tech",
      industry: "Environmental Science",
      expertise: [
        "Cloud App Development",
        "Data Visualization",
        "GIS Integration",
        "Supabase Development",
      ],
      description:
        "Cloud application for advanced data collection and geography study of flora, built for industry leaders Hindalco and JB Water Group.",
      image: "/treetrace.png",
      technologies: ["Next.js", "Supabase", "Vercel", "Mapbox", "TypeScript"],
      link: "/case-study/treetrace",
    },
    {
      id: "nexus-iot",
      title: "Nexus IoT: A Scalable Platform for Smart Device Management",
      category: "Technology",
      industry: "Internet of Things (IoT)",
      expertise: [
        "IoT Architecture",
        "Backend Development",
        "Real-Time Data Processing",
        "Dashboard Design",
      ],
      description:
        "A robust IoT platform for real-time device monitoring, data analysis, and automated control systems.",
      image: "/nexus-iot-dashboard.png",
      technologies: ["Python", "Flask", "MQTT", "InfluxDB", "React"],
      link: "/case-study/nexus-iot",
    },
  ];

  // Extract unique industries and expertise from projects
  const allIndustries = [
    ...new Set(projects.map((project) => project.industry)),
  ];
  const allExpertise = [
    ...new Set(projects.flatMap((project) => project.expertise)),
  ];

  // Filter projects based on selected filters
  const filteredProjects = projects.filter((project) => {
    const matchesIndustry =
      !selectedIndustry || project.industry === selectedIndustry;
    const matchesExpertise =
      !selectedExpertise || project.expertise.includes(selectedExpertise);
    return matchesIndustry && matchesExpertise;
  });

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".industries-dropdown")) {
        setIndustriesOpen(false);
      }
      if (!target.closest(".expertise-dropdown")) {
        setExpertiseOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* --- Navigation Bar --- */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-sm z-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-start items-center h-16 sm:h-20">
            <Link
              href="https://arcnetic.com/"
              className="flex items-center space-x-2 sm:space-x-3"
            >
              <Image
                src="/arcnetic-logo.png"
                alt="Arcnetic Logo"
                width={36}
                height={36}
                className="rounded-full w-8 h-8 sm:w-9 sm:h-9"
              />
              <span className="text-xl sm:text-3xl font-medium text-black">
                Arcnetic
              </span>
            </Link>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section
        id="home"
        className="pt-24 sm:pt-32 md:pt-40 pb-5 px-4 sm:px-6 min-h-[35vh]"
      >
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-normal leading-tight text-black mb-4 md:mb-6">
            Elite Software Solutions
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 leading-relaxed">
            Transforming visionary ideas into powerful digital experiences
            through cutting-edge technology, innovative design, and
            uncompromising excellence.
          </p>
        </div>
      </section>

      {/* --- Case Studies Section --- */}
      <section id="projects" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-8 sm:mb-12 md:mb-16 gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-2 text-black font-normal">
                Case Studies
              </h2>
              <p className="text-gray-600">({filteredProjects.length})</p>
            </div>
            <div className="hidden sm:flex gap-2 sm:gap-4 flex-wrap">
              <div className="relative industries-dropdown">
                <Button
                  variant="outline"
                  className="rounded-full px-3 sm:px-4 md:px-6 py-2 border-gray-300 text-black hover:bg-gray-50 bg-transparent text-sm sm:text-base"
                  onClick={() => {
                    setIndustriesOpen(!industriesOpen);
                    setExpertiseOpen(false);
                  }}
                >
                  {selectedIndustry || "Industries"} ↓
                </Button>
                {industriesOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                    <div
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black text-sm border-b border-gray-100"
                      onClick={() => {
                        setSelectedIndustry(null);
                        setIndustriesOpen(false);
                      }}
                    >
                      All Industries
                    </div>
                    {allIndustries.map((industry) => (
                      <div
                        key={industry}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black text-sm"
                        onClick={() => {
                          setSelectedIndustry(industry);
                          setIndustriesOpen(false);
                        }}
                      >
                        {industry}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="relative expertise-dropdown">
                <Button
                  variant="outline"
                  className="rounded-full px-3 sm:px-4 md:px-6 py-2 border-gray-300 text-black hover:bg-gray-50 bg-transparent text-sm sm:text-base"
                  onClick={() => {
                    setExpertiseOpen(!expertiseOpen);
                    setIndustriesOpen(false);
                  }}
                >
                  {selectedExpertise || "Expertise"} ↓
                </Button>
                {expertiseOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                    <div
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black text-sm border-b border-gray-100"
                      onClick={() => {
                        setSelectedExpertise(null);
                        setExpertiseOpen(false);
                      }}
                    >
                      All Expertise
                    </div>
                    {allExpertise.map((expertise) => (
                      <div
                        key={expertise}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-black text-sm"
                        onClick={() => {
                          setSelectedExpertise(expertise);
                          setExpertiseOpen(false);
                        }}
                      >
                        {expertise}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/case-study/${project.id}`}
                  className="group"
                >
                  <div className="hover:opacity-80 transition-opacity">
                    <div className="bg-gray-100 mb-6 sm:mb-8 overflow-hidden rounded-lg">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="w-full h-64 sm:h-72 md:h-80 lg:h-96 object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">
                        {project.category}
                      </p>
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-normal text-black leading-tight group-hover:text-gray-700 transition-colors mb-6 sm:mb-10">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <h3 className="text-xl text-gray-600 mb-4">
                  No matching projects found
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your filters or
                  <button
                    className="text-black underline ml-1"
                    onClick={() => {
                      setSelectedIndustry(null);
                      setSelectedExpertise(null);
                    }}
                  >
                    clear all filters
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section
        id="about"
        className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto text-left">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
            <div className="md:col-span-1">
              <h2 className="text-3xl sm:text-4xl md:text-5xl text-black font-normal leading-tight mb-6 md:mb-0">
                Our Approach to Digital Excellence
              </h2>
            </div>
            <div className="md:col-span-2 space-y-8 sm:space-y-12">
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-widest text-gray-500 mb-3 sm:mb-4">
                  Philosophy
                </p>
                <p className="text-lg sm:text-xl md:text-2xl text-black leading-relaxed font-light">
                  At Arcnetic, we are architects of digital excellence. Our
                  philosophy is rooted in the belief that superior software is
                  born from the convergence of strategic thinking, elegant
                  design, and impeccable engineering.
                </p>
              </div>
              <div>
                <p className="text-xs sm:text-sm uppercase tracking-widest text-gray-500 mb-3 sm:mb-4">
                  Our Team
                </p>
                <p className="text-lg sm:text-xl md:text-2xl text-black leading-relaxed font-light">
                  Our team is a curated collective of industry veterans and
                  passionate innovators, dedicated to pushing the boundaries of
                  technology while maintaining a steadfast commitment to
                  quality, security, and scalability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-left">
          <div className="mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 text-black font-normal">
              Connect With Us
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 max-w-3xl font-light">
              Reach out to our global team to discuss your project and discover
              how we can turn your vision into reality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            {/* Canada Office */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-normal text-black mb-4 sm:mb-6 border-b border-gray-200 pb-3 sm:pb-4">
                Canada
              </h3>
              <div className="space-y-4 sm:space-y-5 text-gray-800 font-light text-base sm:text-lg">
                <p className="flex items-center">
                  <Mail className="mr-3 sm:mr-4 h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span className="break-all">canada@arcnetic.com</span>
                </p>
                <p className="flex items-center">
                  <Phone className="mr-3 sm:mr-4 h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span>+1 (555) 123-4567</span>
                </p>
                <div className="flex items-start">
                  <MapPin className="mr-3 sm:mr-4 h-4 w-4 sm:h-5 sm:w-5 text-gray-500 mt-1 flex-shrink-0" />
                  <div>
                    <p>123 Tech Street</p>
                    <p>Toronto, ON M5V 3A8, Canada</p>
                  </div>
                </div>
              </div>
            </div>

            {/* India Office */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-normal text-black mb-4 sm:mb-6 border-b border-gray-200 pb-3 sm:pb-4">
                India
              </h3>
              <div className="space-y-4 sm:space-y-5 text-gray-800 font-light text-base sm:text-lg">
                <p className="flex items-center">
                  <Mail className="mr-3 sm:mr-4 h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span className="break-all">india@arcnetic.com</span>
                </p>
                <p className="flex items-center">
                  <Phone className="mr-3 sm:mr-4 h-4 w-4 sm:h-5 sm:w-5 text-gray-500 flex-shrink-0" />
                  <span>+91 98765 43210</span>
                </p>
                <div className="flex items-start">
                  <MapPin className="mr-3 sm:mr-4 h-4 w-4 sm:h-5 sm:w-5 text-gray-500 mt-1 flex-shrink-0" />
                  <div>
                    <p>456 Innovation Hub</p>
                    <p>Bangalore, KA 560001, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 sm:gap-8">
          {/* Left Side: Logo and Name */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Image
              src="/arcnetic-logo.png"
              alt="Arcnetic Logo"
              width={28}
              height={28}
              className="rounded-full w-6 h-6 sm:w-7 sm:h-7"
            />
            <span className="text-base sm:text-lg text-black font-medium">
              Arcnetic
            </span>
          </div>
          {/* Right Side: Copyright */}
          <p className="text-gray-600 text-xs sm:text-sm text-left md:text-right">
            © 2025 Arcnetic. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
