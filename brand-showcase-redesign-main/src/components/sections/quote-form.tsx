"use client";

import { useState } from "react";

const QuoteForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real app, you would handle form data submission here.
    setSubmitted(true);
  };

  return (
    <section className="bg-secondary py-20 lg:py-[90px]">
      <div className="container mx-auto px-6 max-w-[900px]">
        <div className="text-center">
          <h2 className="text-header-blue text-[40px] font-light leading-[1.4em] tracking-[0.05em] mb-[15px]">
            Request a Quote
          </h2>
          <p className="text-secondary-foreground text-base mb-10">
            Please take a moment to fill out the form.
          </p>
        </div>

        {submitted ? (
          <div className="text-center text-lg text-foreground py-10 font-body">
            Thanks for submitting!
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
              {/* Left Column */}
              <div className="flex flex-col gap-y-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm mb-2 text-foreground font-body">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    className="w-full bg-background border border-[#CCCCCC] rounded-none px-4 py-3 text-base h-[48px]"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm mb-2 text-foreground font-body">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    className="w-full bg-background border border-[#CCCCCC] rounded-none px-4 py-3 text-base h-[48px]"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm mb-2 text-foreground font-body">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-background border border-[#CCCCCC] rounded-none px-4 py-3 text-base h-[48px]"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm mb-2 text-foreground font-body">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full bg-background border border-[#CCCCCC] rounded-none px-4 py-3 text-base h-[48px]"
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="flex flex-col mt-4 md:mt-0">
                <label htmlFor="message" className="block text-sm mb-2 text-foreground font-body">
                  Leave us a message...
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="w-full flex-grow bg-background border border-[#CCCCCC] rounded-none px-4 py-3 text-base resize-none min-h-[200px] md:min-h-0"
                />
              </div>
            </div>

            <div className="mt-4">
              <button
                type="submit"
                className="w-full h-12 bg-primary text-primary-foreground text-base font-normal hover:opacity-90 transition-opacity rounded-none"
              >
                Submit
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default QuoteForm;