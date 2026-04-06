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
    answer: "Host families provide a safe, welcoming home, daily meals, and emotional support. They also help students navigate their new community and culture.",
  },
  {
    question: "Who is eligible to become a student participant?",
    answer: "Students typically range from high school to university level who are seeking an immersive cultural experience or pursuing their studies internationally.",
  },
  {
    question: "Is there any financial support provided?",
    answer: "Yes, we offer various stipends and financial assistance programs to help cover the costs of hosting a student. Please refer to our financial guidelines for detailed information.",
  },
  {
    question: "What kind of support does the project offer?",
    answer: "We provide 24/7 dedicated support for both students and host families, including regular check-ins, mediation services, and access to local community resources.",
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-10 bg-[#1e1f22] relative z-10">
      <div className="max-w-[800px] mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex px-3 py-1.5 mb-6 rounded-full bg-white/5 border border-white/10 text-[12px] text-[#9ea3aa] uppercase tracking-[0.04em]">
            Got Questions?
          </div>
          <h2 
            className="text-4xl md:text-5xl font-light tracking-[-0.04em] mb-4"
            style={{
              background: "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Frequently Asked Questions
          </h2>
          <p className="text-sm md:text-base text-[#9ea3aa] font-light max-w-2xl mx-auto leading-relaxed">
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
                  "border border-white/10 rounded-2xl bg-white/2 overflow-hidden transition-all duration-300",
                  isOpen ? "bg-white/5 border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.2)]" : "hover:bg-white/5 hover:border-white/15"
                )}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className={cn(
                    "font-medium text-lg tracking-[-0.01em] transition-colors duration-300",
                    isOpen ? "text-white" : "text-[#f4f5f6]"
                  )}>
                    {faq.question}
                  </span>
                  <div className={cn(
                    "shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 transition-transform duration-300",
                    isOpen && "rotate-180 bg-white/10 border-white/20"
                  )}>
                    <ChevronDown className="w-4 h-4 text-white/70" />
                  </div>
                </button>
                <div 
                  className={cn(
                    "px-6 overflow-hidden transition-all duration-300 ease-in-out",
                    isOpen ? "max-h-40 pb-5 opacity-100" : "max-h-0 opacity-0"
                  )}
                >
                  <p className="text-[#9ea3aa] font-light leading-relaxed">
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
