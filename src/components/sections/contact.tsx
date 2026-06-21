"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, Phone, MapPin, Github, Linkedin, Download, Send } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Magnetic } from "@/components/shared/magnetic";
import { siteConfig } from "@/data/site";

const contactSchema = z.object({
  name: z.string().min(2, "Tell me your name (2+ characters)."),
  email: z.string().email("Enter a valid email address."),
  message: z.string().min(10, "Add a few more details (10+ characters)."),
});

type ContactValues = z.infer<typeof contactSchema>;

const contactDetails = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phoneRaw}` },
  { icon: MapPin, label: "Location", value: siteConfig.location, href: undefined },
];

const socials = [
  { icon: Github, label: "GitHub", href: siteConfig.social.github },
  { icon: Linkedin, label: "LinkedIn", href: siteConfig.social.linkedin },
];

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  function onSubmit(values: ContactValues) {
    const subject = encodeURIComponent(`Portfolio inquiry from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your email client…", {
      description: "Your message is pre-filled and ready to send.",
    });
    reset();
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="contact"
          title="Let's build something together"
          description="Open to internships, full-time roles, and interesting collaborations. Reach out — I read everything myself."
          align="center"
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-5">
            <Card className="p-6">
              <p className="font-mono-ui text-xs uppercase tracking-wider text-ink-700">Direct</p>
              <div className="mt-4 space-y-4">
                {contactDetails.map(({ icon: Icon, label, value, href }) => {
                  const content = (
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-accent-indigo-2">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-ink-700">{label}</p>
                        <p className="text-sm text-ink-200 break-all">{value}</p>
                      </div>
                    </div>
                  );
                  return href ? (
                    <a key={label} href={href} className="block transition-opacity hover:opacity-80">
                      {content}
                    </a>
                  ) : (
                    <div key={label}>{content}</div>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6">
              <p className="font-mono-ui text-xs uppercase tracking-wider text-ink-700">Elsewhere</p>
              <div className="mt-4 flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <Magnetic key={label}>
                    <Button asChild variant="outline" size="icon">
                      <a href={href} target="_blank" rel="noreferrer" aria-label={label}>
                        <Icon className="h-4 w-4" />
                      </a>
                    </Button>
                  </Magnetic>
                ))}
              </div>
              <Button asChild className="mt-5 w-full">
                <a href={siteConfig.resumeUrl} download>
                  <Download className="h-4 w-4" /> Download Resume
                </a>
              </Button>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <Card className="p-6 sm:p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" {...register("name")} />
                    {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
                    {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="What are you building?" {...register("message")} />
                  {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                </div>
                <Magnetic className="block w-full sm:w-auto">
                  <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">
                    <Send className="h-4 w-4" /> Send Message
                  </Button>
                </Magnetic>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
