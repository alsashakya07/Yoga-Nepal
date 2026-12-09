/**
 * Central site configuration.
 * Change the WhatsApp number here only. Use international format, digits only
 * (country code first, no "+", spaces or dashes), e.g. "9779812345678".
 */
const WHATSAPP_NUMBER = "9779860657266";

/** Opening message template. {program} is replaced with the program name. */
const WHATSAPP_MESSAGE = "Hello Nepal Yoga! I am interested in {program}. Please share more details.";

/** Sample retreat data used by the "View Details" dialog (demonstration only). */
const RETREATS = {
  "retreat-1": {
    title: "7-Day Himalayan Yoga Retreat",
    location: "Pokhara, Nepal",
    duration: "7 Days",
    desc: "A gentle week built around daily yoga, guided meditation and unhurried time in nature.",
    items: ["Morning yoga and breathwork", "Guided meditation sessions", "Free time to explore and rest", "Small-group atmosphere"]
  },
  "retreat-2": {
    title: "10-Day Yoga & Meditation Retreat",
    location: "Kathmandu, Nepal",
    duration: "10 Days",
    desc: "A deeper immersion into traditional practice, pranayama and contemplative stillness.",
    items: ["Daily yoga and pranayama", "Extended meditation practice", "Cultural and spiritual context", "Reflection and journaling time"]
  },
  "retreat-3": {
    title: "14-Day Himalayan Wellness Journey",
    location: "Nepal",
    duration: "14 Days",
    desc: "A two-week journey that connects movement, breath and mindful living across mountain landscapes.",
    items: ["Yoga, meditation and breathwork", "Time in mountain landscapes", "Mindful, nourishing routines", "A slower pace to reset"]
  }
};
