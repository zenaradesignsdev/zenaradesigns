'use client';

import Link from 'next/link';
import { Rocket, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SafeImage } from '@/components/ui/safe-image';
import { memo } from 'react';
import { TextReveal } from '@/components/ui/text-reveal';
import { FadeIn } from '@/components/ui/fade-in';

// Concept layouts, not client work: each card is labelled "Concept" so it
// doesn't read as a client project next to "See What We Built".
const realEstateWebImage = '/images/website-example-realestate.png';
const rocketWebImage = '/images/website-example-rocket.png';
const gardenWebImage = '/images/website-example-garden.png';
const travelWebImage = '/images/website-example-travel.png';

const PORTFOLIO_ITEMS = [
  { src: realEstateWebImage, alt: 'Concept homepage for a real estate property showcase website', title: 'Real Estate', desc: 'Concept · Property showcase platform', gradient: 'from-cyan-500/20 to-purple-500/20' },
  { src: rocketWebImage, alt: 'Concept homepage for a tech startup website', title: 'Tech Startup', desc: 'Concept · Innovative tech platform', gradient: 'from-purple-500/20 to-pink-500/20' },
  { src: gardenWebImage, alt: 'Concept homepage for a garden centre and landscaping website', title: 'Garden Centre', desc: 'Concept · Eco-friendly business site', gradient: 'from-pink-500/20 to-cyan-500/20' },
  { src: travelWebImage, alt: 'Concept homepage for a travel and adventure booking website', title: 'Travel Agency', desc: 'Concept · Adventure booking platform', gradient: 'from-teal-500/20 to-purple-500/20' },
];

