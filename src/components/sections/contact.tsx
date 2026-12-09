'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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
  Loader2,
  Github,
  Linkedin,
  Twitter,
  Youtube,
  Mail,
  FileText,
  Copy,
  Check,
  Send,
  ExternalLink,
} from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z.string().max(120).optional(),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

const ContactSection = () => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const { isSubmitting } = form.formState;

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

  async function onSubmit(values: z.infer<typeof formSchema>) {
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
                Open to software engineering collaborations, full-stack product builds, AI tooling discussions, and technical opportunities.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0D0F16] p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-violet-500/15 border border-violet-400/30 flex items-center justify-center text-violet-300 shrink-0">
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
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="pt-3 border-t border-white/[0.07] flex flex-wrap gap-2.5">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600/90 hover:bg-violet-500 text-white text-xs font-semibold transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Download Resume (PDF)
                </a>
                <a
                  href="https://www.linkedin.com/in/harsh-kumar-1b359b21a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-foreground"
                >
                  <Linkedin className="w-3.5 h-3.5 text-sky-400" />
                  LinkedIn
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { href: 'https://github.com/harshkr0011', label: 'GitHub', icon: Github },
                { href: 'https://www.linkedin.com/in/harsh-kumar-1b359b21a/', label: 'LinkedIn', icon: Linkedin },
                { href: 'https://x.com/Harshkr04_19?t=mJRp9uIuzQINXol5pjV3DA&s=08', label: 'X / Twitter', icon: Twitter },
                { href: 'https://www.youtube.com/@KnowledgeWallahHarsh', label: 'YouTube', icon: Youtube },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:border-violet-400/40 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <s.icon className="w-4 h-4" />
                  {s.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/[0.08] bg-[#0D0F16] p-6 md:p-8 shadow-xl">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-code uppercase tracking-wider text-muted-foreground">
                            Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your Name"
                              className="bg-[#08090D] border-white/10 focus-visible:ring-violet-500"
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
                          <FormLabel className="text-xs font-code uppercase tracking-wider text-muted-foreground">
                            Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="you@company.com"
                              className="bg-[#08090D] border-white/10 focus-visible:ring-violet-500"
                              {...field}
                            />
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
                        <FormLabel className="text-xs font-code uppercase tracking-wider text-muted-foreground">
                          Subject (Optional)
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Project collaboration, engineering inquiry, or hello"
                            className="bg-[#08090D] border-white/10 focus-visible:ring-violet-500"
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
                        <FormLabel className="text-xs font-code uppercase tracking-wider text-muted-foreground">
                          Message
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell me about what you're building or how we can work together..."
                            rows={5}
                            className="bg-[#08090D] border-white/10 focus-visible:ring-violet-500"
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
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
