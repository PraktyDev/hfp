"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const faqs = [
  {
    question: "How does the matching process work?",
    answer: "We carefully pair students with host families based on shared interests, location, and compatibility. Our goal is to create a supportive and enriching environment for everyone involved.",
  },
  {
    question: "What are the responsibilities of a host family?",
    answer: "Host family provides safe welcoming home, emotional support, spiritual support with emphasis on christian principles, they also help students navigate their community and culture.",
  },
  {
    question: "Who is eligible to become a student participant?",
    answer: "Undergraduate in the University of Ibadan attending The Chapel of the Resurrection, U.I.",
  },
  {
    question: "Is there any financial support?",
    answer: "The host family project is not primarily for the provision of financial support, however, any financial needs noticed in participants are reported to the Women's Fellowship for possible attention.",
  },
  // {
  //   question: "What kind of support does the project offer?",
  //   answer: "We provide 24/7 dedicated support for both students and host families, including regular check-ins, mediation services, and access to local community resources.",
  // }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-10 bg-[var(--bg-main)] relative z-10 transition-colors duration-300">
      <div className="max-w-[800px] mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex px-3 py-1.5 mb-6 rounded-full theme-badge text-[12px] uppercase tracking-[0.04em] font-medium">
            Got Questions?
          </div>
          <h2 className="text-4xl md:text-5xl font-light tracking-[-0.04em] mb-4 heading-gradient">
            Frequently Asked Questions
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-[#9ea3aa] font-light max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about our program, the hosting experience, and student support.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className={cn(
                  "border rounded-2xl overflow-hidden transition-all duration-300",
                  isOpen 
                    ? "bg-white/95 dark:bg-white/5 border-black/15 dark:border-white/20 shadow-[0_10px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.2)]" 
                    : "bg-white/70 dark:bg-white/2 border-black/8 dark:border-white/10 hover:bg-white/90 dark:hover:bg-white/5 hover:border-black/12 dark:hover:border-white/15"
                )}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <span className={cn(
                    "font-medium text-lg tracking-[-0.01em] transition-colors duration-300",
                    isOpen ? "text-slate-950 dark:text-white" : "text-slate-800 dark:text-[#f4f5f6]"
                  )}>
                    {faq.question}
                  </span>
                  <div className={cn(
                    "shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-transform duration-300",
                    isOpen 
                      ? "rotate-180 bg-slate-200 dark:bg-white/10 border border-slate-300 dark:border-white/20 text-slate-900 dark:text-white" 
                      : "bg-slate-100 dark:bg-white/5 border border-black/8 dark:border-white/10 text-slate-600 dark:text-white/70"
                  )}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                <div 
                  className={cn(
                    "px-6 overflow-hidden transition-all duration-300 ease-in-out",
                    isOpen ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <p className="text-slate-600 dark:text-[#9ea3aa] font-light leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