const PortfolioSection = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900" aria-label="Portfolio showcase">
      {/* Space Background Elements */}
      <div className="absolute inset-0">
        <div className="bg-star" style={{ top: '5%', left: '3%' }}></div>
        <div className="bg-star" style={{ top: '8%', left: '12%' }}></div>
        <div className="bg-star" style={{ top: '12%', left: '25%' }}></div>
        <div className="bg-star" style={{ top: '6%', left: '38%' }}></div>
        <div className="bg-star" style={{ top: '15%', left: '45%' }}></div>
        <div className="bg-star" style={{ top: '9%', left: '58%' }}></div>
        <div className="bg-star" style={{ top: '18%', left: '68%' }}></div>
        <div className="bg-star" style={{ top: '7%', left: '78%' }}></div>
        <div className="bg-star" style={{ top: '14%', left: '88%' }}></div>
        <div className="bg-star" style={{ top: '11%', left: '95%' }}></div>
        <div className="bg-star" style={{ top: '25%', left: '2%' }}></div>
        <div className="bg-star" style={{ top: '22%', left: '15%' }}></div>
        <div className="bg-star" style={{ top: '28%', left: '28%' }}></div>
        <div className="bg-star" style={{ top: '31%', left: '42%' }}></div>
        <div className="bg-star" style={{ top: '26%', left: '55%' }}></div>
        <div className="bg-star" style={{ top: '33%', left: '65%' }}></div>
        <div className="bg-star" style={{ top: '29%', left: '75%' }}></div>
        <div className="bg-star" style={{ top: '35%', left: '85%' }}></div>
        <div className="bg-star" style={{ top: '24%', left: '92%' }}></div>
        <div className="bg-star" style={{ top: '45%', left: '5%' }}></div>
        <div className="bg-star" style={{ top: '48%', left: '18%' }}></div>
        <div className="bg-star" style={{ top: '42%', left: '32%' }}></div>
        <div className="bg-star" style={{ top: '51%', left: '48%' }}></div>
        <div className="bg-star" style={{ top: '47%', left: '62%' }}></div>
        <div className="bg-star" style={{ top: '44%', left: '72%' }}></div>
        <div className="bg-star" style={{ top: '49%', left: '82%' }}></div>
        <div className="bg-star" style={{ top: '46%', left: '95%' }}></div>
        <div className="bg-star" style={{ top: '65%', left: '3%' }}></div>
        <div className="bg-star" style={{ top: '68%', left: '16%' }}></div>
        <div className="bg-star" style={{ top: '72%', left: '29%' }}></div>
        <div className="bg-star" style={{ top: '66%', left: '41%' }}></div>
        <div className="bg-star" style={{ top: '69%', left: '54%' }}></div>
        <div className="bg-star" style={{ top: '74%', left: '67%' }}></div>
        <div className="bg-star" style={{ top: '71%', left: '79%' }}></div>
        <div className="bg-star" style={{ top: '67%', left: '89%' }}></div>
        <div className="bg-star" style={{ top: '73%', left: '96%' }}></div>
        <div className="bg-star" style={{ top: '85%', left: '7%' }}></div>
        <div className="bg-star" style={{ top: '88%', left: '21%' }}></div>
        <div className="bg-star" style={{ top: '82%', left: '35%' }}></div>
        <div className="bg-star" style={{ top: '86%', left: '49%' }}></div>
        <div className="bg-star" style={{ top: '91%', left: '63%' }}></div>
        <div className="bg-star" style={{ top: '87%', left: '76%' }}></div>
        <div className="bg-star" style={{ top: '89%', left: '88%' }}></div>
        <div className="bg-star" style={{ top: '84%', left: '95%' }}></div>
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-gradient-to-r from-cyan-500/15 to-purple-500/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-gradient-to-r from-purple-500/15 to-teal-500/15 rounded-full blur-3xl delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Side - Text Content */}
          <div className="space-y-6 text-center lg:text-left">
            <TextReveal
              as="h2"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extralight text-white leading-[0.95] tracking-[-0.04em]"
              staggerMs={120}
              lines={[
                <span key="l1" className="block font-light opacity-90">Bring your</span>,
                <span key="l2" className="block mt-1 sm:mt-1.5">
                  <span className="bg-gradient-to-r from-cyan-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient font-normal">ideas</span>
                  {' '}
                  <span className="font-light">to life</span>
                </span>,
              ]}
            />
            <FadeIn delay={240}>
              <p className="text-base sm:text-lg md:text-xl text-white/60 leading-[1.7] max-w-lg mx-auto lg:mx-0 font-light tracking-[0.01em]">
                At Zenara Designs we specialize in creating beautiful websites for any industry and we work with you to bring your vision to life without all the technical details so you can focus on your core business.
              </p>
            </FadeIn>
            <FadeIn delay={360}>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-4">
              <div className="relative inline-block rounded-full p-[3.5px] bg-gradient-to-r from-cyan-300 via-purple-300 to-cyan-300">
                <Button asChild className="relative overflow-hidden bg-black rounded-full text-white shadow-lg transition-all duration-300 px-7 py-5 sm:px-9 sm:py-6 text-lg sm:text-xl font-semibold group">
                  <Link href="/services" className="flex items-center justify-center relative z-10 group-hover:text-white">
                    <span className="relative z-10">Our Services</span>
                    <Rocket className="ml-2 h-6 w-6 transition-all duration-300 group-hover:text-cyan-400 group-hover:scale-125 relative z-10" />
                    <span className="absolute inset-0 bg-gradient-to-r from-cyan-300 via-purple-300 to-cyan-300 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out z-0 rounded-full"></span>
                  </Link>
                </Button>
              </div>
              <div className="relative inline-block rounded-full p-[3.5px] bg-gradient-to-r from-slate-600 via-slate-500 to-slate-600">
                <Button asChild className="relative overflow-hidden bg-black rounded-full text-white shadow-lg transition-all duration-300 px-7 py-5 sm:px-9 sm:py-6 text-lg sm:text-xl font-semibold group">
                  <Link href="/projects" className="flex items-center justify-center relative z-10 group-hover:text-white">
                    <span className="relative z-10">See What We Built</span>
                    <ArrowUpRight className="ml-2 h-6 w-6 transition-all duration-300 group-hover:text-cyan-400 group-hover:scale-125 relative z-10" />
                    <span className="absolute inset-0 bg-gradient-to-r from-slate-600 via-slate-500 to-slate-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out z-0 rounded-full"></span>
                  </Link>
                </Button>
              </div>
            </div>
            </FadeIn>
          </div>

          {/* Right Side - vertical auto-scrolling showcase.
              The track is only top-anchored (not inset-0) so its height is its content:
              translateY(-50%) then moves exactly one set of cards and the loop is seamless.
              Edges fade with a mask rather than overlay strips, so they match any background.
              Hover or keyboard focus pauses it; reduced-motion users get a still list. */}
          <div className="group relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] overflow-hidden order-2 lg:order-1 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]">
            <div className="absolute inset-x-0 top-0 flex flex-col animate-vertical-scroll-smooth group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
              {/* Items + duplicate for seamless loop. The second copy exists only so the loop is seamless: it is hidden
                  from assistive tech and its titles aren't headings, so the page
                  outline lists each project once. */}
              {[...PORTFOLIO_ITEMS, ...PORTFOLIO_ITEMS].map((item, index) => {
                const isLoopCopy = index >= PORTFOLIO_ITEMS.length;
                const TitleTag = isLoopCopy ? 'p' : 'h3';
                return (
                  <div key={index} className="flex-shrink-0 pb-6" aria-hidden={isLoopCopy || undefined}>
                    {/* No backdrop-blur: blurring behind a moving element repaints every frame. */}
                    <div className="rounded-2xl border border-white/15 bg-slate-900/50 shadow-2xl overflow-hidden transition-colors duration-300 hover:border-cyan-300/40">
                      <div className={`aspect-video bg-gradient-to-br ${item.gradient} p-4 sm:p-6`}>
                        <div className="h-full bg-white/90 rounded-xl shadow-lg overflow-hidden">
                          <SafeImage
                            src={item.src}
                            alt={isLoopCopy ? '' : item.alt}
                            className="w-full h-full object-cover"
                            priority={index === 0}
                            // Eager so cards never scroll into view blank; the copies reuse the same files.
                            loading="eager"
                            quality={85}
                            sizes="(max-width: 640px) calc(100vw - 112px), (max-width: 1024px) calc(50vw - 80px), 540px"
                          />
                        </div>
                      </div>
                      <div className="p-4">
                        <TitleTag className="text-white font-semibold text-lg">{item.title}</TitleTag>
                        <p className="text-slate-300 text-sm">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(PortfolioSection);
