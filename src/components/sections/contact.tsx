'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { submitContactForm } from '@/app/actions';
import { personalInfo } from '@/data/profile';
import {
  BUDGET_OPTIONS,
  INQUIRY_TYPES,
  TIMELINE_OPTIONS,
  contactFormSchema,
  type ContactFormPayload,
} from '@/lib/security';
import TiltGlassCard from '@/components/shared/tilt-glass-card';
import { cn } from '@/lib/utils';
import {
  Loader2,
  Github,
  Linkedin,
  Twitter,
  Youtube,
  Instagram,
  Facebook,
  MessageSquare,
  Mail,
  FileText,
  Copy,
  Check,
  Send,
  ExternalLink,
} from 'lucide-react';

const ContactSection = () => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [discordCopied, setDiscordCopied] = useState(false);

  const form = useForm<ContactFormPayload>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      contactHandle: '',
      inquiryType: '',
      timeline: '',
      budget: '',
      subject: '',
      message: '',
    },
  });

  const { isSubmitting } = form.formState;
  const selectedInquiry = form.watch('inquiryType');
  const messageLength = form.watch('message')?.length || 0;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: 'Email copied',
        description: `${personalInfo.email} copied to clipboard.`,
      });
    } catch {
      toast({
        title: 'Direct Email',
        description: personalInfo.email,
      });
    }
  };

  const copyDiscord = async () => {
    try {
      await navigator.clipboard.writeText('harshkr0011');
      setDiscordCopied(true);
      setTimeout(() => setDiscordCopied(false), 2000);
      toast({
        title: 'Discord handle copied',
        description: 'Username "harshkr0011" copied — add me on Discord!',
      });
    } catch {
      toast({
        title: 'Discord Username',
        description: 'harshkr0011',
      });
    }
  };

  async function onSubmit(values: ContactFormPayload) {
    try {
      const result = await submitContactForm(values);
      if (result.success) {
        toast({
          title: 'Message Sent',
          description: "Thank you for reaching out. I'll respond shortly.",
        });
        form.reset();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Could not send via form',
        description:
          (error as Error).message ||
          `Please reach out directly at ${personalInfo.email}.`,
      });
    }
  }

  return (
    <section id="contact" className="py-20 md:py-28 editorial-section-divider">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Info & Resume Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <p className="font-code text-xs uppercase tracking-[0.22em] text-violet-400">
                10 // Get In Touch
              </p>
              <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                Let&apos;s build something meaningful together.
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Open to software engineering roles, full-stack product builds, AI tooling consulting, and technical collaborations. Share as much context as you like below.
              </p>
            </div>

            <TiltGlassCard tier="2" tiltStrength={5} className="p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-400/35 flex items-center justify-center text-violet-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-code text-[10px] uppercase text-muted-foreground">Email</p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm font-medium text-foreground hover:text-violet-300 truncate block"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="p-2 rounded-xl glass-pill text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex flex-wrap gap-2.5">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold border border-violet-300/30 shadow-[0_8px_20px_rgba(124,58,237,0.3)] transition-all"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Download Resume (PDF)
                </a>
                <a
                  href="https://www.linkedin.com/in/harsh-kumar-1b359b21a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-pill hover:border-sky-400/40 text-xs font-medium text-foreground"
                >
                  <Linkedin className="w-3.5 h-3.5 text-sky-400" />
                  LinkedIn
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </TiltGlassCard>

            <div className="space-y-3">
              <p className="font-code text-xs uppercase tracking-wider text-muted-foreground">
                Social &amp; Direct Contact Channels
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {[
                  { href: 'https://www.linkedin.com/in/harsh-kumar-1b359b21a/', label: 'LinkedIn', icon: Linkedin },
                  { href: 'https://github.com/harshkr0011', label: 'GitHub', icon: Github },
                  { href: 'https://x.com/Harshkr04_19?t=mJRp9uIuzQINXol5pjV3DA&s=08', label: 'X / Twitter', icon: Twitter },
                  { href: 'https://www.instagram.com/kaushik0419?igsh=c2t0dXl2OGFqcXBr', label: 'Instagram', icon: Instagram },
                  { href: 'https://www.facebook.com/share/16gagkwwCt/', label: 'Facebook', icon: Facebook },
                  { href: 'https://www.youtube.com/@KnowledgeWallahHarsh', label: 'YouTube', icon: Youtube },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-pill hover:border-violet-400/45 text-xs text-slate-200 hover:text-white transition-all"
                  >
                    <s.icon className="w-4 h-4" />
                    {s.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={copyDiscord}
                  aria-label="Copy Discord username harshkr0011"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-pill hover:border-indigo-400/50 text-xs text-slate-200 hover:text-white transition-all"
                >
                  <MessageSquare className="w-4 h-4 text-indigo-300" />
                  <span>Discord: harshkr0011</span>
                  {discordCopied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 opacity-70" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Layered Glass Broad Inquiry Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 relative perspective-1400"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl border border-white/[0.05] bg-white/[0.015] translate-x-2.5 translate-y-3 scale-[0.985]"
            />
            <TiltGlassCard tier="3" tiltStrength={3.5} hoverLift={false} className="rounded-3xl p-6 md:p-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  {/* Inquiry Type Selector Pills */}
                  <div className="space-y-2">
                    <span className="text-xs font-code uppercase tracking-wider text-slate-300 block">
                      Inquiry Type (Optional)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TYPES.map((type) => {
                        const active = selectedInquiry === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => form.setValue('inquiryType', active ? '' : type)}
                            className={cn(
                              'px-3 py-1.5 rounded-xl text-xs font-medium border transition-all',
                              active
                                ? 'bg-violet-500/25 border-violet-400/50 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                                : 'glass-pill text-slate-300 hover:text-white hover:border-white/25'
                            )}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Primary Contact Details */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-code uppercase tracking-wider text-slate-300">
                            Name *
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your Full Name"
                              className="bg-black/35 border-white/15 focus-visible:ring-violet-500 rounded-xl"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-code uppercase tracking-wider text-slate-300">
                            Email *
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="you@company.com"
                              className="bg-black/35 border-white/15 focus-visible:ring-violet-500 rounded-xl"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Organization & Direct Handle */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-code uppercase tracking-wider text-slate-300">
                            Company / Organization (Optional)
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Company, Startup, or University"
                              className="bg-black/35 border-white/15 focus-visible:ring-violet-500 rounded-xl"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="contactHandle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-code uppercase tracking-wider text-slate-300">
                            Phone / WhatsApp / LinkedIn (Optional)
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="+91 ... or linkedin.com/in/..."
                              className="bg-black/35 border-white/15 focus-visible:ring-violet-500 rounded-xl"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Timeline & Scope / Budget */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="timeline"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-code uppercase tracking-wider text-slate-300">
                            Timeline (Optional)
                          </FormLabel>
                          <FormControl>
                            <select
                              {...field}
                              className="flex h-10 w-full rounded-xl border border-white/15 bg-[#090B12] px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                            >
                              <option value="">Select timeline...</option>
                              {TIMELINE_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="budget"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-code uppercase tracking-wider text-slate-300">
                            Engagement / Budget (Optional)
                          </FormLabel>
                          <FormControl>
                            <select
                              {...field}
                              className="flex h-10 w-full rounded-xl border border-white/15 bg-[#090B12] px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                            >
                              <option value="">Select scope or budget...</option>
                              {BUDGET_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-code uppercase tracking-wider text-slate-300">
                          Subject (Optional)
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Project collaboration, role details, or quick intro"
                            className="bg-black/35 border-white/15 focus-visible:ring-violet-500 rounded-xl"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center justify-between">
                          <FormLabel className="text-xs font-code uppercase tracking-wider text-slate-300">
                            Message / Project Brief *
                          </FormLabel>
                          <span className="font-code text-[10px] text-muted-foreground">
                            {messageLength} / 4000
                          </span>
                        </div>
                        <FormControl>
                          <Textarea
                            placeholder="Share goals, tech stack, role requirements, or how we can work together..."
                            rows={5}
                            className="bg-black/35 border-white/15 focus-visible:ring-violet-500 rounded-xl"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-magnetic
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-sm font-semibold border border-violet-300/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_12px_28px_rgba(124,58,237,0.35)] transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              </Form>
            </TiltGlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
