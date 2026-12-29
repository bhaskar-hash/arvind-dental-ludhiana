import { business } from "./business";
import { doctor } from "./doctor";
import { formatRupees, implantFromFee, priceGuide, routineFees } from "./pricing";

/**
 * "At a glance" facts for a treatment page: short, checkable lines that answer
 * the usual first questions (who, how much, where, when). Built only from data
 * the clinic has confirmed elsewhere in lib/, so nothing here is new.
 */
export function serviceFacts(slug: string): { label: string; value: string }[] {
  const crownFrom = (item: string) => priceGuide.find((p) => p.item === item)?.price;
  const zirconia = crownFrom("Zirconia crown");
  const pfm = crownFrom("PFM crown");

  const cost =
    slug === "dental-implants"
      ? `From ${formatRupees(implantFromFee)} per implant; your total in writing after an examination`
      : slug === "crowns" && zirconia && pfm
        ? `Zirconia from ${formatRupees(zirconia)}, PFM from ${formatRupees(pfm)} per tooth`
        : slug === "teeth-cleaning"
          ? `${formatRupees(routineFees.cleaning)} for scaling and polishing; heavy build-up may need a second visit`
          : slug === "paediatric-dentistry" || slug === "emergency-dental-care"
            ? `Check-up ${formatRupees(routineFees.checkup)}; any treatment priced before it starts`
            : "Written estimate after an examination, before treatment starts";

  return [
    { label: "Treated by", value: `${doctor.name}, ${doctor.credentialsShort}${doctor.registration ? ` · ${doctor.registration}` : ""}` },
    { label: "Cost", value: cost },
    { label: "First step", value: `Examination with Dr. Sahu, ${formatRupees(routineFees.checkup)}` },
    { label: "Where", value: `${business.streetAddress}, ${business.addressLocality} · ${business.landmark}` },
    { label: "Hours", value: business.openingHours.join(" · ") },
    { label: "Languages", value: business.languages.join(", ") },
  ];
}
