/**
 * Pages from health authorities that treatment pages and articles link to.
 *
 * Every link was opened and read on 21 or 30 Dec 2026. Add only public health
 * bodies, universities or professional associations, and open the link first.
 */

export interface Source {
  title: string;
  publisher: string;
  url: string;
}

export const SOURCES = {
  whoOralHealth: { title: "Oral health (fact sheet)", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/oral-health" },
  whoFluoride: { title: "Inadequate or excess fluoride: a major public health concern", publisher: "World Health Organization", url: "https://www.who.int/publications/i/item/WHO-CED-PHE-EPE-19.4.5" },
  nhsRootCanal: { title: "Root canal treatment", publisher: "NHS", url: "https://www.nhs.uk/tests-and-treatments/root-canal-treatment/" },
  nhsDentures: { title: "Dentures (false teeth)", publisher: "NHS", url: "https://www.nhs.uk/tests-and-treatments/dentures/" },
  nhsWhitening: { title: "Teeth whitening", publisher: "NHS", url: "https://www.nhs.uk/tests-and-treatments/teeth-whitening/" },
  nhsToothache: { title: "Toothache", publisher: "NHS", url: "https://www.nhs.uk/symptoms/toothache/" },
  nhsAbscess: { title: "Dental abscess", publisher: "NHS", url: "https://www.nhs.uk/conditions/dental-abscess/" },
  nhsWisdom: { title: "Wisdom tooth removal", publisher: "NHS", url: "https://www.nhs.uk/tests-and-treatments/wisdom-tooth-removal/" },
  nhsGrinding: { title: "Teeth grinding (bruxism)", publisher: "NHS", url: "https://www.nhs.uk/conditions/teeth-grinding/" },
  nhsChildren: { title: "Children's teeth", publisher: "NHS", url: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/taking-care-of-childrens-teeth/" },
  nhsGum: { title: "Gum disease", publisher: "NHS", url: "https://www.nhs.uk/conditions/gum-disease/" },
  nhsBraces: { title: "Braces", publisher: "NHS", url: "https://www.nhs.uk/tests-and-treatments/orthodontics/" },
  nhsCheckups: { title: "Dental check-ups", publisher: "NHS", url: "https://www.nhs.uk/live-well/healthy-teeth-and-gums/dental-check-ups/" },
  aaeRootCanal: { title: "What is a root canal?", publisher: "American Association of Endodontists", url: "https://www.aae.org/patients/root-canal-treatment/what-is-a-root-canal/" },
  ohfImplants: { title: "Understanding dental implants", publisher: "Oral Health Foundation", url: "https://www.dentalhealth.org/dental-implants" },
  ohfDentures: { title: "Dentures", publisher: "Oral Health Foundation", url: "https://www.dentalhealth.org/dentures" },
  adaImplants: { title: "Implants", publisher: "American Dental Association (MouthHealthy)", url: "https://www.mouthhealthy.org/all-topics-a-z/implants" },
  ccImplants: { title: "Dental implants: types, purpose and benefits", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/10903-dental-implants" },
  ccCrowns: { title: "Dental crowns: types, procedure and care", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/10923-dental-crowns" },
  ccBridges: { title: "Dental bridges: types and who needs them", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/10921-dental-bridges" },
  ohfSensitive: { title: "Sensitive teeth", publisher: "Oral Health Foundation", url: "https://www.dentalhealth.org/sensitive-teeth" },
  adaSensitive: { title: "Sensitive teeth", publisher: "American Dental Association (MouthHealthy)", url: "https://www.mouthhealthy.org/all-topics-a-z/sensitive-teeth" },
  ohfGum: { title: "Bleeding gums: recognise and treat gum disease", publisher: "Oral Health Foundation", url: "https://www.dentalhealth.org/gum-disease" },
  adaGum: { title: "Gum disease", publisher: "American Dental Association (MouthHealthy)", url: "https://www.mouthhealthy.org/all-topics-a-z/gum-disease" },
  iadt: { title: "Dental trauma information", publisher: "International Association of Dental Traumatology", url: "https://iadt-dentaltrauma.org/" },
  nhsDecay: { title: "Tooth decay", publisher: "NHS", url: "https://www.nhs.uk/conditions/tooth-decay/" },
  nhsKnockedOut: { title: "Knocked-out tooth", publisher: "NHS", url: "https://www.nhs.uk/conditions/knocked-out-tooth/" },
  nhsBroken: { title: "Chipped, broken or cracked tooth", publisher: "NHS", url: "https://www.nhs.uk/conditions/chipped-broken-or-cracked-tooth/" },
  nidcrDecay: { title: "Tooth decay", publisher: "US National Institute of Dental and Craniofacial Research", url: "https://www.nidcr.nih.gov/health-info/tooth-decay" },
  nidcrFillings: { title: "Dental fillings", publisher: "US National Institute of Dental and Craniofacial Research", url: "https://www.nidcr.nih.gov/health-info/dental-fillings" },
  ccCleaning: { title: "What happens during a dental cleaning", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/11187-dental-check-up" },
  ccExtraction: { title: "Tooth extraction: surgery and healing", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/22120-tooth-extraction" },
  ccVeneers: { title: "Dental veneers", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/23522-dental-veneers" },
  ccProsthodontics: { title: "Prosthodontics: definition, uses and types", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/23904-prosthodontics" },
} satisfies Record<string, Source>;

export type SourceKey = keyof typeof SOURCES;
