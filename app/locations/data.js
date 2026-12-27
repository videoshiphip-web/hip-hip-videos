/* =========================================
   CONTACT NUMBERS: change them here only.
   The dummy numbers show on the website but are not clickable.
   Once you type a real number, it becomes clickable by itself.
========================================= */

export const contacts = {
  usa: "+1 000 000 0000",
  uae: "+971 00 000 0000",
  uk: "+44 0000 000000",
  "saudi-arabia": "+966 00 000 0000",
  india: "+91 63010 22795",
};

export const headOffice = {
  phone: "+91 63010 22795",
  whatsapp: "916301022795",
  email: "info@hiphipvideos.com",
  address:
    "Sattva Magnus Commercial Building, Shaikpet, Jubilee Hills, Hyderabad, Telangana 500008",
};

// Returns a phone link, or null while the number is still a dummy.
export function phoneLink(phone) {
  if (!phone || /^\+\d{1,3}( 0+)+$/.test(phone)) return null;
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

// The list shown in the Locations menu.
export const locationLinks = [
  { name: "United States", href: "/locations/usa" },
  { name: "UAE", href: "/locations/uae" },
  { name: "United Kingdom", href: "/locations/uk" },
  { name: "Saudi Arabia", href: "/locations/saudi-arabia" },
  { name: "India", href: "/locations/india" },
  { name: "Hyderabad (Head Office)", href: "/locations/india/hyderabad" },
];
