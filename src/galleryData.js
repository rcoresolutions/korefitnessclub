// Pure data (no imports) so vite.config.js can also use it for the sitemap.
// Photos: put .webp files in public/gallery/. Videos: put .mp4 in public/gallery/videos/ plus a poster image.
// Order = column 1 (top to bottom), then column 2, then column 3 on desktop (keeps the masonry balanced).
export const gallery = [
  {
    id: 4,
    type: "photo",
    title: "Main Training Studio",
    alt: "Spacious main training studio with dumbbells, kettlebells and yoga mats at Kore Fitness Club",
    src: "/gallery/kore-fitness-4-main-training-studio.webp",
    thumb: "/gallery/kore-fitness-4-main-training-studio-thumb.webp",
    width: 1280,
    height: 960,
    thumbWidth: 700,
    thumbHeight: 525
  },
  {
    id: 3,
    type: "photo",
    title: "Kore Fitness Signature Wall",
    alt: "Kore Fitness painted height-chart wall in the female-only gym in Gulshan-e-Maymar, Karachi",
    src: "/gallery/kore-fitness-3-kore-fitness-height-wall.webp",
    thumb: "/gallery/kore-fitness-3-kore-fitness-height-wall-thumb.webp",
    width: 960,
    height: 1280,
    thumbWidth: 525,
    thumbHeight: 700
  },
  {
    id: 1,
    type: "photo",
    title: "Cardio & Training Area",
    alt: "Cardio equipment, exercise balls and a Be Stronger Than Your Excuses wall at Kore Fitness Club in Karachi",
    src: "/gallery/kore-fitness-1-cardio-equipment-area.webp",
    thumb: "/gallery/kore-fitness-1-cardio-equipment-area-thumb.webp",
    width: 1600,
    height: 1200,
    thumbWidth: 700,
    thumbHeight: 525
  },
  {
    id: 2,
    type: "photo",
    title: "Motivation Wall",
    alt: "Motivation wall with No Limits, Focus and Commitment quotes inside Kore Fitness Club gym",
    src: "/gallery/kore-fitness-2-motivation-wall-no-limits.webp",
    thumb: "/gallery/kore-fitness-2-motivation-wall-no-limits-thumb.webp",
    width: 1280,
    height: 960,
    thumbWidth: 700,
    thumbHeight: 525
  },
  {
    id: 5,
    type: "photo",
    title: "Elliptical Cross Trainers",
    alt: "Elliptical cross trainers for cardio workouts at the ladies gym Kore Fitness Club",
    src: "/gallery/kore-fitness-5-elliptical-cross-trainers.webp",
    thumb: "/gallery/kore-fitness-5-elliptical-cross-trainers-thumb.webp",
    width: 1200,
    height: 1600,
    thumbWidth: 525,
    thumbHeight: 700
  },
  {
    id: 12,
    type: "video",
    title: "Balance Training",
    alt: "Balance training on a half dome balance trainer at Kore Fitness Club",
    src: "/gallery/videos/kore-fitness-balance-training.mp4",
    poster: "/gallery/kore-fitness-balance-training-poster.webp",
    thumb: "/gallery/kore-fitness-balance-training-poster.webp",
    width: 478,
    height: 786,
    thumbWidth: 478,
    thumbHeight: 786,
    duration: 8
  },
  {
    id: 6,
    type: "photo",
    title: "Chair Workout Studio",
    alt: "Chair workout and group class area at Kore Fitness Club, a women-only fitness studio in Karachi",
    src: "/gallery/kore-fitness-6-chair-workout-studio.webp",
    thumb: "/gallery/kore-fitness-6-chair-workout-studio-thumb.webp",
    width: 1200,
    height: 1600,
    thumbWidth: 525,
    thumbHeight: 700
  },
  {
    id: 7,
    type: "photo",
    title: "Kettlebell, Ab Wheel & Push-up Bars",
    alt: "Pink kettlebell, ab wheel and push-up bars used for core and strength training",
    src: "/gallery/kore-fitness-7-kettlebell-ab-wheel-pushup-bars.webp",
    thumb: "/gallery/kore-fitness-7-kettlebell-ab-wheel-pushup-bars-thumb.webp",
    width: 1200,
    height: 1600,
    thumbWidth: 525,
    thumbHeight: 700
  },
  {
    id: 10,
    type: "photo",
    title: "Our Promise",
    alt: "Kore Fitness Club wall message: top-notch training facilities and personalized fitness programs to help you transform your body and mind",
    src: "/gallery/kore-fitness-10-mission-wall.webp",
    thumb: "/gallery/kore-fitness-10-mission-wall-thumb.webp",
    width: 960,
    height: 1280,
    thumbWidth: 525,
    thumbHeight: 700
  },
  {
    id: 8,
    type: "photo",
    title: "Free Weights Zone",
    alt: "Dumbbells, kettlebells and weight racks in the free weights zone at Kore Fitness Club",
    src: "/gallery/kore-fitness-8-dumbbells-kettlebells-zone.webp",
    thumb: "/gallery/kore-fitness-8-dumbbells-kettlebells-zone-thumb.webp",
    width: 1200,
    height: 1600,
    thumbWidth: 525,
    thumbHeight: 700
  },
  {
    id: 13,
    type: "video",
    title: "Equipment Tour",
    alt: "Short tour of ab wheels, push-up bars, kettlebells and dumbbell racks at Kore Fitness Club",
    src: "/gallery/videos/kore-fitness-equipment-tour.mp4",
    poster: "/gallery/kore-fitness-equipment-tour-poster.webp",
    thumb: "/gallery/kore-fitness-equipment-tour-poster.webp",
    width: 478,
    height: 786,
    thumbWidth: 478,
    thumbHeight: 786,
    duration: 8
  },
  {
    id: 9,
    type: "photo",
    title: "Yoga Mats & Motivation Wall",
    alt: "Yoga mats and dumbbell racks below the motivation wall at Kore Fitness Club",
    src: "/gallery/kore-fitness-9-yoga-mats-motivation-wall.webp",
    thumb: "/gallery/kore-fitness-9-yoga-mats-motivation-wall-thumb.webp",
    width: 1200,
    height: 1600,
    thumbWidth: 525,
    thumbHeight: 700
  }
];
