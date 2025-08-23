"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "@/lib/caseStudyData";

// Type definitions for the case study data
interface InfoItem {
  icon: React.ElementType;
  title: string;
  description: string;
}

interface CaseStudy {
  title: string;
  industry: string;
  heroImage: string;
  tagline: string;
  services: string[];
  description: string;
  objectivesIntro?: string;
  objectives?: InfoItem[];
  challengesIntro?: string;
  challenges?: InfoItem[];
  resultsIntro?: string;
  results?: InfoItem[];
  conclusion?: string;
  language: string;
  timescale: string;
  system: string;
  images?: string[]; // Optional array of additional images for gallery
}

// A helper component for the info card sections
const InfoCard = ({ icon: Icon, title, description }: InfoItem) => (
  <div>
    <div className="flex justify-start mb-4">
      <div className="bg-gray-100 p-3 rounded-full">
        <Icon className="h-6 w-6 text-black" />
      </div>
    </div>
    <h3 className="text-lg font-medium text-black mb-2">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
  </div>
);

export default function CaseStudyPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // Type assertion for the case study data
  const caseStudy = (caseStudies as Record<string, CaseStudy>)[id];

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

  const hasContent = (arr: any[] | undefined) =>
    Array.isArray(arr) && arr.length > 0;

  return (
    <div className="min-h-screen bg-white text-black font-sans">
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

      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center text-white pt-20">
        <div className="absolute inset-0 bg-black">
          <Image
            src={caseStudy.heroImage || "/placeholder.svg"}
            alt={caseStudy.title}
            fill
            className="object-cover opacity-50"
          />
        </div>
        <div className="relative z-10 text-left px-4">
          <p className="text-sm sm:text-base uppercase tracking-widest mb-4">
            {caseStudy.industry}
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium leading-tight max-w-4xl">
            {caseStudy.title}
          </h1>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-1">
            <h2 className="text-xl font-medium text-black mb-4">
              Services Provided
            </h2>
            <div className="flex flex-wrap gap-2">
              {caseStudy.services.map((service: string, index: number) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="rounded-full text-md font-light bg-gray-100 text-gray-800"
                >
                  {service}
                </Badge>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            {/* DYNAMIC TAGLINE IS USED HERE */}
            <h2 className="text-4xl font-normal text-black mb-6">
              {caseStudy.tagline}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {caseStudy.description}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-gray-200 pt-6">
              <div>
                <p className="font-medium text-sm text-black">Stack</p>
                <p className="text-sm text-gray-600">{caseStudy.system}</p>
              </div>
              <div>
                <p className="font-medium text-sm text-black">Timescale</p>
                <p className="text-sm text-gray-600">{caseStudy.timescale}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {hasContent(caseStudy.objectives) && (
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto text-left">
            <h2 className="text-4xl font-normal text-black mb-4">Objectives</h2>
            {caseStudy.objectivesIntro && (
              <p className="text-lg text-gray-700 leading-relaxed mb-12 max-w-4xl">
                {caseStudy.objectivesIntro}
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
              {caseStudy.objectives?.map((item: InfoItem, index: number) => (
                <InfoCard key={index} {...item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {hasContent(caseStudy.challenges) && (
        <section className="py-16 sm:py-24 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto text-left">
            <h2 className="text-4xl font-normal text-black mb-4">Challenges</h2>
            {caseStudy.challengesIntro && (
              <p className="text-lg text-gray-700 leading-relaxed mb-12 max-w-4xl">
                {caseStudy.challengesIntro}
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
              {caseStudy.challenges?.map((item: InfoItem, index: number) => (
                <InfoCard key={index} {...item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {hasContent(caseStudy.images) &&
        caseStudy.images &&
        caseStudy.images.length >= 3 && (
          <section className="py-16 sm:py-24 px-4 sm:px-6 bg-gray-50">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-4xl font-normal text-black mb-12 text-left">
                Project Gallery
              </h2>
              <div className="grid grid-cols-1 grid-rows-2 md:grid-cols-3 md:grid-rows-2 gap-8 h-[600px]">
                <div className="md:col-span-2 md:row-span-2 overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src={caseStudy.images[0] || "/placeholder.svg"}
                    alt={`${caseStudy.title} - Featured Image`}
                    width={1200}
                    height={800}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="md:col-span-1 overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src={caseStudy.images[1] || "/placeholder.svg"}
                    alt={`${caseStudy.title} - Image 2`}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="md:col-span-1 overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src={caseStudy.images[2] || "/placeholder.svg"}
                    alt={`${caseStudy.title} - Image 3`}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </section>
        )}

      {hasContent(caseStudy.results) && (
        <section className="py-16 sm:py-24 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto text-left">
            <h2 className="text-4xl font-normal text-black mb-4">
              Key Results
            </h2>
            {/* NEW RESULTS INTRO IS USED HERE */}
            {caseStudy.resultsIntro && (
              <p className="text-lg text-gray-700 leading-relaxed mb-12 max-w-4xl">
                {caseStudy.resultsIntro}
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
              {caseStudy.results?.map((item: InfoItem, index: number) => (
                <InfoCard key={index} {...item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {caseStudy.conclusion && (
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-gray-50">
          <div className="max-w-7xl mx-auto text-left">
            <h2 className="text-4xl font-normal text-black mb-6">Conclusion</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {caseStudy.conclusion}
            </p>
          </div>
        </section>
      )}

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
