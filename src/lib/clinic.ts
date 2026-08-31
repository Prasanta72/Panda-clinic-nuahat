export const CLINIC = {
  name: "Panda Dental Clinic",
  category: "Dental Clinic",
  tagline: "Healthy Smile, Happy Life",
  doctor: {
    name: "Dr. Bishnu Prasad Panda",
    title: "Dental Surgeon",
  },
  rating: "5.0",
  reviewCount: 22,
  addressLines: ["Nayahat, Nayahat, near gramya bank", "Nua Hata, Odisha 752107, India"],
  addressFull: "Nayahat, Nayahat, near gramya bank, Nua Hata, Odisha 752107, India",
  addressShort: "Nayahat, Nua Hata, Odisha",
  phoneDisplay: "088952 76563",
  phoneTel: "+918895276563",
  whatsapp: "918895276563",
} as const;

export const LINKS = {
  call: `tel:${CLINIC.phoneTel}`,
  whatsapp: `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(
    "Hello Panda Dental Clinic, I would like to request an appointment."
  )}`,
  // Map deep links pair the verified listing name with the verified street
  // address so the destination always resolves to the real clinic.
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    "Panda Dental Clinic, Nayahat, near gramya bank, Nua Hata, Odisha 752107, India"
  )}`,
  reviews: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "Panda Dental Clinic, Nayahat, near gramya bank, Nua Hata, Odisha 752107"
  )}`,
  mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(
    "Panda Dental Clinic, Nayahat, near gramya bank, Nua Hata, Odisha 752107"
  )}&z=15&output=embed`,
};

/**
 * Canonical source of every real photograph, doctor portrait and the official
 * logo. Each entry is the exact raw GitHub URL supplied by the clinic.
 *
 * The site serves an optimised WebP copy of the same file from /img for speed
 * on mobile data, and falls back to the raw URL below automatically if the
 * local copy is ever unavailable — so the real assets always render.
 */
const GH = "https://raw.githubusercontent.com/Prasanta72/Panda-doctor/refs/heads/main";

export const REMOTE: Record<string, string> = {
  logo: `${GH}/file_000000003a948211ae51b3f877ca0fb1.png`,
  "hero-room": `${GH}/file_00000000470081fabdea7527fb71c0dd.png`,
  "about-room": `${GH}/file_00000000690c81faaafcf5200dbc9432.png`,
  "treatment-chair": `${GH}/file_00000000707c8211be0c3a4a2722d9e1.png`,
  "scaler-cabinet": `${GH}/file_0000000079c8821190299b39aef5f213.png`,
  doctor: `${GH}/file_0000000039ec821189af411990bbe378.png`,
  "clinic-interior": `${GH}/file_00000000a0688211a02bc8ed096a829b.png`,
  "xray-machine": `${GH}/file_00000000ae208211937ea07e7be73378.png`,
  autoclave: `${GH}/file_00000000e54c8211b8e663d76f705ce5.png`,
};

export const NAV = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Treatments", id: "treatments" },
  { label: "Clinic", id: "clinic" },
  { label: "Doctor", id: "doctor" },
  { label: "Reviews", id: "reviews" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
] as const;

export type Treatment = {
  id: string;
  index: string;
  title: string;
  short: string;
  body: string;
  image: string;
  alt: string;
};

export const TREATMENTS: Treatment[] = [
  {
    id: "root-canal",
    index: "01",
    title: "Root Canal",
    short: "Saving the natural tooth",
    body: "Careful, unhurried root canal treatment aimed at relieving pain and keeping your natural tooth in function for as long as possible.",
    image: "xray-machine",
    alt: "Dental X-ray machine used at Panda Dental Clinic for root canal diagnosis",
  },
  {
    id: "cosmetic",
    index: "02",
    title: "Cosmetic Dental Treatment",
    short: "Refining how your smile reads",
    body: "Treatment planned around your own facial proportions and the way you actually smile, so the result looks natural rather than applied.",
    image: "clinic-interior",
    alt: "Working counter and clinical reference charts at Panda Dental Clinic",
  },
  {
    id: "implant",
    index: "03",
    title: "Dental Implant",
    short: "Replacing a missing tooth",
    body: "A fixed replacement for a missing tooth, planned step by step and reviewed with you before anything begins.",
    image: "treatment-chair",
    alt: "Dental chair and operating light inside the Panda Dental Clinic treatment room",
  },
  {
    id: "braces",
    index: "04",
    title: "Orthodontic / Braces",
    short: "Alignment, over time",
    body: "Gradual correction of crowding and bite position, with regular reviews so you always know where the treatment stands.",
    image: "hero-room",
    alt: "Treatment room at Panda Dental Clinic with dental chair and clinic signage",
  },
  {
    id: "crowns",
    index: "05",
    title: "Crowns & Bridges",
    short: "Rebuilding form and function",
    body: "Restoring damaged or missing teeth so that chewing, speech and appearance return to something that feels ordinary again.",
    image: "autoclave",
    alt: "Clinical autoclave used for sterilising dental instruments at the clinic",
  },
  {
    id: "periodontal",
    index: "06",
    title: "Periodontal Treatment",
    short: "Care for the gums",
    body: "Treatment focused on gum health and the supporting tissue around your teeth, with guidance on maintaining it at home.",
    image: "scaler-cabinet",
    alt: "Ultrasonic scaler unit and supply cabinet used for periodontal care",
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  category: "Clinic" | "Treatment Room" | "Equipment" | "Doctor";
  caption: string;
  portrait?: boolean;
};

export const GALLERY: GalleryItem[] = [
  {
    src: "clinic-interior",
    alt: "Interior of Panda Dental Clinic showing the working counter, cabinet and clinical reference charts",
    category: "Clinic",
    caption: "Working counter and clinical charts",
  },
  {
    src: "hero-room",
    alt: "Panda Dental Clinic treatment room with the illuminated clinic sign, dental chair and operating light",
    category: "Treatment Room",
    caption: "Treatment room \u00b7 clinic signage and dental chair",
  },
  {
    src: "about-room",
    alt: "Treatment bay at Panda Dental Clinic with the dental chair prepared, chairside monitor and overhead operating light",
    category: "Treatment Room",
    caption: "Treatment bay \u00b7 chairside monitor and light",
  },
  {
    src: "treatment-chair",
    alt: "Dental chair, operating light and delivery unit prepared for a patient",
    category: "Treatment Room",
    caption: "Chair prepared before an appointment",
  },
  {
    src: "xray-machine",
    alt: "Wall mounted dental X-ray machine at Panda Dental Clinic",
    category: "Equipment",
    caption: "Dental X-ray unit",
  },
  {
    src: "autoclave",
    alt: "Clinical autoclave used for sterilising dental instruments",
    category: "Equipment",
    caption: "Autoclave for instrument sterilisation",
  },
  {
    src: "scaler-cabinet",
    alt: "Ultrasonic scaler unit beside the clinic supply cabinet and wash basin",
    category: "Equipment",
    caption: "Ultrasonic scaler and supply cabinet",
  },
  {
    src: "doctor",
    alt: "Dr. Bishnu Prasad Panda, Dental Surgeon, at Panda Dental Clinic",
    category: "Doctor",
    caption: "Dr. Bishnu Prasad Panda \u00b7 Dental Surgeon",
    portrait: true,
  },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Clinic",
  "Treatment Room",
  "Equipment",
  "Doctor",
] as const;
