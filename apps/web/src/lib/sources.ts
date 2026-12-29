/**
 * Pages from health authorities, and published research, that treatment pages
 * and articles link to.
 *
 * Every link was opened and read on 21 or 30 Dec 2026. (For PubMed links the
 * abstract was read through Europe PMC.) Add only public health bodies,
 * universities, professional associations, Cochrane, peer-reviewed research or
 * the official text of a rule or policy, and open the link first.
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
  nhsBraces: { title: "Braces", publisher: "NHS", url: "https://www.nhs.uk/tests-and-treatments/braces/" },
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
  ccBoneGraft: { title: "Dental bone graft", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/21727-dental-bone-graft" },
  ccBonding: { title: "Dental bonding", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/10922-dental-bonding" },
  ccLaser: { title: "Laser dentistry", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/treatments/laser-dentistry" },
  ccPericoronitis: { title: "Pericoronitis", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/diseases/24142-pericoronitis" },
  ccBruxism: { title: "Teeth grinding (bruxism)", publisher: "Cleveland Clinic", url: "https://my.clevelandclinic.org/health/diseases/10955-teeth-grinding-bruxism" },
  adaRootCanals: { title: "Root canals", publisher: "American Dental Association (MouthHealthy)", url: "https://www.mouthhealthy.org/all-topics-a-z/root-canals" },
  adaFluorosis: { title: "Fluorosis", publisher: "American Dental Association (MouthHealthy)", url: "https://www.mouthhealthy.org/all-topics-a-z/fluorosis" },
  adaFluorideFilters: { title: "Do home water filters remove fluoride? (Fluoridation Facts, page 35)", publisher: "American Dental Association", url: "https://ebooks.ada.org/fluoridationfacts/45" },
  adaWisdom: { title: "Wisdom teeth", publisher: "American Dental Association (MouthHealthy)", url: "https://www.mouthhealthy.org/all-topics-a-z/wisdom-teeth" },
  adaWhitening: { title: "Teeth whitening", publisher: "American Dental Association (MouthHealthy)", url: "https://www.mouthhealthy.org/all-topics-a-z/teeth-whitening" },
  adaNaturalWhitening: { title: "Natural teeth whitening: fact or fiction", publisher: "American Dental Association (MouthHealthy)", url: "https://www.mouthhealthy.org/all-topics-a-z/natural-teeth-whitening" },
  adaWhiteningTopic: { title: "Whitening (for professionals)", publisher: "American Dental Association", url: "https://www.ada.org/resources/ada-library/oral-health-topics/whitening" },
  ohfErosion: { title: "Dental erosion", publisher: "Oral Health Foundation", url: "https://www.dentalhealth.org/dental-erosion" },
  ohfVeneers: { title: "Veneers", publisher: "Oral Health Foundation", url: "https://www.dentalhealth.org/veneers" },
  ohfWisdom: { title: "Wisdom teeth", publisher: "Oral Health Foundation", url: "https://www.dentalhealth.org/wisdom-teeth" },
  ohfDentureCare: { title: "Caring for dentures", publisher: "Oral Health Foundation", url: "https://www.dentalhealth.org/caring-for-dentures" },
  aaoAligners: { title: "Aligners", publisher: "American Association of Orthodontists", url: "https://aaoinfo.org/treatments/aligners/" },
  cochraneRootCanal: { title: "Root canal treatment: one visit or several?", publisher: "Cochrane", url: "https://www.cochrane.org/evidence/CD005296_should-root-canal-treatment-be-performed-one-dental-visit-or-over-several-visits" },
  cochraneLoading: { title: "Different times for fitting teeth to dental implants", publisher: "Cochrane", url: "https://www.cochrane.org/evidence/CD003878_interventions-replacing-missing-teeth-different-times-loading-dental-implants" },
  bdjGuided: { title: "Guided and freehand implant placement: a review of implant failures (2021)", publisher: "BDJ Open", url: "https://www.nature.com/articles/s41405-021-00086-1" },
  jpdGuided: { title: "Accuracy of dental implant placement: a review of 45 studies (2025)", publisher: "The Journal of Prosthetic Dentistry", url: "https://pubmed.ncbi.nlm.nih.gov/40221370/" },
  fullArchReview: { title: "All-on-Four compared with more implants: a review of 20 studies (2026)", publisher: "Dentistry Journal", url: "https://www.mdpi.com/2304-6767/14/9/541" },
  fullArchCohort: { title: "Four or six implants: 217 patients followed for 3 to 13 years (2023)", publisher: "Clinical Implant Dentistry and Related Research", url: "https://pubmed.ncbi.nlm.nih.gov/36522852/" },
  fluorosisReview: { title: "Treatments for dental fluorosis: a review of six trials (2018)", publisher: "Journal of Esthetic and Restorative Dentistry", url: "https://pubmed.ncbi.nlm.nih.gov/30194793/" },
  cgwbPunjab: { title: "Groundwater in Punjab: districts with high fluoride", publisher: "Central Ground Water Board, Government of India", url: "https://cgwb.gov.in/old_website/gw_profiles/st_punjab.html" },
  arogyaSanjeevani: { title: "Arogya Sanjeevani policy wording, clauses D.1.2 and E.21 (PDF)", publisher: "Universal Sompo General Insurance", url: "https://www.universalsompo.com/assets/file/arogya-sanjeevani-insurance/arogya-sanjeevani-policy-wordings.pdf" },
  dentistsCode: { title: "Revised Dentists (Code of Ethics) Regulations, 2014 (PDF)", publisher: "Dental Council of India", url: "https://www.ida.org.in/pdf/4_Code_of_Ethics_2014.pdf" },
} satisfies Record<string, Source>;

export type SourceKey = keyof typeof SOURCES;
