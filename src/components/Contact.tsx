import React, { useState } from 'react';
import { ProjectInquiryForm } from '../types';
import { BRAND_DATA } from '../data/portfolioData';
import { ArrowRight, CheckCircle2, ExternalLink, Send, MessageSquare } from 'lucide-react';

interface ContactProps {
  initialProjectType?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialProjectType = '' }) => {
  const [formData, setFormData] = useState<ProjectInquiryForm>({
    name: '',
    email: '',
    company: '',
    projectType: initialProjectType || 'Wix Website Redesign',
    budgetRange: '$3,000 – $5,000',
    projectDetails: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const projectTypes = [
    'Wix Website Redesign',
    'Wix Website Design (New)',
    'Landing Page Design',
    'Shopify Redesign',
    'WordPress Website Design',
    'UI/UX & Conversion Audit',
  ];

  const budgetOptions = [
    '$1,500 – $3,000',
    '$3,000 – $5,000',
    '$5,000 – $10,000',
    '$10,000+',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.projectDetails.trim()) {
      setErrorMsg('Please complete all required fields (Name, Email, and Project Details).');
      return;
    }
    setErrorMsg('');
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      company: '',
      projectType: 'Wix Website Redesign',
      budgetRange: '$3,000 – $5,000',
      projectDetails: '',
    });
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#F7F7F5] border-t border-[#E5E5E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Context & Direct Links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-xs font-semibold text-[#E11D48] uppercase tracking-wider">
                <span>● Project Inquiries</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111111] leading-tight">
                Have a project in mind?
              </h2>
              <p className="text-base sm:text-lg text-[#666666] leading-relaxed">
                Tell me what you're working on, what isn't working, and what you'd like the website to achieve.
              </p>
            </div>

            {/* Quick Conversation Box */}
            <div className="bg-white p-6 rounded-xl border border-[#E0E0DC] space-y-3">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#111111] uppercase tracking-wider">
                <MessageSquare className="w-4 h-4 text-[#E11D48]" />
                <span>Prefer a quick conversation?</span>
              </div>
              <p className="text-xs sm:text-sm text-[#666666]">
                Share your current site URL and brief goals below, or explore work on Behance.
              </p>
              <div className="pt-2">
                <a
                  href="#contact-form"
                  className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#E11D48] hover:text-[#BE123C] transition"
                >
                  <span>Let's Talk</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Behance Link */}
            <div className="bg-[#EFEFEA] p-6 rounded-xl border border-[#E0E0DC] space-y-2">
              <div className="text-xs font-bold text-[#111111] uppercase tracking-wider">
                Official Behance Portfolio
              </div>
              <p className="text-xs text-[#666666]">
                Browse curated project layouts, case studies, and live mockups.
              </p>
              <a
                href={BRAND_DATA.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#111111] hover:text-[#E11D48] underline underline-offset-4 pt-1 transition"
              >
                <span>behance.net/rexdigitalz</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Response Promise */}
            <div className="text-xs text-[#777777] flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Typically responding within 24 business hours.</span>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div
              id="contact-form-card"
              className="bg-white p-6 sm:p-8 md:p-10 rounded-2xl border border-[#E0E0DC] shadow-sm"
            >
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#111111]">
                    Inquiry Received!
                  </h3>
                  <p className="text-sm text-[#666666] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-[#111111]">{formData.name}</span>.
                    I've received your project details for <span className="font-semibold text-[#111111]">{formData.projectType}</span> and will get back to you shortly at <span className="font-semibold text-[#111111]">{formData.email}</span>.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={handleReset}
                      className="px-5 py-2.5 text-xs font-semibold bg-[#111111] hover:bg-[#E11D48] text-white rounded-md transition"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
                  {errorMsg && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-md">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#333333]">
                        Your Name <span className="text-[#E11D48]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Jane Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FBFBFA] border border-[#D5D5D0] rounded-md text-sm text-[#111111] placeholder:text-[#999999] focus:outline-hidden focus:border-[#111111] focus:ring-1 focus:ring-[#111111]"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#333333]">
                        Email Address <span className="text-[#E11D48]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="jane@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FBFBFA] border border-[#D5D5D0] rounded-md text-sm text-[#111111] placeholder:text-[#999999] focus:outline-hidden focus:border-[#111111] focus:ring-1 focus:ring-[#111111]"
                      />
                    </div>
                  </div>

                  {/* Company / Brand */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#333333]">
                      Company / Brand / Current Website
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Corp or acme.com"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FBFBFA] border border-[#D5D5D0] rounded-md text-sm text-[#111111] placeholder:text-[#999999] focus:outline-hidden focus:border-[#111111] focus:ring-1 focus:ring-[#111111]"
                    />
                  </div>

                  {/* Project Type */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#333333]">
                      Project Type
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FBFBFA] border border-[#D5D5D0] rounded-md text-sm text-[#111111] focus:outline-hidden focus:border-[#111111] focus:ring-1 focus:ring-[#111111]"
                    >
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget Range */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#333333]">
                      Estimated Budget Range
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {budgetOptions.map((opt) => (
                        <button
                          type="button"
                          key={opt}
                          onClick={() => setFormData({ ...formData, budgetRange: opt })}
                          className={`py-2 px-2 text-xs font-semibold rounded-md border text-center transition ${
                            formData.budgetRange === opt
                              ? 'bg-[#111111] text-white border-[#111111]'
                              : 'bg-[#FBFBFA] text-[#555555] border-[#D5D5D0] hover:border-[#999999]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#333333]">
                      Project Details &amp; Goals <span className="text-[#E11D48]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell me about what you're working on, what's currently not working, target launch timeline, and key requirements..."
                      value={formData.projectDetails}
                      onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FBFBFA] border border-[#D5D5D0] rounded-md text-sm text-[#111111] placeholder:text-[#999999] focus:outline-hidden focus:border-[#111111] focus:ring-1 focus:ring-[#111111] resize-y"
                    />
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="w-full inline-flex items-center justify-center space-x-2 bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold py-3.5 px-6 rounded-md transition duration-150 shadow-xs text-sm group"
                  >
                    <span>Send Project Inquiry</span>
                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
