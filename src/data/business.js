// Real business details — taken from the shop's Google Maps listing and its signboard.
export const BUSINESS = {
  name: "K2D2 Batteries",
  fullName: "K2D2 Batteries and Motor Pumps",
  phoneTel: "+917200025072",
  phoneDisplay: "+91 72000 25072",
  email: "k2d2.batteries@gmail.com",
  hours: "8 AM – 8 PM",
  hoursLong: "Every day, 8:00 AM – 8:00 PM",
  addressLines: ["Plot No. 13, Anand Nagar Phase II", "Kolambakkam, Chengalpattu", "Tamil Nadu 603308"],
  addressOneLine: "Plot No. 13, Anand Nagar Phase II, Kolambakkam, Chengalpattu, Tamil Nadu 603308",
  mapsUrl: "https://maps.google.com/?cid=17983127562110449131",
  mapsEmbed: "https://maps.google.com/maps?q=12.6032579,79.925187&z=17&output=embed",
  lat: 12.6032579,
  lng: 79.925187,
  site: "https://k2d2.vercel.app",
};

export const BATTERY_BRANDS = ["Exide", "Amaron", "Microtek", "Luminous"];
export const PURIFIER_BRANDS = ["Dolphin", "Aqua Sonnet"];

export function whatsapp(message) {
  return `https://wa.me/917200025072?text=${encodeURIComponent(message)}`;
}
