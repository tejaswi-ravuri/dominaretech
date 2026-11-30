"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Check, ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { WhatsAppIcon, whatsappUrl, WHATSAPP_DISPLAY } from "@/components/ui/WhatsApp";
import {
  EASE,
  viewportConfig,
  slideLeftVariants,
  slideRightVariants,
  trackSpotlight,
} from "@/lib/motion";


const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Head Office",
    value:
      "H. No. 6-3-1093/406, V V Vintage Boulevard,\nSomajiguda, Hyderabad, Telangana 500082",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 86883 61839",
    href: "tel:+918688361839",
  },
  {
    icon: Mail,
    label: "Email",
    value: "support@dominaretech.com",
    href: "mailto:support@dominaretech.com",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon – Fri · 8 AM – 8 PM IST\n24/7 emergency support",
  },
];

interface FormData {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: "",
  email: "",
  company: "",
  phone: "",
  message: "",
};

const FIELDS: {
  name: keyof FormData;
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
}[] = [
  { name: "name", label: "Full name", type: "text", placeholder: "Your name", required: true },
  { name: "email", label: "Email", type: "email", placeholder: "you@company.com", required: true },
  { name: "company", label: "Organisation", type: "text", placeholder: "Company or institution", required: true },
  { name: "phone", label: "Phone", type: "tel", placeholder: "+91 98765 43210" },
];

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [waLink, setWaLink] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Delivery is via WhatsApp: the enquiry is pre-typed in a chat to our number,
  // and the visitor presses send there. No backend involved.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = form.phone.trim();
    const text = [
      "*New enquiry from dominaretech.com*",
      "",
      `*Name:* ${form.name.trim()}`,
      `*Email:* ${form.email.trim()}`,
      `*Organisation:* ${form.company.trim()}`,
      ...(phone ? [`*Phone:* ${phone}`] : []),
      "",
      "*Message:*",
      form.message.trim(),
    ].join("\n");
    const link = whatsappUrl(text);
    setWaLink(link);
    // Opened synchronously inside the submit gesture so popup blockers allow it.
    window.open(link, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setWaLink("");
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section-padding bg-ink relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 0% 100%, rgba(70,85,214,0.1), transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeader
          label="Get In Touch"
          title={<>Let&rsquo;s start a <em>conversation</em></>}
          subtitle="Whether you have a project in mind or simply want to explore how Dominare can help your organisation — we'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact details */}
          <motion.div
            variants={slideLeftVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="border-t border-white/[0.08]">
              {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  className="group flex gap-4 sm:gap-5 py-5 sm:py-6 border-b border-white/[0.08]"
                >
                  <div className="icon-metal w-11 h-11 flex-shrink-0 transition-transform duration-500 group-hover:-rotate-6">
                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.25em] text-silver-500 mb-1.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="link-draw text-silver-100 hover:text-white transition-colors whitespace-pre-line"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className={`text-silver-200 leading-relaxed ${label === "Head Office" ? "sm:whitespace-pre-line" : "whitespace-pre-line"}`}>
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp — direct chat */}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={trackSpotlight}
              className="card-lux group mt-8 flex items-center gap-4 sm:gap-5 p-4 sm:p-5 sm:pr-6"
            >
              <span
                className="relative w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center text-ink"
                style={{
                  background: "linear-gradient(160deg, #ffffff 0%, #dfe3e9 40%, #9aa1ad 100%)",
                  boxShadow: "inset 0 1px 0 #fff, inset 0 -2px 4px rgba(0,0,0,0.25), 0 10px 26px -10px rgba(220,225,235,0.45)",
                }}
              >
                <span className="absolute inset-0 rounded-full border border-white/30" style={{ animation: "pulse-ring 2.4s ease-out infinite" }} />
                <WhatsAppIcon className="w-6 h-6" />
                <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-[#25D366] border-2 border-ink" />
              </span>
              <span className="flex-1">
                <span className="block text-silver-50 font-medium">Chat on WhatsApp</span>
                <span className="block text-silver-400 text-sm">{WHATSAPP_DISPLAY}<span className="hidden sm:inline"> · Quick replies</span></span>
              </span>
              <ArrowUpRight className="w-5 h-5 text-silver-400 group-hover:text-white transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <p className="mt-6 text-silver-400 text-sm leading-relaxed">
              <span className="text-silver-100 font-medium">Enterprise enquiries</span>{" "}
              typically receive a response within 4 business hours. For urgent
              matters, call or message us on WhatsApp.
            </p>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={slideRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="lg:col-span-7"
          >
            <div
              onMouseMove={trackSpotlight}
              className="card-lux p-5 sm:p-8 lg:p-10 h-full"
              id="contact-form"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96, filter: "blur(8px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="flex flex-col items-center justify-center text-center h-full min-h-[420px] gap-5"
                  >
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <span className="absolute inset-0 rounded-full border border-white/30" style={{ animation: "pulse-ring 2s ease-out infinite" }} />
                      <div className="icon-metal w-20 h-20 !rounded-full">
                        <WhatsAppIcon className="w-8 h-8" />
                      </div>
                    </div>
                    <h3 className="font-display text-4xl text-silver-50">Almost there</h3>
                    <p className="text-silver-300 text-sm max-w-sm leading-relaxed">
                      Your message is ready in WhatsApp &mdash; just press{" "}
                      <span className="text-white font-medium">Send</span> there to
                      reach our team. We usually reply within a few hours.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-silver !py-2.5 !px-6 !text-sm"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        WhatsApp didn&rsquo;t open?
                      </a>
                      <button onClick={handleReset} className="btn-ghost !py-2.5 !px-6 !text-sm">
                        Start a new message
                      </button>
                    </div>
                    <p className="text-silver-600 text-xs flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5" />
                      Or email us at support@dominaretech.com
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {FIELDS.map((f) => (
                        <div key={f.name}>
                          <label
                            className="block text-[0.65rem] uppercase tracking-[0.25em] text-silver-500 mb-2.5"
                            htmlFor={f.name}
                          >
                            {f.label}
                            {f.required && " *"}
                          </label>
                          <input
                            id={f.name}
                            name={f.name}
                            type={f.type}
                            required={f.required}
                            value={form[f.name]}
                            onChange={handleChange}
                            placeholder={f.placeholder}
                            className="form-input"
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label
                        className="block text-[0.65rem] uppercase tracking-[0.25em] text-silver-500 mb-2.5"
                        htmlFor="message"
                      >
                        How can we help? *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project, goals, and timeline..."
                        className="form-input resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <p className="text-silver-600 text-xs max-w-xs">
                        Your message opens in WhatsApp, ready to send to our
                        team. We&rsquo;ll never share your details.
                      </p>
                      <button type="submit" className="btn-silver group">
                        <WhatsAppIcon className="w-4 h-4" />
                        Send via WhatsApp
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
