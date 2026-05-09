import { useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useRef } from "react";
import { Layout } from "@/components/layout";
import { ContactForm } from "@/components/contact-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Zap, 
  Phone, 
  ArrowRight, 
  ShieldCheck, 
  Lightbulb, 
  Power, 
  Wrench, 
  Car, 
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Star
} from "lucide-react";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: "easeOut" } }
      }}
      initial="hidden"
      animate={controls}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const services = [
    { icon: Power, title: "Panel Upgrades", desc: "Modernize your home's electrical service with 100A to 200A upgrades." },
    { icon: Zap, title: "Wiring & Outlets", desc: "Safe, code-compliant installation of new outlets, switches, and wiring." },
    { icon: Lightbulb, title: "Lighting Design", desc: "Indoor and outdoor lighting installations that transform your space." },
    { icon: ShieldCheck, title: "Safety Inspections", desc: "Comprehensive home electrical inspections to ensure ESA code compliance." },
    { icon: Wrench, title: "Basement Renos", desc: "Complete electrical rough-ins and finishing for your renovation projects." },
    { icon: Car, title: "EV Chargers", desc: "Level 2 charging station installations for your electric vehicle." },
  ];

  return (
    <Layout>
      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="Electrical tools and panels" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="max-w-3xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
                <Zap className="h-4 w-4" fill="currentColor" />
                <span className="text-sm font-bold tracking-wider uppercase">Master Electrician in Scarborough</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
                Electric Precision.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">
                  Done Right The First Time.
                </span>
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <p className="text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed">
                LL Electric delivers premium residential and commercial electrical services across the GTA. Uncompromising quality, absolute safety, and the respect your property deserves.
              </p>
            </FadeIn>
            
            <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4">
              <a href="tel:416-716-6988" className="inline-block" data-testid="button-hero-call">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-bold gap-2 shadow-[0_0_40px_-10px_rgba(234,179,8,0.5)] hover:shadow-[0_0_60px_-10px_rgba(234,179,8,0.7)] transition-shadow">
                  <Phone className="h-5 w-5" />
                  (416) 716-6988
                </Button>
              </a>
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto h-14 px-8 text-lg font-bold border-white/20 hover:bg-white/5 gap-2"
                onClick={() => scrollTo('contact')}
                data-testid="button-hero-quote"
              >
                Request a Quote
                <ArrowRight className="h-5 w-5" />
              </Button>
            </FadeIn>
            
            <FadeIn delay={0.5} className="mt-12 flex items-center gap-4 text-sm text-zinc-400 font-medium">
              <div className="flex -space-x-2">
                {[1,2,3,4,5].map((i) => (
                  <Star key={i} className="h-5 w-5 text-primary fill-primary" />
                ))}
              </div>
              <span>5.0 Star Rated on Google</span>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg stroke='%23EAB308' stroke-width='0.5'%3E%3Cpath d='M0 30h15m0 0v-15m0 15v15m15-15h15m0 0v-15m0 15v15M30 0v15m0 0h-15m15 0h15'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
              <Zap className="h-3 w-3" fill="currentColor" />
              <span className="text-xs font-bold tracking-wider uppercase">What We Do</span>
            </div>
            <h2 className="font-display text-4xl font-bold text-white mb-4">Electrical Services</h2>
            <p className="text-zinc-400 text-lg">Comprehensive residential and commercial solutions engineered for safety and performance.</p>
          </FadeIn>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <FadeIn key={i} delay={0.05 * i}>
                <Card className="bg-zinc-900/50 border-white/5 hover:border-primary/40 hover:shadow-[0_0_20px_-5px_rgba(234,179,8,0.15)] transition-all group overflow-hidden h-full rounded-sm">
                  <CardContent className="p-8 relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110" />
                    <div className="relative z-10 w-12 h-12 rounded-sm bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 relative z-10">{service.title}</h3>
                    <p className="text-zinc-400 relative z-10 leading-relaxed">{service.desc}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4} className="mt-16 text-center">
            <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-zinc-900 border border-white/10 p-2 pl-6 rounded-full">
              <span className="flex items-center gap-2 font-medium text-white">
                <AlertTriangle className="h-5 w-5 text-yellow-500" />
                Need Emergency Service?
              </span>
              <a href="tel:416-716-6988" className="w-full sm:w-auto">
                <Button variant="destructive" className="w-full rounded-full px-6 font-bold" data-testid="button-emergency">
                  Call Now
                </Button>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* VOLTAGE DIVIDER */}
      <div className="relative h-px mx-auto max-w-5xl">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950 border border-primary/40 flex items-center justify-center shadow-[0_0_12px_2px_rgba(234,179,8,0.2)]">
          <Zap className="h-4 w-4 text-primary" fill="currentColor" />
        </div>
      </div>

      {/* WHY US SECTION */}
      <section id="about" className="py-24 bg-zinc-950 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='1' fill='%23EAB308'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative aspect-square md:aspect-[4/3] rounded-sm overflow-hidden border border-white/10 shadow-2xl shadow-black/50">
                <img 
                  src="/wiring.png" 
                  alt="Precise electrical wiring" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
                <div className="absolute inset-0 border border-primary/10 rounded-sm" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-background/90 backdrop-blur border border-white/10 p-6 rounded-sm shadow-xl">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="w-12 h-12 bg-primary rounded-sm flex items-center justify-center text-primary-foreground shrink-0">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-white text-lg">Fully Licensed</h4>
                        <p className="text-zinc-400 text-sm">ESA/ECRA Certified</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <div>
              <FadeIn>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-6">
                  <Zap className="h-3 w-3" fill="currentColor" />
                  <span className="text-xs font-bold tracking-wider uppercase">About Luke</span>
                </div>
                <h2 className="font-display text-4xl font-bold text-white mb-6">Meticulous Craftsmanship.</h2>
                <p className="text-lg text-zinc-300 mb-8">
                  LL Electric is a boutique operation built on precision. Luke treats every home like his own—no shortcuts, no messy wires, and no guessing. 
                  When you hire LL Electric, you're getting a perfectionist who respects your time and property.
                </p>
              </FadeIn>
              
              <div className="space-y-6">
                {[
                  { title: "Direct Communication", desc: "You deal directly with Luke from the first call to project completion." },
                  { title: "Clean Workspaces", desc: "We leave your home exactly as we found it, or cleaner." },
                  { title: "Up-front Pricing", desc: "No hidden fees or surprise charges. Honest, transparent quoting." }
                ].map((item, i) => (
                  <FadeIn key={i} delay={0.1 * i}>
                    <div className="flex gap-4 p-4 rounded-sm border border-white/5 bg-zinc-900/30 hover:border-primary/20 transition-colors">
                      <div className="mt-1 w-8 h-8 rounded-sm bg-primary/15 border border-primary/20 flex items-center justify-center shrink-0">
                        <Zap className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white">{item.title}</h3>
                        <p className="text-zinc-400">{item.desc}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEW SECTION */}
      <section id="reviews" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        <div className="container relative z-10 mx-auto px-4 max-w-4xl text-center">
          <FadeIn>
            <div className="flex justify-center gap-1 mb-8">
              {[1,2,3,4,5].map((i) => (
                <Star key={i} className="h-8 w-8 fill-current" />
              ))}
            </div>
            <blockquote className="font-display text-2xl md:text-4xl font-bold leading-tight mb-8">
              "Luke was called for the second time because this man is not only a perfectionist, he is also friendly and respectful. I would highly recommend him. You will not regret it."
            </blockquote>
            <cite className="block text-lg font-medium opacity-90 not-italic">
              — Manuel Braga
            </cite>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 relative border-t border-white/5 bg-zinc-950">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-24">
            <div className="lg:col-span-2 space-y-8">
              <FadeIn>
                <h2 className="font-display text-4xl font-bold text-white mb-4">Let's Talk Power.</h2>
                <p className="text-zinc-400 text-lg">
                  Reach out for a free consultation and quote. We respond to all inquiries promptly.
                </p>
              </FadeIn>
              
              <FadeIn delay={0.1} className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-900 border border-white/10 rounded-sm flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm text-zinc-500 font-medium mb-1">Call Us Directly</h4>
                    <a href="tel:416-716-6988" className="text-2xl font-display font-bold text-white hover:text-primary transition-colors" data-testid="link-contact-phone">
                      (416) 716-6988
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-900 border border-white/10 rounded-sm flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm text-zinc-500 font-medium mb-1">Service Area</h4>
                    <p className="text-white font-medium">
                      75 Heaslip Terrace<br />
                      Scarborough, ON M1T 1W8
                    </p>
                    <p className="text-sm text-zinc-400 mt-1">Serving Scarborough & the Greater Toronto Area</p>
                  </div>
                </div>
              </FadeIn>
            </div>
            
            <div className="lg:col-span-3">
              <FadeIn delay={0.2}>
                <div className="bg-background border border-white/10 p-8 rounded-sm shadow-2xl">
                  <ContactForm />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}