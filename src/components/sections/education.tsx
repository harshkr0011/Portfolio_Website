'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin, ExternalLink } from 'lucide-react';
import { educationList } from '@/data/profile';

const Education = () => {
  return (
    <section id="education" className="py-20 md:py-28 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6 space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl space-y-3"
        >
          <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
            07 // Academic Background
          </p>
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Education
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {educationList.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group rounded-2xl border border-white/[0.08] bg-[#0D0F16] overflow-hidden flex flex-col hover:border-violet-400/40 transition-colors"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0C12] border-b border-white/[0.07]">
                <Image
                  src={edu.image}
                  alt={edu.shortInstitution}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F16] via-[#0D0F16]/30 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="font-code text-[11px] px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-sm border border-white/15 text-slate-200">
                    {edu.grade}
                  </span>
                  {edu.link && (
                    <a
                      href={edu.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-md bg-black/70 backdrop-blur-sm border border-white/15 text-slate-200 hover:text-violet-300"
                      aria-label={`Visit ${edu.shortInstitution}`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow space-y-3">
                <div className="flex flex-wrap items-center gap-3 text-xs font-code text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 text-violet-300">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                </div>

                <h3 className="font-headline text-lg font-bold text-foreground flex items-start gap-2.5 leading-snug">
                  <GraduationCap className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
                  <span>{edu.degree}</span>
                </h3>

                <p className="text-sm font-medium text-slate-300">{edu.shortInstitution}</p>

                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed flex-grow">
                  {edu.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {edu.skills.slice(0, 4).map((skill) => (
                    <span
                      key={skill}
                      className="font-code text-[10px] px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
