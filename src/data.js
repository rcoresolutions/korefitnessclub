
import {
  Dumbbell,
  Timer,
  Activity,
  Users,
  ShieldCheck,
  HeartPulse,
  CircleDot,
  Armchair,
  Flower2,
  Music2,
  SlidersHorizontal,
  BrickWall
} from "lucide-react";

export const brand = {
  name: "Kore Fitness Club",
  founder: "Mrs Tajammul",

  phone: "+92 334 2781380",
  whatsapp: "923342781380",
  email: "Kaneezefarwa035@gmail.com",

  address:
    "Shop no# F-24 Al Zohra Shopping Mall, Near Gate no# 2 Gulshan e Maymar, Karachi, Sindh, Pakistan",

  hours:
    "Monday - Friday | Morning: 9:00 AM - 10:30 AM | Evening: 7:00 PM - 8:30 PM",

  seniorWomenClasses: {
    days: "Friday & Saturday",
    frequency: "2 Days a Week",
    fridayTiming: "5:30 PM - 7:00 PM",
    saturdayTiming: "4:30 PM - 6:00 PM",
    monthlyCharges: "Rs. 1500",
    admissionFee: "No Admission Fees"
  }
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/trainers", label: "Trainers" },
  { to: "/gallery", label: "Gallery" },
  { to: "/plans", label: "Plans" },
  { to: "/contact", label: "Contact" }
];

export const stats = [
  {
    icon: Users,
    value: "25",
    label: "Active Members"
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Women Only"
  }
];

export const facilities = [
  {
    icon: HeartPulse,
    title: "Cardio",
    text: "Improve your stamina, heart health and overall fitness with cardio workouts."
  },
  {
    icon: Activity,
    title: "Core Workout",
    text: "Build core strength, improve balance and strengthen your abdominal muscles."
  },
  {
    icon: CircleDot,
    title: "Ball Workout",
    text: "Enjoy dynamic ball exercises to improve flexibility, coordination and strength."
  },
  {
    icon: Armchair,
    title: "Pilates Chair Workout",
    text: "Improve posture, stability, flexibility and muscle control with specialized chair exercises."
  },
  {
    icon: Timer,
    title: "Tabata Workout",
    text: "Boost your stamina, burn calories and improve endurance with high-intensity interval training."
  },
  {
    icon: Flower2,
    title: "Power Yoga",
    text: "Build flexibility, balance and strength through energizing power yoga sessions."
  },
  {
    icon: Dumbbell,
    title: "Bamboo Stick Workout",
    text: "Practice full-body movements using bamboo sticks to improve coordination and mobility."
  },
  {
    icon: Music2,
    title: "Zumba",
    text: "Enjoy fun dance-based fitness sessions that keep you active and energetic."
  },
  {
    icon: SlidersHorizontal,
    title: "Slider Workout",
    text: "Challenge your muscles with sliding exercises that improve stability, balance and body control."
  },
  {
    icon: BrickWall,
    title: "Wall Workout",
    text: "Build strength, improve balance and tone your muscles with effective wall exercises."
  }
];

export const trainers = [
  {
    slug: "mrs-tajammul",
    name: "Mrs Tajammul",
    role: "Founder and Head Trainer",
    bio: "Mrs Tajammul founded Kore Fitness Club and personally trains every member. She is dedicated to giving women a safe, private and motivating space to build strength, confidence and a healthier lifestyle.",
    specialties: [
      "Strength Training",
      "Functional Fitness",
      "Personal Coaching"
    ],
    schedule:
      "Monday - Friday, 9:00 AM - 10:30 AM and 7:00 PM - 8:30 PM"
  }
];

export const plans = [
  {
    name: "Admission",
    price: "Rs. 1500",
    period: "/ admission",
    features: [
      "One-Time Registration Fee",
      "Non-Refundable Admission Fee",
      "Gym Rules & Guidelines Briefing"
    ]
  },
  {
    name: "Monthly",
    price: "Rs. 3000",
    period: "/ month",
    features: [
      "Full Gym Access",
      "Access to Gym Equipment",
      "Cardio & Weight Training"
    ]
  },
  {
    name: "Senior Women's Classes",
    price: "Rs. 1500",
    period: "/ month",
    features: [
      "Friday & Saturday Classes",
      "2 Days a Week",
      "Friday: 5:30 PM - 7:00 PM",
      "Saturday: 4:30 PM - 6:00 PM",
      "No Admission Fees"
    ]
  }
];

export { gallery } from "./galleryData.js";
