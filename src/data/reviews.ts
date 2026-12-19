// Google reviews shown on the homepage. Copy them exactly as Google shows them
// (text and the reviewer's name), newest first. The link opens the Business Profile.
export const googleReviewsUrl = 'https://share.google/Shycqyc3DYoD1z9DR';

export interface Review {
  quote: string;
  name: string;
  /** Business and role, or how they know Joe. */
  role: string;
}

export const reviews: Review[] = [
  {
    quote:
      'Really is talented at his job helped me make a website and walked me through the whole way. If I could I would recommend this guy to everybody who needs help making a website for their business he works wonders and is very good at communicating!',
    name: 'Sebastian Florencia',
    role: 'Owner, Sebas Pros Lawn Care',
  },
  {
    quote:
      'Worked with Joe on multiple custom website projects. Quick to reply. Doesn’t need to be explained every little detail and knows how to solve any problem I throw at him. Looking forward to my next opportunity to work with him.',
    name: 'Mike Stasz',
    role: 'Stasz Media & Marketing',
  },
  {
    quote: 'Joe’s work is impeccable. He’s a real pro. Highly recommended.',
    name: 'Josh Hoetger',
    role: 'Owner, JH Claims Solution',
  },
  {
    quote:
      'The TriStorm Team loves working with Joe! He created our website and truly took the time to understand our company and brand.',
    name: 'TriStorm Restoration',
    role: 'Google review from the TriStorm team',
  },
  {
    quote:
      'Joe made my business website and I couldn’t be happier. He was professional, responsive, and truly understood my vision. The final product looks amazing and functions perfectly. I highly recommend working with him!',
    name: 'Hannah Hoetger',
    role: 'Owner, TriStorm Restoration',
  },
];
