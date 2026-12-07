import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useOutsideClick } from '@/hooks/use-outside-click';
import cert1 from '@/assets/certs/cert-1.jpeg';
import cert2 from '@/assets/certs/cert-2.jpeg';
import cert3 from '@/assets/certs/cert-3.jpeg';
import cert4 from '@/assets/certs/cert-4.jpeg';
import cert5 from '@/assets/certs/cert-5.jpeg';

interface Certification {
  title: string;
  org: string;
  year: string;
  description: string;
  skills: string[];
  credentialId?: string;
  verificationLink?: string;
  image: string;
}

const certifications: Certification[] = [
  {
    title: 'ESG Job Simulation',
    org: 'Tata • Forage',
    year: 'Completed • December 2025',
    description:
      'Completed the Tata ESG Job Simulation on Forage on December 7, 2025. Practical tasks included understanding and analysing client needs, assessing sustainability solutions through a comparative analysis, and presenting a fitment matrix to the client.',
    skills: ['ESG Strategy', 'Client Needs Analysis', 'Sustainability Solutions', 'Comparative Analysis', 'Fitment Matrix'],
    credentialId: 'Enrolment Code: ettYZ9NhpNy6nuBl4 • User Code: 69351307187d49737feedac9',
    image: cert1,
  },
  {
    title: "Ingenium PRAGYAN'26 - Hardware Hackathon",
    org: 'NIT Tiruchirappalli • Unstop',
    year: '2026 • Participation',
    description:
      "Certificate of Participation awarded to Kamesh R from Ramco Institute of Technology (RIT), Tamil Nadu, competing as Team TEAM DEVX in the Ingenium PRAGYAN'26 - Hardware Hackathon organised by National Institute of Technology (NIT), Tiruchirappalli.",
    skills: ['Hardware Prototyping', 'Team Collaboration', 'Problem Solving', 'Hackathon Engineering'],
    verificationLink: 'https://unstop.com/certificate-preview/b22439ab-6db0-41ca-931d-494edff441d7',
    image: cert2,
  },
  {
    title: 'Google Analytics Certification',
    org: 'Google',
    year: 'Issued • September 2025',
    description:
      'Certified in Google Analytics (issued September 11, 2025; valid through September 11, 2026). Validates proficiency in configuring Google Analytics properties, tracking user behavior, measuring conversions, and interpreting audience insights.',
    skills: ['Google Analytics', 'Data Tracking', 'Conversion Measurement', 'Audience Insights', 'Web Analytics'],
    credentialId: 'Certificate ID: 160573187',
    verificationLink: 'https://skillshop.credential.net/0fc3a0fb-d620-46a4-8dc6-870af6bf3ec0',
    image: cert3,
  },
  {
    title: 'Basics of Data Structures and Algorithms',
    org: 'Simplilearn | SkillUP',
    year: 'Completed • March 2025',
    description:
      'Completed the Simplilearn SkillUP online course "Basics of Data Structures and Algorithms" on March 22, 2025, covering foundational data structures, algorithmic problem-solving, and computational efficiency.',
    skills: ['Data Structures', 'Algorithms', 'Problem Solving', 'Complexity Analysis'],
    credentialId: 'Certificate Code: 8078640',
    image: cert4,
  },
  {
    title: 'AI-Powered Shopping ads Certification',
    org: 'Google',
    year: 'Issued • August 2025',
    description:
      'Certified in AI-Powered Shopping ads (issued August 29, 2025; valid through August 29, 2026). Demonstrates expertise in leveraging Google AI to optimize Shopping campaigns, product feeds, bidding strategies, and retail performance.',
    skills: ['AI-Powered Shopping Ads', 'Google Ads', 'Product Feeds', 'Campaign Optimization', 'Retail Marketing'],
    credentialId: 'Certificate ID: 159515772',
    verificationLink: 'https://skillshop.credential.net/a4b47ff8-0694-4ee0-89bc-2f98e0cf6eb4',
    image: cert5,
  },
];

// Apple-inspired animation variants
const contentVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 0.15
    } 
  }
};

const tagContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.25
    }
  }
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 8 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const } 
  }
};

const buttonVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: { 
      delay: 0.4, 
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const
    } 
  }
};

