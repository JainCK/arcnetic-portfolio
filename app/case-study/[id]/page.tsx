"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ExternalLink,
  Calendar,
  Code,
  Settings,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const caseStudies = {
  carepulse: {
    title: "Carepulse: A Next-Generation Web App for Healthcare Management",
    industry: "Healthcare / Technology",
    heroImage: "/carepulse.png",
    services: [
      "UI/UX Design",
      "Web App Development",
      "Cloud Architecture",
      "Data Security",
    ],
    description:
      "Arcnetic developed Carepulse, a secure and intuitive web application to streamline patient management, scheduling, and electronic health records for modern healthcare institutions.",
    language: "Next.js / TypeScript / PostgreSQL / Tailwind CSS / Vercel",
    timescale: "18 Weeks",
    system: "Next.js",
    liveUrl: "https://carepulse-demo.arcnetic.com",
    images: [
      "/carepulse-dashboard.png",
      "/carepulse-patient-portal.png",
      "/carepulse-admin-panel.png",
    ],
  },
  rysunenergy: {
    title:
      "RysunEnergy: Powering the Future with a Dynamic WordPress Solar Platform",
    industry: "Renewable Energy",
    heroImage: "/rysun.png",
    services: [
      "Web Design",
      "CMS Development",
      "PHP Development",
      "Client Portal",
    ],
    description:
      "We created a powerful and visually engaging WordPress platform for RysunEnergy, a leading solar company, helping them connect with customers and showcase their impact in the renewable energy sector.",
    language: "WordPress / PHP / CodeIgniter / MySQL / JavaScript",
    timescale: "8 Weeks",
    system: "WordPress",
    liveUrl: "https://rysunenergy-demo.arcnetic.com",
    images: [
      "/rysunenergy-website.png",
      "/rysunenergy-project-gallery.png",
      "/rysunenergy-contact-form.png",
    ],
  },
  deark: {
    title: "Deark: A Digital Showcase for Construction and Architecture",
    industry: "Construction / Architecture",
    heroImage: "/deark.png",
    services: [
      "Web Development",
      "UI/UX Design",
      "CMS Integration",
      "Portfolio Management",
    ],
    description:
      "For Deark, we designed and developed a bespoke WordPress site that serves as a stunning digital portfolio for building developers and architects, emphasizing visual storytelling and project details.",
    language: "WordPress / PHP / CodeIgniter / MySQL / jQuery",
    timescale: "9 Weeks",
    system: "WordPress",
    liveUrl: "https://deark-demo.arcnetic.com",
    images: [
      "/deark-portfolio.png",
      "/deark-project-detail.png",
      "/deark-mobile-view.png",
    ],
  },
  treetrace: {
    title: "Tree Trace: Advanced Geo-Data Collection for Environmental Studies",
    industry: "Environmental Science / GIS",
    heroImage: "/treetrace.png",
    services: [
      "Cloud App Development",
      "Data Visualization",
      "GIS Integration",
      "Supabase Development",
    ],
    description:
      "Built for industry leaders Hindalco and JB Water Group, Tree Trace is a cutting-edge cloud application for advanced data collection and geographic study of plants and trees, featuring an interactive map interface.",
    language: "Next.js / Supabase / Vercel / Mapbox / TypeScript",
    timescale: "22 Weeks",
    system: "Next.js",
    liveUrl: "https://treetrace-demo.arcnetic.com",
    images: [
      "/treetrace.png",
      "/treetrace-data-entry-form.png",
      "/treetrace-analytics-dashboard.png",
    ],
  },
  "nexus-iot": {
    title: "Nexus IoT: A Scalable Platform for Smart Device Management",
    industry: "Internet of Things (IoT)",
    heroImage: "/nexus-iot-dashboard.png",
    services: [
      "IoT Architecture",
      "Backend Development",
      "Real-Time Data Processing",
      "Dashboard Design",
    ],
    description:
      "Nexus IoT is a robust and scalable platform for managing and monitoring smart devices in real-time. It features a comprehensive dashboard for data analysis, device control, and automated alert systems.",
    language: "Python / Flask / MQTT / InfluxDB / React",
    timescale: "25 Weeks",
    system: "Python / React",
    liveUrl: "https://nexus-iot-demo.arcnetic.com",
    images: [
      "/nexus-iot-dashboard.png",
      "/nexus-iot-device-list.png",
      "/nexus-iot-alert-system.png",
    ],
  },
};

