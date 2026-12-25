export const SITE_URL = "https://movindem.fr";
export const PHONE_DISPLAY = "01 86 76 07 64";
export const PHONE_HREF = "tel:+33186760764";
export const CORE_SERVICES = [
  { href: "/pianos", label: "Transport de piano" },
  { href: "/#specialites", label: "Transfert administratif" },
  { href: "/#services", label: "Emballage et montage des meubles" },
];
export const NATIONAL_ROUTES = ["paris-lyon","paris-marseille","paris-bordeaux","paris-toulouse","paris-nantes","paris-lille","paris-strasbourg","paris-nice","lyon-marseille","bordeaux-toulouse"];
export const PRIORITY_CITIES = [
  { dept: "60", city: "senlis" }, { dept: "60", city: "compiegne" }, { dept: "60", city: "creil" },
  { dept: "75", city: "paris" }, { dept: "69", city: "lyon" }, { dept: "13", city: "marseille" },
  { dept: "33", city: "bordeaux" }, { dept: "31", city: "toulouse" }, { dept: "44", city: "nantes" }, { dept: "59", city: "lille" }, { dept: "78", city: "versailles" }, { dept: "67", city: "strasbourg" }, { dept: "06", city: "nice" },
];
const CITY_NAMES: Record<string, string> = { compiegne: "Compiègne" };
export function cityName(slug: string) { return CITY_NAMES[slug] ?? slug.charAt(0).toUpperCase() + slug.slice(1); }
