export type Testimonial = {
  name: string;
  role: string;
  type: "client" | "student";
  quote: string;
  rating: number;
  image?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    role: "Bride, Kota",
    type: "client",
    quote:
      "My bridal makeup was beyond perfect. It lasted the entire day and every photo turned out stunning. The whole team made me feel so special.",
    rating: 5,
  },
  {
    name: "Anjali Mehta",
    role: "Diploma Graduate",
    type: "student",
    quote:
      "The Advanced & Bridal course changed my life. I now run my own studio in Kota. The trainers are incredibly patient and truly skilled.",
    rating: 5,
  },
  {
    name: "Ritu Agarwal",
    role: "Party Makeup Client",
    type: "client",
    quote:
      "Best makeover studio in Kota, hands down. The HD makeup was flawless and looked so natural. Highly recommend for any occasion.",
    rating: 5,
  },
  {
    name: "Sneha Jain",
    role: "Basic Makeup Student",
    type: "student",
    quote:
      "I joined to learn self-makeup and left with real professional skills. Small batches mean you get proper personal attention.",
    rating: 5,
  },
  {
    name: "Kavita Rathore",
    role: "Pre-Bridal Client",
    type: "client",
    quote:
      "The pre-bridal package gave me a glow I didn't know I had. Every session was relaxing and the results were visible. Thank you so much!",
    rating: 5,
  },
  {
    name: "Deepika Verma",
    role: "Hair Styling Student",
    type: "student",
    quote:
      "Learnt bridal updos and braiding I never thought I could master. The hands-on model practice made all the difference.",
    rating: 5,
  },
];