export default function CaseStudyPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const caseStudy = caseStudies[id as keyof typeof caseStudies];

  if (!caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black px-4">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-normal mb-4">
            Case Study Not Found
          </h1>
          <Button
            onClick={() => router.push("/")}
            variant="outline"
            className="rounded-full px-4 py-2 text-sm sm:text-base"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Portfolio
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-sm z-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center h-16 sm:h-20">
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
              <Image
                src="/arcnetic-logo.png"
                alt="Arcnetic Logo"
                width={36}
                height={36}
                className="rounded-full w-8 h-8 sm:w-9 sm:h-9"
              />
              <span className="text-xl sm:text-2xl font-medium text-black">
                Arcnetic
              </span>
            </Link>
            <Button
              variant="ghost"
              onClick={() => router.push("/")}
              className="text-black hover:text-gray-700 text-sm sm:text-base px-2 sm:px-4"
            >
              <ArrowLeft className="mr-1 sm:mr-2 h-4 w-4" />
              <span className="hidden sm:inline">Back to Portfolio</span>
              <span className="sm:hidden">Back</span>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">
            {caseStudy.industry}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal text-black leading-tight mb-6 sm:mb-8">
            {caseStudy.title}
          </h1>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {caseStudy.services.map((service, index) => (
              <Badge
                key={index}
                variant="outline"
                className="rounded-full border-gray-300 text-gray-700 bg-gray-50 px-3 sm:px-4 py-1 text-xs sm:text-sm"
              >
                {service}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="px-4 sm:px-6 mb-12 sm:mb-16">
        <div className="max-w-7xl mx-auto">
          <Image
            src={caseStudy.heroImage || "/placeholder.svg"}
            alt={caseStudy.title}
            width={1200}
            height={675}
            className="w-full h-auto rounded-lg shadow-md"
          />
        </div>
      </section>

      {/* Project Details */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 md:gap-16">
          <div className="md:col-span-2">
            <h2 className="text-2xl sm:text-3xl font-normal text-black mb-4 sm:mb-6">
              About the Project
            </h2>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
              {caseStudy.description}
            </p>
          </div>
          <div className="space-y-6 sm:space-y-8 mt-6 md:mt-0">
            <div className="flex items-start space-x-3 sm:space-x-4 text-black">
              <Code className="h-5 w-5 sm:h-6 sm:w-6 text-gray-500 mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm sm:text-base">
                  Language & Stack
                </p>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {caseStudy.language}
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 sm:space-x-4 text-black">
              <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-gray-500 mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm sm:text-base">Timescale</p>
                <p className="text-xs sm:text-sm text-gray-600">
                  {caseStudy.timescale}
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 sm:space-x-4 text-black">
              <Settings className="h-5 w-5 sm:h-6 sm:w-6 text-gray-500 mt-1 flex-shrink-0" />
              <div>
                <p className="font-medium text-sm sm:text-base">System</p>
                <p className="text-xs sm:text-sm text-gray-600">
                  {caseStudy.system}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Images */}
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-normal text-black mb-8 sm:mb-12">
            Project Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {caseStudy.images.map((image, index) => (
              <div key={index} className="overflow-hidden rounded-lg shadow-md">
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${caseStudy.title} - Image ${index + 1}`}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 border-t border-gray-200 bg-gray-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 sm:gap-8">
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
          <p className="text-gray-600 text-xs sm:text-sm text-left md:text-right">
            © 2025 Arcnetic. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
