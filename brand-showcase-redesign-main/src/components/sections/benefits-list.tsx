import React from 'react';

const benefits = [
  "\u00A0Fragrance last longer up to 365 days*",
  "The pH-neutral formulation of this product ensures its safety for individuals with sensitive skin.",
  "Better penetrate into fibers to dissolve and remove tough stains",
  "Preserve performance wickability and stretch.",
  "Provide fresh smell and kill germ even dry under shade.",
  "Prevent cloth from staining during washing",
  "Emerge whiter cloth than usual",
  "Works well on oil and grease stains 3 times better than powder",
  "Clear usage guidance to prevent under or overdose"
];

const BenefitsList = () => {
  return (
    <section className="bg-background pb-20 font-primary">
      <div className="container">
        <div className="max-w-[850px] mx-auto">
          <ul className="list-disc pl-8 space-y-3 text-foreground text-base font-light" style={{ lineHeight: '1.6em' }}>
            {benefits.map((benefit, index) => (
              <li key={index}>
                {benefit}
              </li>
            ))}
          </ul>

          <p className="text-left text-secondary-foreground text-sm italic mt-8 font-light" style={{ lineHeight: '1.5em' }}>
            *{'\u00A0'} The extended fragrance duration of up to 365 days* applies specifically to OKA Refresh variant. It is contingent upon certain conditions, including storing the clothes in a closed cabinet after washing and may also vary based on the fabric type.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BenefitsList;