export const Recognition: React.FC = () => {
  const [active, setActive] = useState<Certification | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useOutsideClick(ref, () => setActive(null));

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActive(null);
      }
    }

    if (active) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [active]);

  return (
    <section className="relative w-full px-6 md:px-8 lg:px-12 py-24 md:py-36 bg-[#19372D] overflow-hidden" id="certificates">
      
      {/* Header Area */}
      <div className="mx-auto max-w-[1400px] w-full flex flex-col gap-4 mb-16">
        <span className="font-mono text-xs tracking-[0.02em] text-accent font-medium">
          05 / Certifications
        </span>
        <h3 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] text-text-primary font-light leading-tight">
          Recognition through <br />
          continuous learning
        </h3>
      </div>

      {/* Main Grid Container */}
      <div className="mx-auto max-w-[1400px] w-full border-t border-b border-border-light/60 py-16">
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-16">
          {certifications.map((cert, idx) => (
            <motion.div
              layoutId={`card-${cert.title}-${id}`}
              key={`card-${cert.title}-${id}`}
              onClick={() => setActive(cert)}
              className="group cursor-target w-full sm:w-[calc(50%-1.5rem)] lg:w-[calc(33.333%-2rem)] flex flex-col items-center justify-start text-center relative pt-4"
            >
              {/* Floating Certificate Number */}
              <span className="absolute -top-10 -left-4 font-display text-[6.5rem] leading-none text-[#F5F0DE]/5 select-none z-20 pointer-events-none tracking-tighter font-light">
                {String(idx + 1).padStart(2, '0')}
              </span>

              {/* Certificate Image Thumbnail */}
              <motion.div
                layoutId={`image-${cert.title}-${id}`}
                className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#1A2B22]/30 border border-border-light relative z-10"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="h-full w-full object-cover filter saturate-75 group-hover:saturate-100 transition-[filter] duration-300"
                />
              </motion.div>

              {/* Title & Organization */}
              <div className="flex flex-col items-center mt-6 max-w-[90%] relative z-10">
                <span className="font-mono text-xs text-accent tracking-[0.02em] mb-1.5 opacity-85">
                  {cert.year}
                </span>
                <motion.h4
                  layoutId={`title-${cert.title}-${id}`}
                  className="font-body font-semibold text-sm md:text-base text-text-primary tracking-wide leading-tight group-hover:text-accent transition-colors duration-300"
                >
                  {cert.title}
                </motion.h4>
                <motion.p
                  layoutId={`description-${cert.org}-${id}`}
                  className="font-body text-xs text-text-secondary/70 mt-2"
                >
                  {cert.org}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded Card Modal */}
      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 grid place-items-center z-[100] p-4 md:p-8 overflow-y-auto">
            
            {/* Backdrop dim overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-0 bg-[#0E211A]/85 backdrop-blur-sm h-full w-full pointer-events-auto"
              onClick={() => setActive(null)}
            />

            {/* Modal Card Content */}
            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="relative w-full max-w-[500px] bg-[#204234] border border-border-light rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(14,33,26,0.5)] z-10 my-8 flex flex-col max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setActive(null)}
                className="cursor-target absolute top-4 right-4 w-8 h-8 rounded-full border border-border-light hover:border-accent flex items-center justify-center text-text-muted hover:text-text-primary transition-colors duration-150 z-50 bg-[#204234]/85"
                aria-label="Close details"
              >
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 11L11 1M1 1L11 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {/* Full Image Banner */}
              <motion.div
                layoutId={`image-${active.title}-${id}`}
                className="w-full bg-[#1A2B22]/30 relative overflow-hidden"
              >
                <motion.img
                  initial={{ scale: 0.94, opacity: 0.85 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0.85 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
                  src={active.image}
                  alt={active.title}
                  className="w-full h-auto block object-cover filter saturate-90"
                />
              </motion.div>

              {/* Details & Description Section */}
              <div className="p-6 md:p-8 flex flex-col gap-6 overflow-y-auto flex-1">
                
                {/* Header Row */}
                <div className="flex justify-between items-start gap-4">
                  <motion.div
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                  >
                    <span className="font-mono text-xs text-accent tracking-[0.02em] block mb-1">
                      {active.year} &bull; {active.org}
                    </span>
                    <motion.h3
                      layoutId={`title-${active.title}-${id}`}
                      className="font-display text-2xl text-text-primary font-light leading-snug"
                    >
                      {active.title}
                    </motion.h3>
                  </motion.div>

                  {active.verificationLink && (
                    <motion.a
                      variants={buttonVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      href={active.verificationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-target px-5 py-2.5 rounded-full font-body font-medium text-xs bg-accent text-bg-dark hover:bg-accent-hover active:scale-[0.98] transition-[background-color,transform] duration-150 shrink-0"
                    >
                      Verify
                    </motion.a>
                  )}
                </div>

                {/* Details / Description text */}
                <motion.div 
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  className="flex flex-col gap-4"
                >
                  <p className="font-body text-xs md:text-sm leading-relaxed text-text-secondary">
                    {active.description}
                  </p>

                  {active.credentialId && (
                    <p className="font-mono text-[11px] text-text-secondary/80 tracking-wide">
                      {active.credentialId}
                    </p>
                  )}

                  {/* Skills Acquired */}
                  <motion.div 
                    variants={tagContainerVariants}
                    className="flex flex-col gap-2.5 mt-2"
                  >
                    <span className="font-mono text-xs tracking-[0.02em] text-accent-secondary/80">
                      Skills Acquired
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {active.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          variants={tagVariants}
                          className="rounded-full border border-border-light bg-[#19372D]/40 px-3 py-1 font-mono text-[9px] text-text-secondary hover:text-text-primary hover:border-accent/40 transition-colors duration-200"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Recognition;
