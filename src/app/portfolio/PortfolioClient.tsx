'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { urlFor } from '@/lib/sanity';
import { caseStudies } from '@/lib/ids/content';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Fallback: only real, publicly linked IDS projects (see src/lib/ids/content.ts).
const fallbackProjects = caseStudies.map((cs) => ({
  title: cs.client,
  category: cs.slug === 'premium-properties' ? 'Digital Marketing' : cs.slug === 'affordable-gadgets' ? 'E-commerce' : 'Web Development',
  industry: cs.industry,
  description: cs.summary,
  technologies: cs.technology,
  gradient: 'from-[#0A2540] to-[#2563EB]',
  slug: cs.slug,
  imageSrc: cs.image,
  link: cs.liveUrl,
}));

const categoryGradients: Record<string, string> = {
  'Web Development': 'from-[#F15924] to-[#FF4924]',
  'Business Software': 'from-[#2563EB] to-[#60a5fa]',
  'AI Automation': 'from-[#0A2540] to-[#0F172A]',
  'E-commerce': 'from-[#F15924] to-[#FF4924]',
  'Digital Marketing': 'from-[#10B981] to-[#34D399]',
};

const categories = ['All', 'Web Development', 'Business Software', 'AI Automation', 'E-commerce', 'Digital Marketing'];

interface Project {
  _id?: string;
  title: string;
  slug?: { current: string };
  client?: string;
  image?: unknown;
  category?: string;
  description?: string;
  results?: string[];
  technologies?: string[];
  link?: string;
  featured?: boolean;
}

interface PortfolioClientProps {
  projects: Project[];
}

export default function PortfolioClient({ projects: sanityProjects }: PortfolioClientProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  // Transform Sanity projects to match the expected format, or use fallback
  const projects = sanityProjects.length > 0 ? sanityProjects.map(project => ({
    title: project.title,
    category: project.category || 'Web Development',
    industry: project.client || 'Technology',
    description: project.description || '',
    // Result claims are not shown until verified; see case study pages.
    technologies: project.technologies || [],
    gradient: categoryGradients[project.category || 'Web Development'] || 'from-[#0A2540] to-[#0F172A]',
    slug: project.slug?.current,
    imageSrc: project.image ? urlFor(project.image).width(1200).url() : undefined,
    link: project.link
  })) : fallbackProjects;

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-32" style={{ backgroundImage: 'url(/hero1.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2540]/90 via-[#0A2540]/85 to-[#0F172A]/90" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#F15924]/20 rounded-full blur-3xl pulse-glow" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-block text-[#F15924] font-semibold mb-4">OUR WORK</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Projects That{' '}
              <span className="text-gradient-orange">Drive Results</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Explore our portfolio of successful projects across various industries 
              and see how we&apos;ve helped businesses transform digitally.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  activeCategory === category 
                    ? 'bg-[#F15924] text-white' 
                    : 'bg-[#F8FAFC] text-gray-600 hover:bg-[#F15924]/10 hover:text-[#F15924]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover group"
              >
                <Link href={project.slug ? `/portfolio/${project.slug}` : project.link || '#'} className={`block h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  {project.imageSrc && (
                    <Image src={project.imageSrc} alt={`${project.title} website`} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50">
                    <span className="bg-white text-[#1E293B] px-6 py-2 rounded-lg font-semibold flex items-center gap-2">
                      View Case Study <ExternalLink size={16} />
                    </span>
                  </div>
                </Link>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold text-[#F15924] bg-[#F15924]/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <span className="text-xs text-gray-500">{project.industry}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#1E293B] mb-3 group-hover:text-[#F15924] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {project.description}
                  </p>
                  {project.technologies.length > 0 && (
                    <div className="border-t pt-4">
                      <p className="text-xs font-semibold text-gray-500 mb-2">TECHNOLOGY</p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((t) => (
                          <span key={t} className="text-xs text-gray-600 bg-[#F8FAFC] px-2.5 py-1 rounded-full">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Case Study Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#0A2540] to-[#0F172A] rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-16">
                <span className="inline-block bg-[#F15924] text-white text-sm font-bold px-4 py-1 rounded-full mb-6">
                  FEATURED CASE STUDY
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Premium Properties: Digital Visibility and Lead Management
                </h2>
                <p className="text-gray-300 mb-8">
                  A comprehensive digital transformation that revolutionized how 
                  this real estate company generates and manages leads through 
                  AI-powered automation and strategic digital marketing.
                </p>
                <p className="text-sm text-gray-400 mb-8">
                  Outcome figures will be published once they are measured against a documented baseline and confirmed with the client.
                </p>
                <Link 
                  href="/portfolio/premium-properties"
                  className="inline-flex items-center gap-2 bg-[#F15924] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#FF4924] transition-colors"
                >
                  Read Full Case Study <ArrowRight size={18} />
                </Link>
              </div>
              <div className="bg-gradient-to-br from-[#F15924] to-[#FF4924] hidden lg:flex items-center justify-center p-16">
                <div className="text-center">
                  <div className="w-32 h-32 bg-white/20 rounded-3xl mx-auto flex items-center justify-center mb-6">
                    <span className="text-6xl font-bold text-white">PP</span>
                  </div>
                  <p className="text-white font-bold text-xl">Premium Properties Ltd</p>
                  <p className="text-white/80">Real Estate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 gradient-hero grid-pattern relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Be Our Next Success Story?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              Let&apos;s discuss how we can create similar results for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary flex items-center justify-center gap-2">
                Start Your Project <ArrowRight size={18} />
              </Link>
              <Link href="/free-audit" className="btn-secondary flex items-center justify-center gap-2">
                Get Free Audit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
