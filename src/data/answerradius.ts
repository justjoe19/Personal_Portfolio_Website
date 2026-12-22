// One place for the AnswerRadius facts that appear on several pages. Change them here, and also:
//  - on answerradius.io (a separate project, not shared),
//  - in public/llms.txt and public/llms-full.txt (plain text, cannot import this file), and
//  - in GEMINI.md.
export const answerRadius = {
  url: 'https://answerradius.io',
  monthlyPrice: 300,
  includedMinutes: 400,
  setupFee: 500,
  demoPhone: '(574) 406-1554',
  demoTel: 'tel:+15744061554',
  // Ready-made wording, so every page says it the same way.
  get perMonth() { return `$${this.monthlyPrice}/month`; },
  get perMo() { return `$${this.monthlyPrice}/mo`; },
  get pricingSummary() { return `$${this.monthlyPrice} a month with ${this.includedMinutes} call minutes included. The first week is free.`; },
  get setupSummary() { return `The first week is free, then $${this.monthlyPrice} a month with a one-time $${this.setupFee} setup fee.`; },
  get includedMinutesLabel() { return `${this.includedMinutes} call minutes included`; },
  get costAnswer() {
    return `AnswerRadius is $${this.monthlyPrice} per month with ${this.includedMinutes} call minutes included, plus a one-time $${this.setupFee} setup fee. The first week is free. It works with the phone number you already have, so customers keep calling the same number.`;
  },
  get offerDescription() {
    return `Optional AI receptionist that answers business calls 24/7 in English and Spanish, takes messages, connects emergencies, and sends each call's details by phone alert and email. $${this.monthlyPrice}/month with ${this.includedMinutes} minutes included; first week free.`;
  },
};
