import { photographs } from "@/content/photographs";

export const coverage = {
  areas: ["Bristol", "Bath", "West of England", "South West England"],
  introduction: "Most of our work is in the South West of England. We cater for events in Bristol, Bath and the wider West of England.",
  experience: "We’ve been the principal caterers at Castle Combe Circuit for over 40 years and at Bath City Football Club for over 25 years.",
};

export const cateringEnquiry = {
  title: "Planning an event?",
  description: "Tell us where and when it’s happening, how many people you expect and whether you need food for visitors, staff or both.",
  action: { label: "Make a catering enquiry", href: "/contact" },
};

export const services = [
  {
    id: "high-volume",
    title: "High-volume event catering",
    feature: {
      order: 4,
      summary: "We serve large crowds quickly, from the first orders of the day to the rush at half-time.",
      image: photographs.breakfast,
      alt: "Cooked breakfast with toast, sausages, bacon, beans and a fried egg",
    },
    description: "A short break in the programme can bring a whole crowd to the counter at once. Our teams are used to serving food quickly and keeping the quality consistent through the rush. We cater for one-off events and regular fixtures.",
    question: "When do you expect the biggest queues, and how long will people have to eat?",
  },
  {
    id: "motorsport",
    title: "Motorsport and sports venue catering",
    feature: {
      order: 1,
      title: "Motorsport catering",
      summary: "We serve spectators between races at Castle Combe Circuit, where we’re the principal caterers.",
      image: photographs.burgers,
      alt: "A stacked burger cut in half on a wooden board",
    },
    description: "We’ve been the principal caterers at Castle Combe Circuit for over 40 years. Spectators often come to the counter as soon as a race finishes. At Bath City Football Club, where we’ve been principal caterers for over 25 years, it’s the half-time whistle that brings the rush.",
    question: "Which breaks in your programme are likely to bring the most people to the counter?",
  },
  {
    id: "festivals",
    title: "Festival and outdoor event catering",
    feature: {
      order: 2,
      title: "Festival catering",
      summary: "We’ve traded at Glastonbury Festival and catered for security teams at Glastonbury, Reading and WOMAD.",
      image: photographs.sandwich,
      alt: "A hand holding a toasted sandwich with a melted cheese filling",
    },
    description: "We first traded at Glastonbury Festival, selling street food to festivalgoers. At an outdoor event, the main stage timetable can tell you a lot about when visitors will stop for food. Crew meals follow a different timetable, set by staff breaks.",
    question: "Will you need public food stalls, meals for your crew or a mix of both?",
  },
  {
    id: "trailers",
    title: "Mobile catering trailers",
    feature: {
      order: 3,
      summary: "Our mobile catering trailers give visitors a place to buy street food close to the action.",
      image: photographs.van,
      alt: "Blue and white catering van parked outdoors",
    },
    description: "Our team serves food from mobile catering trailers at outdoor events and sporting venues. At a large showground, for example, a trailer near the main ring can save visitors a long walk back to the entrance for lunch.",
    question: "Where will people gather, and what space and access do you have for a trailer?",
  },
  {
    id: "staff",
    title: "Corporate and staff catering",
    feature: {
      order: 6,
      summary: "We provide corporate event catering and meals for staff, event crews and security teams.",
      image: photographs.platter,
      alt: "Eggs, sausages, hash browns and toast on a breakfast platter",
    },
    description: "At a company event, everyone might stop for lunch together. With staff and crew catering, it’s often a question of how many people come off shift at once. We’ve provided meals for security teams at Glastonbury, Reading and WOMAD.",
    question: "How many people will be on each shift, and when can they break for a meal?",
  },
  {
    id: "shows",
    title: "Catering for exhibitions, shows and public events",
    feature: {
      order: 5,
      title: "Shows and exhibitions",
      summary: "We plan food service around the showground layout and the busiest breaks in your programme.",
      image: photographs.counter,
      alt: "A server at the hatch of a red and white coffee trailer",
    },
    description: "When we plan exhibition catering, we look at the layout as well as the programme. Visitors might stop for food as they browse the stands or arrive together when a demonstration finishes.",
    question: "Where do visitors enter and leave, and which parts of the programme draw the largest crowds?",
  },
];
