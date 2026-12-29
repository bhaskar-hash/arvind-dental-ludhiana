import type { PlanTableData } from "@/components/PlanTable";
import { hoursOn } from "./hours";
import { doctor } from "./doctor";
import { warrantyCheckupMonths } from "./policies";
import { crownFromFee, formatRupees, implantFromFee, plans, routineFees } from "./pricing";

/**
 * The articles on /blog.
 *
 * How to write one (the rules in AGENTS.md apply too):
 *  - `answer` is the short answer shown first, in 40 to 70 plain words.
 *  - In `body`, a blank line starts a new paragraph. Lines starting with "• "
 *    make a list, and a paragraph starting with "1. " makes a numbered list.
 *    **bold** and links to our own pages, [like this](/cost-and-payment), work.
 *  - Prices come from the constants below, never typed by hand.
 *  - No street address, phone number or "call to book" in the text: the
 *    dentists' code of ethics (8.1.8) keeps contact details out of public
 *    health education. The page around the article already has them.
 *  - Health facts come from the sources listed in article-meta.ts. Read the
 *    source before you use it, and say who said it when you quote a number.
 */

export interface BlogSection {
  heading: string;
  body: string;
  /** A comparison shown after the text. The first cell of each row is its heading. */
  table?: PlanTableData;
}

/** When the articles were last checked and updated (shown on each article). */
export const ARTICLES_UPDATED = "2026-12-30";

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  /** The short answer, shown under the heading before anything else. */
  answer: string;
  relatedService?: string;
  sections: BlogSection[];
}

const checkup = formatRupees(routineFees.checkup);
const cleaning = formatRupees(routineFees.cleaning);
const implant = formatRupees(implantFromFee);
const pfm = formatRupees(crownFromFee.pfm);
const zirconia = formatRupees(crownFromFee.zirconia);

const basic = plans.find((p) => p.id === "basic")!;
const advanced = plans.find((p) => p.id === "advanced")!;
const pro = plans.find((p) => p.id === "pro")!;
const family = plans.find((p) => p.id === "family")!;
/** Two check-ups and two cleanings, paid for one by one. */
const routineYear = 2 * routineFees.checkup + 2 * routineFees.cleaning;

/** Dr. Sahu's own wording for the WhatsApp photo review. Never change it (AGENTS.md). */
const photoReview =
  "Dr. Sahu will personally review your photos and send you a voice message — this is not an automated diagnosis.";

export const blogPosts: BlogPost[] = [
  {
    slug: "signs-you-might-need-a-root-canal",
    title: "Signs You Might Need a Root Canal (and What Happens Next)",
    metaDescription:
      "Pain that lingers after hot or cold, throbs at night or hurts when you bite can mean an infected nerve. How to tell, and what the treatment involves.",
    answer:
      "You may need a root canal when the soft pulp inside a tooth is infected or badly inflamed. The usual signs are pain that lingers after something hot or cold, throbbing that wakes you at night, pain when you bite, and a swollen spot on the gum. Only an examination, usually with an X-ray, can confirm it.",
    relatedService: "root-canal-treatment",
    sections: [
      {
        heading: "Which signs point to the nerve?",
        body: `
Inside every tooth is a soft core called the pulp, which holds the nerve. When decay, a crack or a knock lets bacteria in, the pulp swells inside its hard shell, and that hurts.

Signs that the pulp may be affected:
• **Pain that lingers.** A quick twinge from cold water is often ordinary sensitivity. An ache that carries on after the tea or cold water is gone is more worrying.
• **Throbbing that starts by itself,** often at night.
• **Pain when you bite** on one particular tooth.
• **A swollen gum or a small pimple** near the root, sometimes with a bad taste.
• **A tooth that has turned darker** than the ones beside it.

A badly infected tooth can also stop hurting for a while, because the nerve has died. The infection is still there, so pain that went away by itself still needs a check.
`,
      },
      {
        heading: "Which toothaches don't need a root canal?",
        body: `
Many don't. The same ache can have several causes, so the cause has to be found before a treatment is chosen. This table is a guide to what a dentist will be thinking about. It can't replace an examination.
`,
        table: {
          caption: "What tooth pain often means and how it is usually treated",
          columns: ["What you feel", "What it often is", "What usually helps"],
          rows: [
            ["A short twinge with cold or sweet things", "Worn enamel, a bare root or early decay", "Toothpaste for sensitive teeth, or a filling"],
            ["An ache that stays after hot or cold", "An inflamed nerve", "Often a root canal"],
            ["Pain when you bite, then nothing", "A crack, or a filling that is too high", "Adjusting the filling, or a crown"],
            ["Sore, bleeding gums around several teeth", "Gum disease", "A cleaning and better daily care"],
            ["Sore teeth and jaw when you wake up", "Grinding at night", "A night guard"],
            ["A dull ache in several upper back teeth, with a blocked nose", "Sinus trouble", "A doctor's visit"],
          ],
        },
      },
      {
        heading: "What happens during a root canal?",
        body: `
The tooth is numbed first, so most people feel pressure rather than pain.

1. The dentist makes a small opening in the tooth and removes the infected pulp.
2. The canals inside the roots are cleaned and shaped.
3. The space is filled, and the tooth is sealed.
4. A crown is fitted later if the tooth needs one. Most back teeth do, because a tooth that has lost much of its structure can crack when you chew.

It takes one or two visits. If there is an abscess, medicine is usually left inside the tooth for 7 to 10 days before it is sealed. [When one visit is enough](/blog/single-visit-root-canal) explains how that is decided.
`,
      },
      {
        heading: "Is it better to save the tooth or take it out?",
        body: `
If the root is sound and enough of the tooth is left, saving it usually means less treatment overall. Your own tooth stays, and there is no gap to fill.

Taking it out makes sense when the tooth is cracked right through, too broken down to hold a crown, or loose from gum disease. A gap you chew on may then need [an implant or a bridge](/blog/dental-implants-vs-bridges), or a denture.
`,
      },
      {
        heading: "What does it cost in Ludhiana?",
        body: `
At RedCity Dental a check-up is ${checkup}. The root canal itself is quoted in writing after the examination, because it depends on which tooth it is and how many roots it has. If the tooth needs a crown, crowns start from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth. The full list is on [prices and plans](/cost-and-payment).
`,
      },
      {
        heading: "When should you see a dentist?",
        body: `
• **Book a check-up** if a tooth has hurt for more than two days, or keeps being sensitive.
• **Call the same day** if the pain wakes you, painkillers don't help, you have a fever, or your gum or cheek is swollen.
• **Go to a hospital emergency department** if swelling is spreading to your eye or neck, or it is hard to breathe, swallow or speak.
`,
      },
    ],
  },
  {
    slug: "dental-implants-vs-bridges",
    title: "Dental Implant or Bridge: Which Suits a Missing Tooth?",
    metaDescription:
      "An implant leaves the teeth beside the gap alone but takes months. A bridge takes weeks, but those teeth are cut down. Compare time, cost and care.",
    answer:
      "An implant stands on its own and leaves the teeth beside the gap alone, but it needs minor surgery and several months. A bridge is finished in two to three weeks without surgery, but the teeth on both sides are cut down to hold it. Healthy neighbours usually favour an implant. Neighbours that need crowns anyway can favour a bridge.",
    relatedService: "dental-implants",
    sections: [
      {
        heading: "How does each one work?",
        body: `
An **implant** is a titanium post placed in the jawbone where the root used to be. Once the bone has healed around it, a crown is fixed on it.

A **bridge** is a false tooth held between two crowns. The teeth on each side of the gap are shaped down to take the crowns, and all three are joined in one piece.
`,
      },
      {
        heading: "Implant and bridge, side by side",
        body: `
Both are fixed, so you don't take them out. The main differences are what happens to the teeth beside the gap, and how long it takes.
`,
        table: {
          caption: "A dental implant and a three-tooth bridge compared",
          columns: ["Compare", "Implant", "Bridge"],
          rows: [
            ["Teeth beside the gap", "Left alone", "Shaped down to hold crowns, which can't be undone"],
            ["Surgery", "Yes, with local anaesthetic", "None"],
            ["Time to finish", "Several months: the bone needs 3 to 4 months to heal", "About 2 to 3 weeks"],
            ["Visits", "At least 4", "About 3"],
            ["Bone under the gap", "Kept in use by the implant", "Slowly shrinks"],
            ["Daily cleaning", "Brush and floss it like a natural tooth", "Also clean under the false tooth, with a floss threader or small brush"],
            ["How long it lasts", "The implant can last a lifetime with good care; the crown on it around 15 years", "Usually 5 to 15 years"],
            ["Price at RedCity", `From ${implant} per implant, crown included`, `Priced per crown: from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth`],
          ],
          note: "How long each lasts is from the Cleveland Clinic. Yours depends on your bite, how you clean and your check-ups.",
        },
      },
      {
        heading: "When does a bridge make more sense?",
        body: `
• The teeth beside the gap already need crowns.
• You can't have surgery, or you would rather not.
• There isn't enough bone, and you don't want a bone graft.
• You need the gap filled within weeks.
`,
      },
      {
        heading: "When does an implant make more sense?",
        body: `
• The teeth beside the gap are healthy, with no large fillings.
• The missing tooth is the last one in the row, so there is nothing behind the gap to hold a bridge.
• Your gums are healthy, and you don't smoke or can stop while it heals.
• You can wait a few months for the finished tooth.
`,
      },
      {
        heading: "Which costs less over the years?",
        body: `
A bridge usually costs less at the start. An implant costs more, but nothing is done to the teeth beside it. If one of the teeth holding a bridge decays later, the whole bridge may have to be replaced.

Which works out cheaper in the end depends on your own teeth, so ask for both options in writing and compare them.
`,
      },
      {
        heading: "How to decide",
        body: `
Three questions settle it for most people:

1. Are the teeth beside the gap healthy, or do they need crowns anyway?
2. Is there enough bone, and are your gums healthy?
3. Can you wait a few months?

An examination answers the first two. At RedCity a check-up is ${checkup}, and you get the options that suit you in writing, with the cost of each. There is a third way too: a [removable denture](/services/dentures-bridges) needs no surgery and leaves the other teeth alone.
`,
      },
    ],
  },
  {
    slug: "dental-implant-cost-factors",
    title: "Dental Implant Cost in Ludhiana: What Changes the Price",
    metaDescription: `Dental implants at RedCity Dental in Ludhiana start from ${implant} per implant. What that covers, what can raise it, and how to read a written estimate.`,
    answer: `At RedCity Dental in Ludhiana, dental implants start from ${implant} per implant. That covers the implant, the abutment and the crown. Your own cost depends on how many implants you need, which implant option you choose, and whether you need a bone graft first. You get the full cost in writing after an examination.`,
    relatedService: "dental-implants",
    sections: [
      {
        heading: "What is included in the price?",
        body: `
A finished implant tooth has three parts:
• the **implant,** a titanium post in the jawbone
• the **abutment,** a small connector
• the **crown,** the tooth you see

RedCity's starting price covers all three. Whenever you read an implant price, check which of the three it includes. The price of the post alone is not the price of a finished tooth.
`,
      },
      {
        heading: "What can change the price?",
        body: `
No one can give you an exact figure before looking in your mouth, because these things vary from person to person.
`,
        table: {
          caption: "What changes the cost of dental implant treatment",
          columns: ["What", "Why it matters", "How you find out"],
          rows: [
            ["Number of implants", "Each implant is priced separately. Several missing teeth in a row may not need one each", "The examination"],
            ["Implant option", "Options carry a 5-year, 10-year or lifetime warranty", "Each option is priced in your estimate"],
            ["Bone graft or sinus lift", "Needed when the bone is too thin. It adds a procedure and 4 to 6 months of healing", "An X-ray or scan"],
            ["The crown", "The material and the position of the tooth", "Agreed with you before it is made"],
            ["Treatment needed first", "Gum disease, decay or a broken root is dealt with before an implant", "The examination"],
          ],
        },
      },
      {
        heading: "What are the stages, and how long do they take?",
        body: `
1. **Examination and plan.** Your gums and bone are checked, and you get a written plan with costs.
2. **Placing the implant,** with local anaesthetic.
3. **Healing at home.** The bone needs about 3 to 4 months to join with the implant.
4. **Fitting the crown,** after impressions are taken at an earlier visit.

Plan on at least four visits. A bone graft first adds 4 to 6 months. Longer treatment can be [paid for in stages](/cost-and-payment).
`,
      },
      {
        heading: "How to read a written estimate",
        body: `
Before you agree, your estimate should tell you:
• how many implants you will have, and which option
• whether the abutment and the crown are included
• what has to happen first, such as a graft or gum treatment, and what that costs
• how long the warranty lasts, and [what it doesn't cover](/policies)
• when each payment is due

Take it home and think it over. A planned implant isn't an emergency.
`,
      },
      {
        heading: "What if an implant is more than you want to spend?",
        body: `
• **A bridge** is priced per crown, from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth. [Implant or bridge](/blog/dental-implants-vs-bridges) compares the two.
• **A removable denture** can replace one tooth or many without surgery. See [dentures and bridges](/services/dentures-bridges).
• **A clip-on denture** needs only two to four implants for a whole jaw. See [snap-on dentures](/blog/snap-on-dentures-overdentures).

Tell the dentist what you can spend. It is a normal thing to say, and it helps them show you the options that fit.
`,
      },
    ],
  },
  {
    slug: "veneers-vs-crowns",
    title: "Veneers or Crowns: What's the Difference?",
    metaDescription:
      "A veneer covers only the front of a tooth and changes how it looks. A crown covers the whole tooth and protects a weak one. How to tell which you need.",
    answer:
      "A veneer is a thin shell on the front of a tooth. It changes how a healthy tooth looks. A crown covers the whole tooth and protects one that is weak, broken or has had a root canal. If the tooth is strong, think veneer. If it is damaged, think crown. Both usually remove some enamel, which doesn't grow back.",
    relatedService: "veneers",
    sections: [
      {
        heading: "Veneer and crown, side by side",
        body: `
The two look alike once they are in place. What they do for the tooth is quite different.
`,
        table: {
          caption: "Dental veneers and crowns compared",
          columns: ["Compare", "Veneer", "Crown"],
          rows: [
            ["What it covers", "The front of the tooth", "The whole tooth"],
            ["What it is for", "Shape, small gaps, and stains that whitening doesn't shift", "Strength: big cavities, cracks, or after a root canal"],
            ["How much tooth is removed", "A thin layer from the front", "The tooth is shaped on all sides"],
            ["Does it protect a weak tooth?", "No", "Yes"],
            ["How long it lasts", "Often 10 to 15 years", "Often 5 to 15 years"],
            ["Can it be undone?", "Usually not", "No"],
            ["Price at RedCity", "Quoted after an examination", `From ${pfm} (PFM) or ${zirconia} (zirconia) per tooth`],
          ],
          note: "How long each lasts is from the Cleveland Clinic.",
        },
      },
      {
        heading: "When does a veneer make sense?",
        body: `
• A healthy front tooth is chipped, short or uneven.
• There are small gaps between your front teeth.
• Stains, such as [fluorosis](/blog/dental-fluorosis-treatment-punjab), haven't lifted with whitening.

If the change you want is small, [bonding](/blog/composite-bonding-vs-porcelain-veneers) may do it with little or no enamel removed.
`,
      },
      {
        heading: "When does a crown make sense?",
        body: `
• A back tooth has had a root canal.
• A large filling has broken, or there is more filling than tooth.
• The tooth is cracked.
• Grinding has worn the tooth down.

A crown isn't a beauty treatment for a healthy tooth. It takes away far more of the tooth than a veneer does, and what is removed can't be put back.
`,
      },
      {
        heading: "How is the choice made?",
        body: `
Your dentist looks at how much healthy tooth is left, how your teeth meet, whether you grind them, and what you would like to change. Decay and gum disease are treated first.

Ask to see the plan and its cost in writing, and ask what happens if you do nothing. For a healthy tooth that is only a little uneven, doing nothing is a reasonable choice too.

If you do need a crown, the next question is the material: [zirconia or PFM](/blog/zirconia-vs-pfm-crowns).
`,
      },
    ],
  },
  {
    slug: "root-canal-aftercare-tips",
    title: "After a Root Canal: What to Eat, Avoid and Watch For",
    metaDescription:
      "What to expect after a root canal: how long it stays sore, what to eat, how to protect the tooth until the crown is on, and the signs that need a call.",
    answer:
      "Expect to be numb for a few hours and tender for a few days. Don't eat until the numbness has gone, then keep to soft food on the other side. Brush as usual. Don't chew hard food on the tooth until its final filling or crown is on. Call your dentist if the pain or swelling gets worse instead of better.",
    relatedService: "root-canal-treatment",
    sections: [
      {
        heading: "The first day",
        body: `
Your lip, cheek and tongue can stay numb for several hours after the treatment.

• Wait for the feeling to come back before you eat, or have anything hot, so you don't bite or burn yourself.
• Take paracetamol or ibuprofen as the packet says, if you can normally take them. Take any medicine you were prescribed exactly as written.
• Start with soft food: khichdi, daliya, curd rice, dal, eggs or lukewarm soup.
`,
      },
      {
        heading: "The first two weeks",
        body: `
Some soreness is normal, especially when you press on the tooth. It should get a little better each day. The NHS says swelling and soreness should settle within a couple of weeks.

• Chew on the other side until the final filling or crown is on.
• Brush twice a day and clean between your teeth, including around the treated tooth.
• If the gum is sore, rinse gently with warm salt water: half a teaspoon of salt in a glass of water.
• Keep ice, hard sweets, supari and bones away from that tooth, and don't open packets with it.
`,
      },
      {
        heading: "Until the crown is on",
        body: `
A temporary filling is soft, and it isn't made to last. A back tooth that has had a root canal has also lost much of its inside, so one hard bite can split it. That is why the crown usually follows about 10 to 14 days later.

If the temporary filling comes out, have it replaced soon, because bacteria can get back into an open tooth.

At RedCity Dental, crowns start from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth. [Zirconia or PFM](/blog/zirconia-vs-pfm-crowns) explains the difference.
`,
      },
      {
        heading: "When should you call the dentist?",
        body: `
Call if:
• the pain is getting worse after the first three days
• swelling appears or grows
• your bite feels high, so that tooth touches before the others
• the temporary filling or crown comes loose
• you get a rash or another reaction to a medicine

If RedCity did the treatment, say which tooth it was and when it was done. If swelling is spreading to your eye or neck, or it is hard to breathe or swallow, go to a hospital emergency department instead.
`,
      },
      {
        heading: "How long will the tooth last?",
        body: `
With a good seal, a crown where it is needed and normal daily care, a tooth can last for many years after a root canal. The American Dental Association says it can last a lifetime.

The tooth can still decay at the edges of the crown, so clean it like your other teeth and have it looked at every six months.
`,
      },
    ],
  },
  {
    slug: "what-is-laser-dentistry",
    title: "What Is Laser Dentistry, and When Does It Help?",
    metaDescription:
      "A dental laser is a tool for treating gums and other soft tissue. What it can and can't do, how it feels, and why most dental work doesn't need one.",
    answer:
      "A dental laser uses focused light to treat soft tissue, mostly gums. It seals small blood vessels as it works, so there is usually less bleeding and often no need for stitches. It is one tool among several. Most dental work, including fillings, crowns and routine cleaning, is done without one.",
    relatedService: "laser-dentistry",
    sections: [
      {
        heading: "How does a dental laser work?",
        body: `
The laser sends a narrow beam of light to a small spot. The light turns to heat, and the tissue there is removed or sealed. Different lasers are made for different jobs: some work on gums, others on teeth.

The area is numbed when it needs to be. You and everyone else in the room should wear eye protection while the laser is on.
`,
      },
      {
        heading: "What is it used for?",
        body: `
Dentists mostly use lasers on soft tissue:
• **Reshaping gums** that are uneven or cover too much of the teeth.
• **Releasing a tight band** of tissue under the tongue or lip.
• **Trimming the gum flap** over a wisdom tooth that has room to come through.
• **Helping to treat gum disease,** alongside a proper cleaning and not instead of it.
• **Removing small sores or growths** in the mouth.
`,
      },
      {
        heading: "Laser or ordinary instruments?",
        body: `
Neither is right for everything. The Cleveland Clinic says most dental procedures don't need a laser, and that researchers are still learning where lasers help most.
`,
        table: {
          caption: "Dental laser and ordinary dental instruments compared",
          columns: ["Compare", "Laser", "Ordinary instruments"],
          rows: [
            ["Mostly used on", "Gums and other soft tissue", "Gums, teeth and bone"],
            ["Bleeding", "Usually little", "Depends on the treatment"],
            ["Stitches", "Often none", "Sometimes"],
            ["Soreness afterwards", "Often less, for gum treatment", "Depends on the treatment"],
            ["Risk to know about", "The heat can harm healthy tissue if it isn't used carefully", "Depends on the treatment"],
          ],
        },
      },
      {
        heading: "Is it right for you?",
        body: `
Start with the treatment, not the tool. These questions help:

1. What is the problem, and what are the ways to treat it?
2. Why would a laser suit me better than ordinary instruments?
3. Does it change the cost, or how long it takes to heal?

[Laser gum treatment at RedCity](/services/laser-dentistry) explains what it is used for here. A check-up is ${checkup}, and any treatment is quoted in writing before it starts.
`,
      },
    ],
  },
  {
    slug: "how-to-choose-a-dentist-in-ludhiana",
    title: "How to Choose a Dentist in Ludhiana: A Checklist",
    metaDescription:
      "What to check before you choose a dentist: registration number, training, clear options, a written cost and clean instruments. Plus questions to ask.",
    answer:
      "Check that the dentist is registered, and ask who will treat you. At the first visit you should hear what was found, what your options are (including waiting) and what each one costs, in writing, before any treatment starts. If it isn't urgent, take your time to decide.",
    sections: [
      {
        heading: "Check the registration number",
        body: `
Every dentist who practises in India has to be registered. The dentists' code of ethics says the registration number should be displayed in the clinic, and printed on prescriptions, certificates and receipts. If you can't see it, ask.

At RedCity Dental the dentist is ${doctor.name}, ${doctor.credentials}, ${doctor.registration ?? ""}.
`,
      },
      {
        heading: "What do BDS and MDS mean?",
        body: `
**BDS** is the degree every dentist holds. It covers check-ups, fillings, cleanings, extractions and most everyday care.

**MDS** is three more years of training in one branch. The branches you are most likely to need:
• **Prosthodontics:** crowns, bridges, dentures and teeth on implants
• **Conservative dentistry and endodontics:** fillings and root canals
• **Orthodontics:** braces and aligners
• **Periodontics:** gums
• **Oral and maxillofacial surgery:** buried wisdom teeth and jaw surgery
• **Paediatric dentistry:** children's teeth

For everyday care, any registered dentist can help you. For complex work, ask about the dentist's training in that kind of treatment.
`,
      },
      {
        heading: "Questions to ask at the first visit",
        body: `
1. What did you find, and can you show me?
2. What are my options, and what happens if I wait?
3. How many visits will it take, and who will treat me?
4. What will it cost in total, and what could change that?
5. What care will it need afterwards?

You should come away understanding the answers. If you don't, ask again. It is your mouth and your money.
`,
      },
      {
        heading: "Get the cost in writing",
        body: `
The code of ethics asks dentists to make the cost clear before treatment. A useful estimate lists each step and its price, and says what could change it.

These are RedCity's published prices. Everything else is quoted in writing after an examination.
`,
        table: {
          caption: "RedCity Dental's published prices",
          columns: ["Treatment", "Price"],
          rows: [
            ["Check-up", checkup],
            ["Cleaning (scaling and polishing)", cleaning],
            ["PFM crown", `From ${pfm} per tooth`],
            ["Zirconia crown", `From ${zirconia} per tooth`],
            ["Dental implant", `From ${implant} per implant`],
          ],
        },
      },
      {
        heading: "Ask how instruments are cleaned",
        body: `
It is a normal question, and any clinic should be able to answer it. You can also see some things for yourself: fresh gloves and a mask, instruments taken from a sealed pack in front of you, and a clean work surface.

[Quality and safety](/quality-and-safety) lists the checks you can ask about.
`,
      },
      {
        heading: "Think about getting there",
        body: `
Root canals, crowns, bridges and implants all take more than one visit. Before you start, check the opening hours, how long the journey takes you, and how to reach the clinic if something feels wrong afterwards. RedCity's hours and map are on [Visit us](/location).
`,
      },
      {
        heading: "When to slow down",
        body: `
Take more time, or ask a second dentist, if:
• you are pushed to decide today about something that isn't urgent
• a treatment is named before anyone has examined you
• you can't get the cost in writing
• you are promised a result, because no dentist can promise one
`,
      },
    ],
  },
  {
    slug: "living-with-dental-implants-long-term",
    title: "Looking After Dental Implants for the Long Term",
    metaDescription:
      "Implants can't decay, but the gum and bone around them can get infected. How to clean them, what shortens their life, and what check-ups look at.",
    answer:
      "An implant can't decay, but the gum and bone around it can become infected, and that can loosen it. Brush twice a day, clean around it every day with a small interdental brush or floss, don't smoke, and have it checked every six months. Call your dentist early if the gum bleeds, swells or hurts.",
    relatedService: "dental-implants",
    sections: [
      {
        heading: "How do you clean an implant?",
        body: `
• Brush for two minutes, twice a day, with a soft brush and fluoride toothpaste. Make one of those times the last thing at night.
• Clean around the implant once a day with an interdental brush or floss. Ask your dentist which size fits.
• If you have a bridge or a full set of teeth on implants, clean underneath as well, where food collects.
• If you have a clip-on denture, take it out at night and clean both the denture and the parts it clips to.
`,
      },
      {
        heading: "What can go wrong?",
        body: `
The main thing to look out for is **peri-implantitis,** an infection of the gum and bone around the implant. It starts when plaque builds up, and it may not hurt at first.

Don't wait for your next check-up if you notice:
• red, sore or swollen gum around the implant
• bleeding when you clean it
• pus or a bad taste
• an implant or crown that feels loose
`,
      },
      {
        heading: "What shortens an implant's life?",
        body: `
• **Plaque.** Missed cleaning is where most trouble starts.
• **Smoking.** It slows healing and makes infection more likely.
• **Uncontrolled diabetes.** It also slows healing, and it goes hand in hand with gum disease.
• **Grinding your teeth.** Ask whether you need a night guard.
• **Biting very hard things,** such as ice, bones or bottle caps. The implant may be fine, but the crown can chip.
`,
      },
      {
        heading: "How long do implants last?",
        body: `
With daily cleaning and regular check-ups, the implant itself can last a lifetime, says the Cleveland Clinic. The crown on it does the chewing and wears sooner: most last around 15 years. When a crown wears out, it can usually be replaced without touching the implant.
`,
      },
      {
        heading: "What happens at a check-up?",
        body: `
The dentist looks at the gum around the implant, checks that nothing is loose and that your bite is even, and takes an X-ray when one is needed to look at the bone.

RedCity's implant warranty depends on these visits. A check-up and professional cleaning at least every ${warrantyCheckupMonths} months keep it valid. It covers failure of the implant, but not breakage, or failure caused by poor cleaning. [The full terms are here](/policies). A check-up is ${checkup} and a cleaning is ${cleaning}.
`,
      },
    ],
  },
  {
    slug: "teeth-whitening-myths",
    title: "5 Teeth Whitening Myths, and What Actually Works",
    metaDescription:
      "Lemon juice, charcoal and salon kits: what they do to your teeth, which stains whitening can't shift, and how long the results last.",
    answer:
      "Lemon juice, baking soda scrubs and charcoal don't bleach teeth, and they can wear the enamel away. Bleaching gel from a dentist does lighten natural teeth, but not crowns, veneers or fillings, and the effect fades. Start with a cleaning: it removes surface stains and shows you the real colour of your teeth.",
    relatedService: "teeth-whitening",
    sections: [
      {
        heading: "Myth 1: Lemon juice and baking soda are a safe way to whiten",
        body: `
Lemon juice is an acid, and acid softens enamel. Scrubbing with baking soda takes more of it away. As enamel gets thinner, the yellow layer underneath shows through, so teeth can end up looking darker, and they may start to hurt with cold drinks.
`,
      },
      {
        heading: "Myth 2: Charcoal toothpaste whitens teeth",
        body: `
The American Dental Association says there is no evidence that charcoal products are safe or effective for teeth. A gritty paste may rub off some surface stain, but it can rub off enamel too. A normal fluoride toothpaste is the safer everyday choice.
`,
      },
      {
        heading: "Myth 3: Whitening works on every stain",
        body: `
Bleaching works on natural teeth, and on some stains better than others.
`,
        table: {
          caption: "Which tooth stains bleaching can lighten",
          columns: ["What you see", "Does bleaching help?"],
          rows: [
            ["Yellowing from age, tea, coffee or tobacco", "Usually, yes"],
            ["Brown stains", "Sometimes, but less well"],
            ["Grey teeth, or stains from a medicine", "Often not"],
            ["White or brown fluorosis marks", "Sometimes, often along with another treatment"],
            ["One dark tooth after a knock or a root canal", "Ordinary whitening usually doesn't. The tooth needs its own treatment"],
            ["Crowns, veneers, fillings and dentures", "No. They keep the colour they were made in"],
          ],
        },
      },
      {
        heading: "Myth 4: A salon or online kit is just as safe",
        body: `
The NHS says a kit from a dentist, or treatment at a dental surgery, is the safest way to whiten teeth. The bleach is strong. A tray that doesn't fit lets it leak onto the gums, and bleach on a tooth with decay or a crack can hurt.

Whitening isn't for everyone. It isn't done for under-18s, or when the teeth or gums are unhealthy, and it isn't recommended during pregnancy or breastfeeding.
`,
      },
      {
        heading: "Myth 5: The results last for good",
        body: `
They fade. The NHS says the effect may last around three years if you follow your dentist's advice. Tea, coffee, haldi and tobacco bring stains back sooner.
`,
      },
      {
        heading: "What should you do first?",
        body: `
Have a check-up and a cleaning. Tartar and surface stain often make teeth look yellower than they are, and you may be happy with the colour underneath.

At RedCity a check-up is ${checkup} and a cleaning is ${cleaning}. Whitening is quoted in writing after the check-up. [Teeth whitening](/services/teeth-whitening) explains how it is done.
`,
      },
    ],
  },
  {
    slug: "denture-care-guide",
    title: "How to Clean and Look After Your Dentures",
    metaDescription:
      "How to clean dentures, why to take them out at night, how long they last, and the signs that yours need adjusting, relining or replacing.",
    answer:
      "Rinse your dentures after meals, and brush them morning and evening with a soft brush and mild soap, not toothpaste. Take them out at night and keep them in water. Brush your gums and tongue too. If a denture rocks, rubs or needs more and more paste to stay in, have it adjusted.",
    relatedService: "dentures-bridges",
    sections: [
      {
        heading: "How do you clean a denture?",
        body: `
1. Put a folded towel or some water in the basin first. Dentures can break if you drop them.
2. Rinse off loose food.
3. Brush every side with a soft brush and mild liquid soap, including the side that sits on your gum. Toothpaste is too gritty, and it scratches the plastic.
4. Rinse well before you put the denture back in.
5. Brush your gums, your tongue and any natural teeth with a soft brush and fluoride toothpaste.

A denture-cleaning tablet helps with stains. Follow the packet, and ask first if your denture has metal parts. Never use very hot water, because it can bend the plastic.
`,
      },
      {
        heading: "Why take them out at night?",
        body: `
Your gums need a rest from the pressure. Wearing dentures day and night makes sore patches and infections more likely. Keep them in clean water, because the plastic can warp if it dries out.

There is one exception. If your denture was fitted on the day your teeth were taken out, you may be told to keep it in for the first night. Follow your dentist's instructions.
`,
      },
      {
        heading: "Getting used to a new denture",
        body: `
• Start with soft food, cut small, and chew on both sides.
• Read aloud for a few minutes a day. Speech settles with practice.
• Expect a few sore spots at first. A small adjustment usually fixes them, so don't file the denture yourself.
• Wear the denture on the day of your adjustment visit, so that the sore spot can be seen.
`,
      },
      {
        heading: "When does a denture need attention?",
        body: `
Have it looked at if:
• it rocks, clicks or drops when you talk or eat
• you need more and more paste to hold it
• it has cracked, or lost a tooth or a clasp. Keep the pieces, and don't use household glue
• it leaves a sore or red patch that keeps coming back

**Have any mouth sore that lasts more than three weeks examined,** even if you think the denture caused it. It is usually nothing serious, but it needs to be ruled out.
`,
      },
      {
        heading: "Why do dentures become loose?",
        body: `
The jawbone shrinks slowly after teeth are lost, so a denture that fitted well can feel loose a few years later. The Oral Health Foundation says dentures often need replacing every five to eight years. In between, relining can improve the fit: new material is added to the side that sits on your gum.

If a lower denture won't stay still, two or more implants can hold it in place. See [snap-on dentures](/blog/snap-on-dentures-overdentures).
`,
      },
      {
        heading: "Do you still need check-ups?",
        body: `
Yes, even with no natural teeth. The dentist checks the fit, your gums and the rest of your mouth, including early signs of mouth cancer. Bring your dentures with you. A check-up at RedCity is ${checkup}.
`,
      },
    ],
  },
  {
    slug: "dental-emergency-first-aid",
    title: "Dental Emergency First Aid: What to Do First",
    metaDescription:
      "Knocked-out tooth, broken tooth, severe toothache or swelling: what to do in the first minutes, what not to do, and when to go to a hospital instead.",
    answer:
      "If an adult tooth is knocked out, hold it by the white part, rinse it gently in milk if it is dirty, put it back in its socket if you can, and get to a dentist straight away. Never put a baby tooth back. Go to a hospital instead if swelling is spreading to the eye or neck, or it is hard to breathe or swallow.",
    relatedService: "emergency-dental-care",
    sections: [
      {
        heading: "A knocked-out adult tooth",
        body: `
Act within minutes. The sooner the tooth is back in its socket, the better its chances.

1. Pick it up by the white part. Don't touch the root.
2. If it is dirty, rinse it gently in milk, saline or saliva. Don't scrub it or wrap it in tissue.
3. Try to put it back into the hole in the gum. If it goes in easily, bite gently on a clean cloth to hold it there.
4. If it won't go back, keep it in milk. If there is no milk, spit into a clean container and keep it in the saliva.
5. See a dentist straight away, even if you can't find the tooth.
`,
      },
      {
        heading: "A knocked-out baby tooth",
        body: `
**Never put a baby tooth back in.** It can damage the adult tooth growing underneath.

Press a clean cloth on the gum if it is bleeding, and take your child to a dentist the same day. Bring the tooth if you find it, so the dentist can check that all of it came out.
`,
      },
      {
        heading: "A chipped or broken tooth",
        body: `
A small chip usually isn't serious, but have it seen within a day or two. See a dentist the same day if the tooth hurts, is loose, or a large piece has gone.

• Keep any pieces in milk or saliva and bring them. A piece can sometimes be glued back.
• Rinse your mouth with warm water.
• Hold a cold pack, wrapped in a cloth, against your cheek if it is swollen.
• Eat soft food on the other side.
`,
      },
      {
        heading: "Severe toothache",
        body: `
• Take paracetamol or ibuprofen as the packet says, if you can normally take them. Children under 16 should not have aspirin.
• Rinse with warm salt water. Young children shouldn't, because they may swallow it.
• Eat soft food on the other side, and don't floss around the sore tooth.
• Never hold an aspirin tablet against the gum. It burns the gum and doesn't reach the nerve.

See a dentist if it lasts more than two days, painkillers don't help, or you have a fever or a swollen cheek or jaw. [Toothache at night](/blog/severe-toothache-relief-at-night) has more on getting through until morning.
`,
      },
      {
        heading: "A lost filling or crown",
        body: `
Keep the crown, and don't fix it back with household glue. Chew on the other side, keep the tooth clean, and have it seen within a few days, or sooner if it hurts.
`,
      },
      {
        heading: "When should you go to a hospital instead?",
        body: `
Go straight to a hospital emergency department, and let someone else drive, if:
• swelling is spreading to your eye or down your neck
• it is hard to breathe, swallow or speak
• you can hardly open your mouth
• bleeding doesn't stop with firm pressure
• you hit your head, passed out, or your jaw may be broken

In Punjab, dial 108 for an ambulance, or 112 for any emergency.
`,
      },
      {
        heading: "Getting to RedCity Dental in an emergency",
        body: `
Call before you set out. The clinic can tell you what to do on the way, and when to come. It is open Monday to Saturday, ${hoursOn(1)}, and Sunday, ${hoursOn(0)}.

[Emergency dental care](/services/emergency-dental-care) explains what happens when you arrive, and [Visit us](/location) has the map.
`,
      },
    ],
  },
  {
    slug: "childs-first-dental-visit",
    title: "Your Child's First Dental Visit: When to Go, What Happens",
    metaDescription:
      "Take your child to a dentist when the first tooth appears, or by their first birthday. What happens, how to prepare, and how much toothpaste to use.",
    answer:
      "Take your child when the first tooth comes through, or by their first birthday. The visit is short. The dentist looks at the teeth and gums, often with your child on your lap, and talks with you about brushing, feeding and sweets. Going before anything hurts makes later visits easier.",
    relatedService: "paediatric-dentistry",
    sections: [
      {
        heading: "What happens at the first visit?",
        body: `
• Your child can sit on your lap.
• The dentist counts the teeth, and looks at the gums and how the teeth are coming in.
• You can ask about teething, thumb-sucking, night feeds and brushing.
• Nothing is usually drilled or pulled. If something needs treating, it is explained to you first.
`,
      },
      {
        heading: "How do you prepare your child?",
        body: `
• Say, "The dentist will count your teeth," and leave it there.
• Don't say "It won't hurt," or mention injections. A child who wasn't worried may start to be.
• Never use the dentist as a threat.
• Choose a time when your child is usually rested and fed, and bring a favourite toy.
• If you can, let them come along to one of your own check-ups first.
`,
      },
      {
        heading: "How should you brush at each age?",
        body: `
Brush twice a day, once of them last thing at night, with a fluoride toothpaste. Teach your child to spit and not to rinse, so the fluoride stays on the teeth.
`,
        table: {
          caption: "How much toothpaste to use and who brushes, by age",
          columns: ["Age", "Toothpaste", "Who brushes"],
          rows: [
            ["First tooth to 3 years", "A smear", "You do"],
            ["3 to 6 years", "A pea-sized amount", "You do, or you finish the job"],
            ["7 years and over", "A pea-sized amount", "Your child, while you keep an eye on it"],
          ],
        },
      },
      {
        heading: "What causes decay in small children?",
        body: `
Sugar that stays on the teeth. Common causes are a bottle of milk or juice in bed, sweet biscuits through the day, and a dummy dipped in honey or sugar.

Keep sweet things to mealtimes. After the bedtime brush, give only water.
`,
      },
      {
        heading: "When should you come sooner?",
        body: `
Don't wait for the next check-up if you see white, brown or black spots, a swelling or a pimple on the gum, or if your child has pain or has hurt a tooth in a fall.

If an adult tooth is knocked out, [act within minutes](/blog/dental-emergency-first-aid). Never push a baby tooth back in.
`,
      },
      {
        heading: "How often after that?",
        body: `
Every six months suits most children, and your dentist may suggest a different gap. A check-up at RedCity is ${checkup}. [Dentistry for children](/services/paediatric-dentistry) explains sealants, fluoride and fillings.
`,
      },
    ],
  },
  {
    slug: "zirconia-vs-pfm-crowns",
    title: "Zirconia or PFM Crown: Strength, Looks and Cost",
    metaDescription: `Zirconia crowns (from ${zirconia} per tooth) have no metal and no porcelain layer to chip. PFM crowns (from ${pfm}) cost less. Which suits your tooth?`,
    answer: `Zirconia is a strong, tooth-coloured ceramic with no metal in it. PFM has a metal base under tooth-coloured porcelain. PFM costs less, but the porcelain can chip, and a grey line may show at the gum over the years. At RedCity, PFM crowns start from ${pfm} and zirconia crowns from ${zirconia} per tooth.`,
    relatedService: "crowns",
    sections: [
      {
        heading: "Zirconia and PFM, side by side",
        body: `
PFM stands for porcelain fused to metal. Both kinds cover the whole tooth, and both are made to match the colour of your other teeth.
`,
        table: {
          caption: "Zirconia and PFM crowns compared",
          columns: ["Compare", "Zirconia", "PFM"],
          rows: [
            ["Made of", "One strong ceramic, no metal", "A metal cap covered in porcelain"],
            ["Chipping", "Solid zirconia has no outer layer to chip", "The porcelain can chip and show the metal"],
            ["At the gum line", "Tooth-coloured all the way", "A grey line can show if the gum moves back"],
            ["Metal allergy", "Contains no metal", "Contains metal, so mention any allergy"],
            ["The opposite tooth", "Gentle when it is well polished", "Can slowly wear it down"],
            ["How long it lasts", "Often 5 to 15 years, sometimes longer", "Often 5 to 15 years, sometimes longer"],
            ["Price at RedCity", `From ${zirconia} per tooth`, `From ${pfm} per tooth`],
          ],
          note: "How long crowns last is from the Cleveland Clinic.",
        },
      },
      {
        heading: "Which suits a back tooth?",
        body: `
Both work. Back teeth take the force of chewing, so strength matters more than looks. Zirconia suits people who grind their teeth, because there is no porcelain layer to chip. PFM is a sound choice when cost matters and the tooth doesn't show when you smile.
`,
      },
      {
        heading: "Which suits a front tooth?",
        body: `
Zirconia is often chosen, because there is no metal to show at the gum. Other ceramics are sometimes used where a see-through edge matters. Ask to see the shade against your own teeth before the crown is made.
`,
      },
      {
        heading: "What happens at each visit?",
        body: `
1. The tooth is checked and shaped, and impressions are taken. You may be given a temporary crown.
2. The new crown is tried in, and its fit, colour and bite are checked.
3. It is cemented in place.

Allow two to three weeks. After a root canal, the crown usually goes on about 10 to 14 days later.
`,
      },
      {
        heading: "How do you make a crown last?",
        body: `
• Clean along the gum edge every day. The tooth under a crown can still decay.
• Don't crack ice, bones or hard supari with it.
• If you grind your teeth, ask about a night guard.
• See your dentist if it feels loose or high, or if the gum around it bleeds.
`,
      },
    ],
  },
  {
    slug: "does-teeth-cleaning-damage-enamel",
    title: "Does Teeth Cleaning (Scaling) Damage Enamel or Loosen Teeth?",
    metaDescription:
      "No. Scaling removes hardened tartar, not enamel, and doesn't loosen healthy teeth. Why gaps and sensitivity can appear afterwards, and how long they last.",
    answer:
      "No. Scaling takes off tartar, the hard layer that brushing can't shift. It doesn't cut enamel or loosen healthy teeth. Teeth can feel different afterwards because tartar was filling the gaps between them, or holding loose teeth together. Any sensitivity usually settles within a few days.",
    relatedService: "teeth-cleaning",
    sections: [
      {
        heading: "What does scaling actually do?",
        body: `
Plaque is the soft film that forms on teeth every day. Left in place it hardens into tartar, and no toothbrush can take tartar off. Scaling breaks it away with hand instruments, or with a blunt tip that vibrates very fast under a spray of water. The teeth are then polished.
`,
      },
      {
        heading: "Why do people say it makes gaps?",
        body: `
Tartar can fill the spaces between teeth. When it comes off, you notice gaps that were there all along, or that gum disease had already opened. The cleaning shows the gap. It doesn't make it.
`,
      },
      {
        heading: "Why can teeth feel loose afterwards?",
        body: `
Gum disease slowly destroys the bone that holds teeth in place. When there is a lot of tartar, it can hold loose teeth together like cement, so they feel firmer than they are. Taking it off shows how loose they were. Leaving it on lets the damage carry on.
`,
      },
      {
        heading: "Is it normal for teeth to be sensitive?",
        body: `
Yes, for a few days. Cold drinks can sting where tartar used to cover the root, and your gums may feel sore or bleed a little. A toothpaste for [sensitive teeth](/blog/sensitive-teeth-causes-and-relief) helps. Tell your dentist if it hasn't settled within two weeks.
`,
      },
      {
        heading: "How often do you need a cleaning?",
        body: `
Every six months suits most people. You may need it more often if you have gum disease or diabetes, wear braces, or use tobacco. A check-up will tell you whether you need one now.

At RedCity a cleaning is ${cleaning}. [Teeth cleaning](/services/teeth-cleaning) explains the visit step by step.
`,
      },
      {
        heading: "What if you never have one?",
        body: `
Tartar holds bacteria against the gums, so they become red and bleed. Over the years the bone underneath can shrink until teeth loosen. [Bleeding gums](/blog/bleeding-gums-causes-and-treatment) covers the early signs, when it can still be put right.
`,
      },
    ],
  },
  {
    slug: "severe-toothache-relief-at-night",
    title: "Toothache at Night: What Helps Until Morning",
    metaDescription:
      "Why toothache gets worse at night, what you can safely do until morning, home remedies that make it worse, and the signs that can't wait.",
    answer:
      "Raise your head on extra pillows, take paracetamol or ibuprofen as the packet says, rinse with warm salt water, and hold a cold pack to your cheek. Then see a dentist, because the pain will come back until its cause is treated. If swelling is spreading, or it is hard to breathe or swallow, go to a hospital now.",
    relatedService: "emergency-dental-care",
    sections: [
      {
        heading: "What helps until morning?",
        body: `
1. **Raise your head.** Two or three pillows can ease the throbbing.
2. **Take a painkiller you can normally take,** such as paracetamol or ibuprofen, as the packet says. Children under 16 should not have aspirin. If you are pregnant, take blood thinners, or have asthma or a stomach, kidney or heart problem, ask a doctor or pharmacist before taking ibuprofen.
3. **Rinse with warm salt water** and spit it out: half a teaspoon of salt in a glass of warm water. Don't give it to young children.
4. **Hold a cold pack to your cheek,** wrapped in a cloth, for up to 15 minutes at a time.
5. **Leave the sore tooth alone.** Eat soft food on the other side, avoid anything very hot, cold or sweet, and don't floss around it tonight.
`,
      },
      {
        heading: "What makes it worse?",
        body: `
• **Aspirin on the gum.** It burns the gum and doesn't reach the nerve.
• **Heat on a swollen cheek.** Use a cold pack instead.
• **Undiluted clove oil, or alcohol.** They can burn the gum too.
• **Leftover antibiotics.** They don't treat the cause of a toothache. Take them only if a dentist or doctor prescribes them for this problem.
`,
      },
      {
        heading: "When can't it wait until morning?",
        body: `
**Go to a hospital emergency department now** if:
• swelling is spreading to your eye, under your chin or down your neck
• it is hard to breathe, swallow or speak
• you can hardly open your mouth

**See a dentist the same day** if the pain wakes you, painkillers don't help, or you have a fever, a swollen cheek or a bad taste in your mouth. RedCity Dental is open Monday to Saturday, ${hoursOn(1)}, and Sunday, ${hoursOn(0)}. A check-up is ${checkup}.

If you have none of these signs, you can send photos of your teeth on WhatsApp first. ${photoReview}
`,
      },
      {
        heading: "Why does a toothache get worse at night?",
        body: `
When you lie flat, more blood flows to your head. The pulp inside a sore tooth sits in a hard shell and has no room to swell, so the extra pressure makes it throb. The house is also quiet, so there is less to take your mind off it. If you clench your teeth in your sleep, a cracked or sore tooth takes the strain.
`,
      },
      {
        heading: "What can the pain tell you?",
        body: `
These are clues, not answers. An examination finds the cause.

• **A quick twinge with cold or sweet things** is often sensitivity or a small cavity.
• **An ache that lingers after hot tea, or wakes you,** often means the nerve is inflamed. See [signs you might need a root canal](/blog/signs-you-might-need-a-root-canal).
• **Pain when you bite, with a swollen gum,** can mean an abscess.
• **Pain at the very back, with a swollen gum,** is often a [wisdom tooth](/blog/wisdom-tooth-impaction-pain-swelling-ludhiana).
`,
      },
    ],
  },
  {
    slug: "snap-on-dentures-overdentures",
    title: "Loose Lower Denture? How Snap-On Implant Dentures Work",
    metaDescription:
      "Lower dentures slip because there is little to hold them. How two to four implants and a clip-on denture keep it steady, who it suits and what it costs.",
    answer: `A snap-on denture (overdenture) clips onto two to four implants in the jaw, so it stays put when you eat and talk. You still take it out to clean it and at night. It is mostly used for lower dentures, which slip more than upper ones. Implants at RedCity start from ${implant} per implant, and the full cost is given in writing.`,
    relatedService: "dentures-bridges",
    sections: [
      {
        heading: "Why do lower dentures slip?",
        body: `
An upper denture rests against the roof of your mouth, which gives it suction. A lower denture has only a narrow ridge to sit on, and your tongue pushes against it all day. The ridge also shrinks over the years after teeth are lost, so even a denture that fitted well works loose.
`,
      },
      {
        heading: "Try the simple fix first",
        body: `
A loose denture doesn't always need implants. If yours is old, relining it or making a new one may be enough, with far less treatment. Ask about that first. [How to look after your dentures](/blog/denture-care-guide) lists the signs that one needs attention.
`,
      },
      {
        heading: "How does a snap-on denture work?",
        body: `
1. Two to four implants are placed in the jaw, usually towards the front.
2. The bone heals around them for about 3 to 4 months. You can usually wear an adjusted denture in the meantime.
3. Studs or a bar are fitted to the implants, and matching clips go inside the denture.
4. You press the denture down until it clicks, and lift it off to clean it.
`,
      },
      {
        heading: "Ordinary denture, snap-on denture or fixed teeth?",
        body: `
All three replace a full row of teeth. What differs is how firmly they hold, and how much treatment they need.
`,
        table: {
          caption: "Three ways to replace all the teeth in one jaw",
          columns: ["Compare", "Ordinary denture", "Snap-on denture", "Fixed teeth on implants"],
          rows: [
            ["Held by", "The gums, and sometimes paste", "Clips on 2 to 4 implants", "Usually 4 to 6 implants"],
            ["Comes out?", "Yes", "Yes", "No, only a dentist can remove it"],
            ["When you chew", "Can slip", "Steady", "Feels most like your own teeth"],
            ["Surgery", "None", "Yes", "Yes"],
            ["Daily cleaning", "Take it out and brush it", "Take it out and brush it, and clean the studs", "Clean underneath with special brushes"],
            ["Time to finish", "A few weeks", "Several months", "Several months"],
          ],
        },
      },
      {
        heading: "Who does it suit?",
        body: `
It can help if your lower denture moves even after relining, if paste no longer holds it, or if you avoid food you like. There is no upper age limit for implants. What matters is enough healthy bone, healthy gums and your general health. Smoking and uncontrolled diabetes slow healing, so mention them.
`,
      },
      {
        heading: "What does it cost in Ludhiana?",
        body: `
At RedCity, implants start from ${implant} per implant. The total depends on how many you need, the implant option, the clips, and whether your present denture can be used. You get it in writing after a check-up, which is ${checkup}.

The clips wear with use and are replaced from time to time. Check-ups and cleanings at least every ${warrantyCheckupMonths} months keep the implant warranty valid.
`,
      },
    ],
  },
  {
    slug: "nri-dental-implants-cost-punjab",
    title: "Dental Treatment in Ludhiana for NRIs: Planning and Cost",
    metaDescription:
      "What can be finished on a two or three-week visit to Punjab, and what needs two trips: implants, crowns, dentures. Prices, and records to take home.",
    answer:
      "On a two or three-week visit you can usually finish a check-up, cleaning, fillings, a root canal and crowns. Implants need two trips, because the bone takes 3 to 4 months to heal before the final teeth go on. Book the examination for your first days in Punjab, not your last week.",
    relatedService: "dental-implants",
    sections: [
      {
        heading: "What fits into one visit home?",
        body: `
This is a rough guide. Your own plan depends on what the examination finds.
`,
        table: {
          caption: "Which dental treatments fit into a two to three-week visit",
          columns: ["Treatment", "Time it needs", "One trip?"],
          rows: [
            ["Check-up, cleaning, fillings", "1 or 2 visits", "Yes"],
            ["Root canal", "1 or 2 visits, 7 to 10 days apart if there is an abscess", "Yes"],
            ["Crown or bridge", "About 3 visits over 2 to 3 weeks", "Yes, if you start in the first days"],
            ["Dentures", "A few weeks", "Sometimes. Ask before you book your flights"],
            ["Dental implant", "Placed on one trip, then 3 to 4 months of healing before the crown", "No, two trips"],
            ["Implant with a bone graft", "Another 4 to 6 months of healing", "No, two or three trips"],
          ],
        },
      },
      {
        heading: "How would a three-week stay run?",
        body: `
1. **Before you fly:** send photos of your teeth, any recent X-rays and your travel dates on WhatsApp. ${photoReview}
2. **Days 1 to 3:** the examination, and a written plan with the cost of each step.
3. **The first week:** anything that needs time to heal, such as an extraction, a root canal or placing an implant. Teeth are shaped for crowns.
4. **Weeks 2 and 3:** crowns are fitted and adjusted, and healing is checked.

Keep two or three days clear before your flight, in case something needs adjusting.
`,
      },
      {
        heading: "How do implants work over two trips?",
        body: `
On the first trip the implant is placed, and it heals after you fly home. On the next trip, at least 3 to 4 months later, the crown is made and fitted. Tell the clinic before you start if your next visit is a year away, so the plan allows for it.

Sometimes a temporary tooth can go on during the first trip. [Same-day teeth](/blog/fast-track-same-day-teeth-nri) explains when that works.
`,
      },
      {
        heading: "What does it cost?",
        body: `
RedCity's published prices, in rupees:
• check-up: ${checkup}
• cleaning: ${cleaning}
• PFM crown: from ${pfm} per tooth
• zirconia crown: from ${zirconia} per tooth
• dental implant: from ${implant} per implant

Everything else is quoted in writing after the examination. If you have dental insurance at home, ask before you travel whether it pays for treatment abroad.
`,
      },
      {
        heading: "What records should you take home?",
        body: `
Ask for copies before you leave:
• your X-rays, and a summary of what was done
• the make and size of any implant, so a dentist at home can look after it
• your written warranty and its terms

RedCity's implant warranty asks for a check-up and professional cleaning at least every ${warrantyCheckupMonths} months. If you live abroad, ask how that will work for you before treatment starts, and have the answer written on your plan.
`,
      },
      {
        heading: "What if there isn't enough time?",
        body: `
Do the part that can be done well, and finish on the next trip. Treatment squeezed into the last days before a flight leaves no time to put anything right.
`,
      },
    ],
  },
  {
    slug: "all-on-4-vs-all-on-6-implants",
    title: "All-on-4 or All-on-6: How Many Implants for a Full Arch?",
    metaDescription:
      "Both hold a fixed set of teeth on one jaw. What studies found about four implants against six, who may need six, and how the number is decided.",
    answer:
      "Both hold a full row of fixed teeth on one jaw: one on four implants, the other on six. Studies find that the implants and the teeth last about equally well with either. Six may help if you grind your teeth, smoke or have softer bone. The right number depends on your bone, your bite and your budget.",
    relatedService: "dental-implants",
    sections: [
      {
        heading: "What are All-on-4 and All-on-6?",
        body: `
When all the teeth in one jaw are missing or can't be saved, implants can hold a complete row of fixed teeth. You don't take it out. Only a dentist can.

With **All-on-4,** two implants go in the front of the jaw. Two more go further back, set at an angle to reach good bone. With **All-on-6,** two extra implants share the load.
`,
      },
      {
        heading: "What do the studies say?",
        body: `
• A 2026 review of 20 studies found that teeth on four implants lasted about as well as teeth on more than four, over up to 20 years.
• A study that followed 217 patients for 3 to 13 years found no overall difference between four and six. Six did better on some measures for people who smoke or grind their teeth, have softer bone, or still have natural teeth in the opposite jaw.

Most of these studies look back at old records instead of testing the two side by side, so the evidence isn't strong.
`,
      },
      {
        heading: "Four or six, side by side",
        body: `
Neither number is right for everyone.
`,
        table: {
          caption: "All-on-4 and All-on-6 compared",
          columns: ["Compare", "Four implants", "Six implants"],
          rows: [
            ["May suit", "Little bone at the back of the jaw", "Enough bone further back, grinding, or a strong bite"],
            ["Bone graft", "Often avoided, because the back implants are angled", "Sometimes needed at the back"],
            ["Surgery", "Four implants to place", "Six implants to place"],
            ["Cost", "Usually lower", "Usually higher, with two more implants"],
            ["Healing before the final teeth", "About 3 to 4 months", "About 3 to 4 months"],
          ],
        },
      },
      {
        heading: "Why are the final teeth planned first?",
        body: `
It helps to start with the teeth and work backwards. Where they need to sit for chewing, for speech and behind your lips decides where the implants go, and so how many are needed. Planning replacement teeth is what a prosthodontist trains in.
`,
      },
      {
        heading: "What else should you ask about?",
        body: `
• **Can any of my teeth be saved?** Ask this before you agree to have them all taken out.
• **Would a [snap-on denture](/blog/snap-on-dentures-overdentures) do?** It needs two to four implants and comes out for cleaning.
• **Will I have temporary teeth while I heal?** [Same-day teeth](/blog/fast-track-same-day-teeth-nri) explains when that is possible.
• **How will I clean underneath?** You will need special brushes, every day.

At RedCity, implants start from ${implant} per implant. A full arch is always quoted in writing after an examination and imaging, because no two plans are the same.
`,
      },
    ],
  },
  {
    slug: "composite-bonding-vs-porcelain-veneers",
    title: "Composite Bonding or Porcelain Veneers: How They Compare",
    metaDescription:
      "Bonding repairs a chip, often in one visit, with little enamel removed. Porcelain veneers last longer and resist stains, but can't be undone.",
    answer:
      "Bonding shapes tooth-coloured resin straight onto the tooth, often in one visit, with little or no enamel removed. It suits small chips and gaps. Porcelain veneers resist stains better and last longer, but some enamel is removed for good. If the change you want is small, it makes sense to start with bonding.",
    relatedService: "veneers",
    sections: [
      {
        heading: "Bonding and veneers, side by side",
        body: `
With **bonding,** the dentist adds soft resin to the tooth, shapes it, hardens it with a light and polishes it. **Porcelain veneers** are thin shells made to fit your teeth, and glued on at a later visit.
`,
        table: {
          caption: "Composite bonding and porcelain veneers compared",
          columns: ["Compare", "Composite bonding", "Porcelain veneers"],
          rows: [
            ["Suits", "Small chips and gaps, one or two teeth", "A bigger change in shape or colour, often on several teeth"],
            ["Visits", "Often one, 30 to 60 minutes a tooth", "Two or more"],
            ["Enamel removed", "Little or none", "A thin layer, for good"],
            ["Stains", "Can pick up stains over the years", "Resist stains better"],
            ["How long it lasts", "About 3 to 10 years before a touch-up or replacement", "Often 10 to 15 years"],
            ["Can it be undone?", "Usually, yes", "No"],
            ["Price at RedCity", "Quoted after an examination", "Quoted after an examination"],
          ],
          note: "Times and how long each lasts are from the Cleveland Clinic.",
        },
      },
      {
        heading: "When is neither the right first step?",
        body: `
• **Only the colour bothers you.** [Whitening](/services/teeth-whitening) may be enough. Do it before bonding or veneers, because resin and porcelain don't change colour later.
• **Your teeth are clearly crooked.** Moving them is kinder than covering them. See [aligners or braces](/blog/clear-aligners-vs-braces).
• **You grind your teeth.** Both can chip, so the grinding is dealt with first.
• **There is decay or gum disease.** That is treated first.
`,
      },
      {
        heading: "How do you choose?",
        body: `
Ask for both to be quoted in writing, with how many teeth each would cover. Then ask one more thing: "If I start with bonding, can I still have veneers later?" Usually you can. It doesn't work the other way round.
`,
      },
      {
        heading: "How do you make either one last?",
        body: `
• Don't bite nails, pens or bottle caps.
• Cut up hard food and chew it with your back teeth.
• Go easy on tea, coffee, haldi and tobacco if you have bonding.
• Brush twice a day with a soft brush, clean between your teeth, and have them checked every six months.
`,
      },
    ],
  },
  {
    slug: "single-visit-root-canal",
    title: "Single-Visit Root Canal: When One Sitting Is Enough",
    metaDescription:
      "Can a root canal be finished in one visit? Often, yes. What research says about one visit against two, and when a second visit is the safer choice.",
    answer:
      "Often, yes. If the nerve is inflamed but there is no abscess, and the canals can be cleaned and dried fully, a root canal can usually be finished in one visit. With an abscess or swelling, a second visit 7 to 10 days later is the safer choice. A year later, studies find no difference between the two.",
    relatedService: "root-canal-treatment",
    sections: [
      {
        heading: "What does the research say?",
        body: `
A Cochrane review looked at 47 studies with 5,805 people. A year after treatment, X-rays showed no difference between teeth finished in one visit and teeth treated over several. People treated in a single visit were more likely to have pain in the first week.

So the number of visits doesn't tell you whether the treatment is good. It depends on the tooth.
`,
      },
      {
        heading: "One visit or two?",
        body: `
Both clean, shape and seal the inside of the tooth. The difference is whether medicine is left inside in between.
`,
        table: {
          caption: "Root canal treatment in one visit and in two compared",
          columns: ["Compare", "One visit", "Two visits"],
          rows: [
            ["Suits", "An inflamed nerve with no abscess", "An abscess, swelling, or fluid that keeps draining"],
            ["What happens", "Cleaned and sealed on the same day", "Cleaned, medicine left inside for 7 to 10 days, then sealed"],
            ["Appointments", "One longer one", "Two shorter ones"],
            ["Pain in the first week", "More likely", "Less likely"],
            ["Result after a year", "No difference found", "No difference found"],
          ],
        },
      },
      {
        heading: "How is it decided?",
        body: `
No dentist can promise one visit before looking. It depends on:
• whether there is swelling, or pus draining from the tooth
• how many canals the tooth has, and how narrow or curved they are
• whether the canals can be dried fully before they are sealed
• how long you can comfortably keep your mouth open

You should be told before treatment starts whether one visit or two is planned. That can still change if the infection turns out to be worse than it looked.
`,
      },
      {
        heading: "Does the crown need another visit?",
        body: `
Yes. The root canal treats the inside of the tooth. A back tooth then usually needs a crown, because it has lost much of its structure and takes the load when you chew. The crown goes on about 10 to 14 days later.

At RedCity, crowns start from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth. The root canal is quoted in writing after a check-up, which is ${checkup}.
`,
      },
      {
        heading: "What if you're travelling to Ludhiana?",
        body: `
Say how far you are coming when you book, so the root canal and the crown can be planned in as few trips as possible. Our [town pages](/areas) show how many trips each treatment usually takes.
`,
      },
    ],
  },
  {
    slug: "fast-track-same-day-teeth-nri",
    title: "Same-Day Teeth on Implants: When It Works, When to Wait",
    metaDescription:
      "Can a tooth go on the same day as an implant? Sometimes, and it is temporary. What decides it, what you can eat, and how it fits a short visit to Punjab.",
    answer:
      "Sometimes. If the implant grips the bone firmly on the day it is placed, a temporary tooth can be fixed to it within days. You eat soft food while the bone heals for 3 to 4 months, and then the final crown is made. If the grip isn't firm enough, waiting is the safer choice.",
    relatedService: "dental-implants",
    sections: [
      {
        heading: "What does \"same-day teeth\" mean?",
        body: `
Dentists call it immediate loading. A tooth, or a row of teeth, is fixed to the implant on the day it is placed or soon after, instead of months later.

The tooth you go home with is temporary. It fills the gap and helps the gum keep its shape. The final crown comes later, once the bone has joined with the implant.
`,
      },
      {
        heading: "Does it work as well as waiting?",
        body: `
A Cochrane review of 26 trials compared teeth fitted straight away, early, and after the usual wait. It found no convincing difference in how many implants failed. But the reviewers rated the quality of the evidence as very low, so it doesn't settle the question.

It can work well in the right case. It isn't right for every implant.
`,
      },
      {
        heading: "What decides it?",
        body: `
• **How firmly the implant grips** when it goes in. This can only be judged on the day, so no one can promise it beforehand.
• **Enough healthy bone,** with no infection.
• **No large bone graft** at the same time.
• **Your bite.** The temporary tooth is shaped so that the opposite teeth don't press on it.
• **Smoking and grinding.** Both add to the risk.
`,
      },
      {
        heading: "What can you eat while it heals?",
        body: `
Think khichdi, dal, eggs, paneer and soft vegetables. Keep hard rotis, nuts, sugarcane and bones away from that side, because small movements can stop the bone joining with the implant.

Clean around the tooth gently every day, and don't smoke. If it feels loose, call your dentist, and don't push it back yourself.
`,
      },
      {
        heading: "Can it be done on one trip to Punjab?",
        body: `
Not from start to finish. If the implant grips well, you can fly home with a temporary tooth and come back for the final one.

1. **Days 1 to 3:** the examination, imaging and a written plan.
2. **Days 3 to 7:** the implant is placed, with a temporary tooth if it is firm enough.
3. **Days 10 to 14:** healing is checked before you fly.
4. **At least 3 to 4 months later:** the final crown is made and fitted.

[Dental treatment for NRIs](/blog/nri-dental-implants-cost-punjab) covers what else fits into a short stay.
`,
      },
      {
        heading: "What does it cost?",
        body: `
At RedCity, implants start from ${implant} per implant, which covers the implant, the abutment and the crown. Ask whether a temporary tooth is included in your written estimate, because not everyone needs one.
`,
      },
    ],
  },
  {
    slug: "dental-membership-vs-insurance",
    title: "Dental Membership or Health Insurance: What Each Covers",
    metaDescription:
      "Health insurance in India often leaves out routine dental care. What a clinic membership covers instead, when it pays for itself, and when to skip it.",
    answer:
      "They do different jobs. Health insurance is for large hospital bills you can't predict, and many policies leave out routine dental care. A dental membership is a fee paid to one clinic that covers check-ups and lowers what you pay for treatment there. If you only want one check-up a year, you may not need one.",
    relatedService: "cost-and-payment",
    sections: [
      {
        heading: "Does health insurance cover dental treatment?",
        body: `
Many Indian health policies pay for dental treatment only when an illness or injury makes it necessary, as part of a hospital stay. Arogya Sanjeevani, a standard policy sold by many insurers, works this way. It leaves out outpatient (OPD) treatment, and that is how check-ups, cleanings, fillings and crowns are normally done.

Policies differ, so look in yours for "dental treatment" and "outpatient" (OPD), or ask your insurer:
• Are fillings, root canals and crowns covered?
• Is there a waiting period, or a limit for each year?
• Can I go to any dentist?
• What papers will you need from the clinic?
`,
      },
      {
        heading: "What does RedCity's membership cover?",
        body: `
You pay for 3, 6 or 12 months. These are the prices for 3 months:
• **${basic.name},** from ${formatRupees(basic.price[3])}: check-ups included
• **${advanced.name},** from ${formatRupees(advanced.price[3])}: check-ups and cleanings included
• **${pro.name},** from ${formatRupees(pro.price[3])}: for people in treatment, or planning more
• **${family.name},** from ${formatRupees(family.price[3])}: for two adults and two children

Members also pay less for treatment at RedCity. The exact terms are in the table on [prices and plans](/cost-and-payment).
`,
      },
      {
        heading: "Insurance and membership, side by side",
        body: `
One doesn't replace the other.
`,
        table: {
          caption: "Health insurance and RedCity Dental's membership compared",
          columns: ["Compare", "Health insurance", "RedCity membership"],
          rows: [
            ["Meant for", "Hospital bills you can't predict", "Dental care you can plan"],
            ["Check-ups", "Often not covered", "Included in every plan"],
            ["Cleanings", "Often not covered", `Included in ${advanced.name}, ${pro.name} and ${family.name}`],
            ["Where you can use it", "Hospitals and clinics your insurer accepts", "RedCity Dental only"],
            ["Claim forms", "Yes", "None: member prices apply at the visit"],
            ["Hospital care after an accident", "Often covered. Check your policy", "Not covered"],
          ],
        },
      },
      {
        heading: "When does a membership pay for itself?",
        body: `
Two check-ups and two cleanings cost ${formatRupees(routineYear)} a year when you pay for each visit. The 12-month ${advanced.name} plan is ${formatRupees(advanced.price[12])} and includes them. So it pays for itself if you come twice a year. If you come once, paying for that visit costs less.

The calculator on [prices and plans](/cost-and-payment) works it out with your own numbers.
`,
      },
      {
        heading: "When might you not need one?",
        body: `
• Your teeth are healthy, and you come in once a year.
• You are moving away from Ludhiana soon.
• You need one treatment and nothing else. Ask for its price both ways, with and without a membership.
`,
      },
    ],
  },
  {
    slug: "dental-fluorosis-treatment-punjab",
    title: "Dental Fluorosis in Punjab: Causes and Treatment",
    metaDescription:
      "White or brown marks from fluoride in the water: which parts of Punjab are affected, how to protect a child, and what helps, from whitening to veneers.",
    answer:
      "Fluorosis is a mark left in the enamel when a child takes in too much fluoride while the teeth are still forming, up to about age eight. It shows as white lines or patches, or brown stains when it is worse. Mild fluorosis doesn't harm the teeth. If the marks bother you, whitening, bonding or veneers can make them less visible.",
    relatedService: "veneers",
    sections: [
      {
        heading: "What causes fluorosis?",
        body: `
A little fluoride protects teeth from decay. Too much, while the adult teeth are still forming under a child's gums, leaves marks in the enamel. It usually comes from drinking water that is naturally high in fluoride, or from small children swallowing toothpaste.

You can't get it as an adult. Teeth that are already through can't develop it, and it doesn't spread from tooth to tooth.
`,
      },
      {
        heading: "Which parts of Punjab have high fluoride?",
        body: `
The Central Ground Water Board lists parts of Bathinda, Faridkot, Ferozepur, Mansa, Muktsar and Ropar districts where groundwater has more than 1.5 mg of fluoride in a litre. That is the most the World Health Organization recommends for drinking water.

It can differ from one borewell to the next, so the only way to know is to have your own water tested. Boiling doesn't take fluoride out. The American Dental Association says almost all reverse osmosis (RO) filters remove most of it when they are working properly.
`,
      },
      {
        heading: "How do you protect a child?",
        body: `
• Use a smear of fluoride toothpaste until age 3, and a pea-sized amount from 3 to 6.
• Do the brushing yourself while they are small, and teach them to spit it out.
• Don't give fluoride mouthwash to a child under six, or fluoride tablets at any age, unless a dentist has advised it.
• If you use borewell water, have it tested, above all if you make a baby's formula with it.

Don't stop using fluoride toothpaste. In these amounts it protects children from decay, which does far more harm than mild fluorosis.
`,
      },
      {
        heading: "How is fluorosis treated?",
        body: `
Fluorosis only needs treating if the marks bother you, or if the enamel is weak. It makes sense to start with the treatment that removes the least tooth.
`,
        table: {
          caption: "Treatment for dental fluorosis, by what the teeth look like",
          columns: ["What you see", "What can help"],
          rows: [
            ["Faint white lines", "Often nothing. They don't harm the tooth"],
            ["White patches or light brown marks", "Whitening, or polishing away a very thin layer of enamel (microabrasion)"],
            ["Darker brown stains", "Often two treatments together, such as whitening and then bonding. Sometimes veneers"],
            ["Pitted or crumbling enamel", "Bonding or veneers, or a crown if the tooth is badly weakened"],
          ],
        },
      },
      {
        heading: "Does whitening work on fluorosis?",
        body: `
It can help. A 2018 review looked at six trials with 348 patients. A clear resin that soaks into the marks helped the most, then bleaching, then microabrasion. The reviewers also said the evidence was limited, so nobody can promise a result.

The American Dental Association says brown fluorosis stains may respond better than white ones. White marks can still show less once the rest of the tooth is lighter. Ask what is realistic for your own teeth before you decide.
`,
      },
      {
        heading: "Is it fluorosis, or something else?",
        body: `
Fluorosis usually marks the same teeth on the left and on the right. A white or brown spot on just one tooth, or close to the gum, can be early decay. Decay needs treating, and it needs treating sooner, so have any new spot looked at.

At RedCity a check-up is ${checkup}. Whitening, bonding and [veneers](/services/veneers) are each quoted in writing after it. [Bonding or veneers](/blog/composite-bonding-vs-porcelain-veneers) explains which removes less of the tooth.
`,
      },
    ],
  },
  {
    slug: "full-mouth-rehabilitation-tooth-wear-bruxism",
    title: "Worn-Down Teeth: Causes and How They're Rebuilt",
    metaDescription:
      "Teeth that look short, chip or feel sensitive may be worn by grinding or acid. How to find the cause, slow it down, and what rebuilding them involves.",
    answer:
      "Teeth wear down from grinding, from acid in food, drink or reflux, or because missing back teeth leave the front ones to do all the work. The cause comes first, because new teeth wear down the same way. Light wear may only need a night guard. Heavy wear can mean crowns on many teeth, done in stages.",
    relatedService: "full-mouth-rehabilitation",
    sections: [
      {
        heading: "How can you tell your teeth are wearing down?",
        body: `
• Your front teeth look shorter or flatter than in old photos.
• The edges look thin, or keep chipping.
• Teeth look yellower, because the enamel over the darker layer has thinned.
• Cold, hot or sweet things sting.
• Your jaw aches or you have a headache when you wake up.
`,
      },
      {
        heading: "What causes it?",
        body: `
**Grinding (bruxism).** Many people clench or grind in their sleep and don't know it. It is linked to stress and anxiety, smoking, alcohol, a lot of caffeine, some medicines and sleep apnoea.

**Acid.** Cold drinks, packaged juice, lemon water, pickles and sour sweets soften enamel. So does stomach acid from reflux or frequent vomiting.

**Missing back teeth.** When there is nothing to chew with at the back, the front teeth take a load they weren't made for.

Many people have more than one of these.
`,
      },
      {
        heading: "What can you do now?",
        body: `
1. Keep sour food and fizzy drinks to mealtimes, and use a straw.
2. Wait at least an hour after them before you brush, because the enamel is soft.
3. Ask a dentist whether you need a night guard.
4. See a doctor about reflux, or if you snore loudly and wake up tired. Those can be signs of sleep apnoea.
5. Cut down on caffeine, alcohol and tobacco.
`,
      },
      {
        heading: "How are worn teeth treated?",
        body: `
It depends on how much tooth is left. Not every worn tooth needs a crown.
`,
        table: {
          caption: "How worn teeth are usually treated, by how much they have worn",
          columns: ["How worn", "What usually helps"],
          rows: [
            ["A little, on a few teeth", "Dealing with the cause, a night guard, and check-ups to see whether it is changing"],
            ["Clearly worn, on some teeth", "Building those teeth up with bonding, fillings or crowns"],
            ["Most teeth, and the bite has become shorter", "Full mouth rehabilitation: one plan to rebuild the teeth in stages"],
          ],
        },
      },
      {
        heading: "What happens in a full mouth rehabilitation?",
        body: `
1. **Examination and records:** X-rays, photographs and models of your teeth.
2. **A written plan,** with the stages, the options and the cost.
3. **Healthy teeth and gums first:** fillings, root canals and gum care.
4. **A trial of the new bite,** with temporary crowns or a removable appliance, so you can live with it before anything is final.
5. **The final teeth,** made in sections.
6. **A night guard and regular check-ups,** to protect them.

With crowns and bridges it often takes several weeks to a few months. It takes longer if you need implants.
`,
      },
      {
        heading: "What does it cost?",
        body: `
There is no single price, because no two plans are the same. Crowns at RedCity start from ${pfm} (PFM) or ${zirconia} (zirconia) per tooth, and you get the whole plan in writing, stage by stage, after an examination. Longer treatment can be paid for in stages.

Ask which stage matters most and what can safely wait. [Full mouth rehabilitation](/services/full-mouth-rehabilitation) explains more.
`,
      },
    ],
  },
  {
    slug: "wisdom-tooth-impaction-pain-swelling-ludhiana",
    title: "Wisdom Tooth Pain and Swelling: When Must It Come Out?",
    metaDescription:
      "A sore, swollen gum behind the last tooth is often a wisdom tooth with no room. What helps, when it needs removing, and when swelling is an emergency.",
    answer:
      "Pain and swelling behind the last tooth often mean a wisdom tooth is only partly through, with food trapped under the gum. Rinse with warm salt water and see a dentist. The tooth usually has to come out if it keeps getting infected or harms the tooth beside it. If it causes no trouble, it can usually stay.",
    relatedService: "tooth-extraction",
    sections: [
      {
        heading: "When can't it wait?",
        body: `
**Go to a hospital emergency department now** if swelling is spreading to your eye, under your chin or down your neck, or it is hard to breathe, swallow or speak.

**See a dentist the same day** if you can't open your mouth fully, have a fever, have a swollen cheek, or can taste pus.
`,
      },
      {
        heading: "Why do wisdom teeth hurt?",
        body: `
Wisdom teeth are the last to arrive, usually in the late teens or early twenties. Often there isn't enough room, so the tooth gets stuck under the gum or against the tooth in front. Dentists call this an impacted tooth.

When it is only half through, a flap of gum covers part of it. Food and germs collect under the flap, and the gum becomes sore and swollen. This infection is called pericoronitis. With treatment it usually settles within a week or two, but it can come back.
`,
      },
      {
        heading: "What helps at home?",
        body: `
• Rinse with warm salt water three or four times a day.
• Keep brushing gently at the back with a small, soft brush.
• Take paracetamol or ibuprofen as the packet says, if you can normally take them.
• Eat soft food on the other side.

Don't put aspirin on the gum or heat on the swelling, and don't take leftover antibiotics.
`,
      },
      {
        heading: "Does it have to come out?",
        body: `
Not always. An examination and an X-ray show where the tooth is lying and how close it is to the nerve.
`,
        table: {
          caption: "When a wisdom tooth is usually removed and when it can stay",
          columns: ["What the dentist finds", "What usually happens"],
          rows: [
            ["No pain, and you can keep it clean", "It stays, and is looked at during check-ups"],
            ["One sore, swollen gum, with room for the tooth", "The gum is cleaned, and the flap is sometimes trimmed"],
            ["The gum keeps getting infected", "The tooth is usually taken out"],
            ["Decay in it, or in the tooth beside it", "It is often taken out"],
            ["A cyst, or harm to the next tooth's root", "It is taken out"],
          ],
        },
      },
      {
        heading: "What is the removal like?",
        body: `
The area is numbed, so you feel pressure but not pain. The NHS says it often takes a few minutes, and up to about 40 if the tooth is awkward. A buried tooth may need a small cut in the gum, or come out in pieces.

As with any operation, there are risks: a painful dry socket, infection, and numbness in the lip, tongue or chin. The numbness usually gets better, but it can last for weeks or months. Ask how close your tooth is to the nerve.

Some buried wisdom teeth are taken out by an oral and maxillofacial surgeon, so ask who will do yours.
`,
      },
      {
        heading: "How long does it take to heal?",
        body: `
Pain and swelling usually start to ease after a day or two, and can last up to two weeks. After a difficult removal you may want one to three days off work.

Eat soft food. For the first few days don't smoke, use a straw or rinse hard, because the blood clot in the socket needs to stay put. [Tooth extraction](/services/tooth-extraction) has the full aftercare. At RedCity a check-up is ${checkup}, and removal is quoted in writing after it.
`,
      },
    ],
  },
  {
    slug: "bridal-pre-wedding-smile-makeover-timeline",
    title: "Teeth Before the Wedding: What to Do, and When",
    metaDescription:
      "A timeline for getting your teeth ready for a wedding: when to book a check-up, whitening, bonding, veneers and a cleaning, and what to leave alone.",
    answer:
      "Have a check-up three to six months before the wedding. That leaves time for anything slow, such as veneers or gum treatment. Do whitening one to two months before, and a cleaning in the last two weeks. Start nothing new in the final week. For many people, a cleaning and perhaps whitening are all they need.",
    relatedService: "veneers",
    sections: [
      {
        heading: "The timeline",
        body: `
Work backwards from the first function, not from the wedding day.
`,
        table: {
          caption: "When to do each dental treatment before a wedding",
          columns: ["When", "What to do", "Why then"],
          rows: [
            ["3 to 6 months before", "Check-up. Fillings, gum treatment, crowns or veneers, if you need them", "Leaves time to heal and to adjust things"],
            ["1 to 2 months before", "Whitening, if you want it", "The colour settles, and any sensitivity passes"],
            ["2 to 3 weeks after whitening", "Bonding, matched to the new colour", "Resin and porcelain don't change colour later"],
            ["1 to 2 weeks before", "Cleaning and polishing", "Any soreness in the gums settles in a few days"],
            ["The last week", "Nothing new", "There would be no time to put a problem right"],
          ],
        },
      },
      {
        heading: "What do you actually need?",
        body: `
Start with the smallest treatment that gives you what you want.

• **Teeth look dull or yellow:** a cleaning first, then whitening if you still want it.
• **A small chip or gap:** [bonding](/blog/composite-bonding-vs-porcelain-veneers), often in one visit.
• **Marks that whitening doesn't shift:** veneers, planned months ahead.
• **Crooked teeth:** braces or aligners usually take a year or more, so start well ahead, or leave it until after the wedding.
• **A missing tooth:** a bridge takes about two to three weeks. An implant takes several months, but a temporary tooth can often fill the gap for the photos.
`,
      },
      {
        heading: "What should you avoid?",
        body: `
• **Crowns or veneers in a rush.** Enamel that has been removed doesn't grow back, and a rushed fit is hard to put right.
• **Salon and online whitening kits.** They can burn the gums. [Whitening myths](/blog/teeth-whitening-myths) explains why.
• **Whitening for the first time in the final week.** Teeth can be sensitive for a few days.
`,
      },
      {
        heading: "Looking after your teeth during the functions",
        body: `
• Rinse with water after tea, coffee, cola and mithai.
• Don't open bottles or packets with your teeth.
• Keep a travel brush and floss in your bag.
• If you had whitening, go easy on haldi, chai and tobacco in the first days.
`,
      },
      {
        heading: "What does it cost?",
        body: `
At RedCity a check-up is ${checkup} and a cleaning is ${cleaning}. Whitening, bonding and veneers are quoted in writing after the check-up, so you can decide what fits the wedding budget. Say the wedding date when you book.

Parents can use the same timeline. New dentures or a bridge take a few weeks, so start those early too.
`,
      },
    ],
  },
  {
    slug: "guided-dental-implant-surgery",
    title: "Guided or Freehand Implant Surgery: What's the Difference?",
    metaDescription:
      "A surgical guide works like a ruler for placing an implant. What the studies found, when a guide helps most, and when freehand surgery is suitable.",
    answer:
      "In guided surgery, a template made from your scan sits over your teeth or gum and steers the drill. In freehand surgery, the dentist places the implant by eye, using the same X-rays or scan to plan it. Guides are more accurate on average, and both work well. A guide helps most when space is tight or several implants are placed together.",
    relatedService: "dental-implants",
    sections: [
      {
        heading: "Think of a ruler",
        body: `
Draw a line by hand and it will be nearly straight. Draw it along a ruler and it goes where you meant it to. A surgical guide does the ruler's job, as the picture above shows.

It matters because an implant has to sit in solid bone, clear of the nerve in the lower jaw, the sinus above the upper teeth and the roots on each side.
`,
      },
      {
        heading: "How is a guide made?",
        body: `
1. A three-dimensional scan shows the height and width of the bone.
2. A scan or an impression records the teeth and gums.
3. The final tooth is planned first, and then the implant that will hold it.
4. A plastic template is made with a sleeve that sets the position, angle and depth of the drill.
`,
      },
      {
        heading: "What do the studies say?",
        body: `
A review published in BDJ Open in 2021 found that both methods gave high success rates. When its studies were combined, 2.25% of implants placed with a guide failed, and 6.42% of those placed freehand.

A larger review in 2025, of 45 studies, found guided placement more accurate. It also said that freehand surgery is still suitable for straightforward cases.
`,
      },
      {
        heading: "Guided and freehand, side by side",
        body: `
Planning and the dentist's training matter with either method.
`,
        table: {
          caption: "Guided and freehand dental implant surgery compared",
          columns: ["Compare", "Guided", "Freehand"],
          rows: [
            ["How the drill is steered", "Through a sleeve in a template", "By the dentist's hand and eye"],
            ["Accuracy", "Higher on average", "Good in straightforward cases"],
            ["Preparation", "A scan, a digital plan and time to make the template", "X-rays or a scan, and less waiting"],
            ["Cut in the gum", "Can sometimes be smaller", "Usually opened enough to see the bone"],
            ["Changing the plan during surgery", "Harder, because the template is fixed", "Easier"],
            ["Healing afterwards", "About 3 to 4 months", "About 3 to 4 months"],
          ],
        },
      },
      {
        heading: "When does a guide help most?",
        body: `
• The bone is thin, or close to the nerve or the sinus.
• The gap is narrow, between two natural roots.
• It is a front tooth, where a small tilt shows.
• Several implants have to line up under one bridge.
`,
      },
      {
        heading: "What should you ask?",
        body: `
Ask how your implant will be planned, whether a guide would help in your case, and whether it changes the price. At RedCity, whether a surgical guide is used depends on your case, and it is explained to you before you decide.

Implants start from ${implant} per implant, with the full cost in writing after an examination. [What changes the price](/blog/dental-implant-cost-factors) goes through each part.
`,
      },
    ],
  },
  {
    slug: "dental-implants-with-bone-loss",
    title: "Can You Have Dental Implants With Bone Loss?",
    metaDescription:
      "Often, yes. What bone grafts and sinus lifts are, how many months they add, when an implant can be placed without one, and the alternatives.",
    answer:
      "Often, yes. The jawbone shrinks after a tooth is lost, but it can be built up with a bone graft, or the implant can sometimes be placed where enough bone is left. A graft usually adds 4 to 6 months of healing, and a large one can take longer. An examination and imaging show which choices you have.",
    relatedService: "dental-implants",
    sections: [
      {
        heading: "Why does the bone shrink?",
        body: `
Chewing on a tooth keeps the bone around it busy. When the tooth is gone, the bone has less to do, and it slowly becomes lower and thinner. Gum disease, a long-standing infection, an injury and years of wearing a loose denture can all take bone away too.

So the longer a gap is left, the less bone there usually is to work with.
`,
      },
      {
        heading: "What are the options?",
        body: `
They range from no extra surgery to rebuilding the bone first.
`,
        table: {
          caption: "Options for replacing teeth when there is bone loss",
          columns: ["Option", "What it means", "Extra time"],
          rows: [
            ["A shorter or angled implant", "The implant is placed where there is still enough bone", "Usually none"],
            ["Bone graft", "Bone or a bone substitute is packed into the thin area, and your own bone grows into it", "Usually 4 to 6 months. A large graft can need 9 to 12"],
            ["Sinus lift", "The floor of the sinus is raised, and graft is placed under it. It is for upper back teeth", "Usually 4 to 6 months"],
            ["No implant", "A bridge or a denture, which don't need the same bone", "None"],
          ],
        },
      },
      {
        heading: "What is a bone graft like?",
        body: `
It is done under local anaesthetic. The gum is opened, the graft is placed and the gum is stitched over it. Expect some swelling and tenderness, which should go within a week or two. The bone underneath takes months.

The graft works as a scaffold for your own bone to grow into. Once it has healed, the Cleveland Clinic advises having the implant within 6 to 12 months, before the new bone starts to shrink again.
`,
      },
      {
        heading: "What makes a graft more likely to fail?",
        body: `
Smoking is a big one. Uncontrolled diabetes and untreated gum disease also slow healing. Tell the dentist about every medicine you take, above all tablets or injections for osteoporosis and blood thinners.

Call your dentist if pain or swelling gets worse after the first week, or if you see pus.
`,
      },
      {
        heading: "What happens at the examination?",
        body: `
1. Your gums and the gap are checked, along with your general health.
2. An X-ray or scan shows the height and width of the bone, and where the nerve or sinus lies.
3. You hear which options fit, with the time and the cost of each, in writing.

At RedCity a check-up is ${checkup} and implants start from ${implant} per implant. A graft or sinus lift is listed separately on the estimate, so you can see what it adds.
`,
      },
      {
        heading: "What if you don't want a graft?",
        body: `
That is a reasonable choice. A [bridge or a denture](/services/dentures-bridges) can replace teeth without one. If your lower denture slips, two implants towards the front, where there is often more bone, may be enough to [hold it in place](/blog/snap-on-dentures-overdentures).
`,
      },
    ],
  },
  {
    slug: "clear-aligners-vs-braces",
    title: "Clear Aligners or Braces: Which Should You Choose?",
    metaDescription:
      "Aligners come out for meals but need 22 hours of wear a day. Braces work all day and suit harder cases. How they compare, and where veneers fit in.",
    answer:
      "Clear aligners are hard to see and come out for meals, but they only work if you wear them for at least 22 hours a day. Fixed braces show more, but they work all the time and can suit more difficult movements. An orthodontist, the dentist who specialises in moving teeth, can tell you which will work for yours.",
    relatedService: "veneers",
    sections: [
      {
        heading: "Aligners and braces, side by side",
        body: `
Both move teeth by pressing on them gently for months. Aligners are a series of clear plastic trays. Braces are brackets glued to the teeth and joined by a wire.
`,
        table: {
          caption: "Clear aligners and fixed braces compared",
          columns: ["Compare", "Clear aligners", "Fixed braces"],
          rows: [
            ["How they look", "Hard to see", "Easy to see. Tooth-coloured brackets show less"],
            ["Eating", "Take them out first, so nothing is off the menu", "Avoid hard and sticky food"],
            ["Cleaning", "Brush and floss as usual, and clean the trays", "Takes longer, with small brushes around the wire"],
            ["What it asks of you", "At least 22 hours of wear a day, and a new tray about every week", "Nothing to put in, but careful cleaning"],
            ["Harder movements", "Possible in many cases, not all", "Often more predictable"],
            ["Visits", "Check-ups at intervals set by your orthodontist", "Every 6 to 8 weeks to adjust them"],
            ["Time", "Depends on the case. Not always faster", "Usually 1 to 2 years"],
            ["Afterwards", "A retainer", "A retainer"],
          ],
          note: "From the American Association of Orthodontists and the NHS.",
        },
      },
      {
        heading: "Who tends to do well with aligners?",
        body: `
People who will really keep them in. If you snack through the day, sip chai for hours or often misplace things, 22 hours is hard to reach, and the teeth stop moving as planned.

Take the trays out for anything except water. Hot tea can bend them, and sugary drinks get trapped against the teeth.
`,
      },
      {
        heading: "Can veneers straighten teeth instead?",
        body: `
No. They only change how the front looks. Covering a clearly crooked tooth means cutting away more healthy enamel to make it look straight, and the bite underneath stays as it was.

Veneers or [bonding](/blog/composite-bonding-vs-porcelain-veneers) can suit teeth that are nearly straight, with a small gap or an uneven edge. If your teeth do need moving, moving them first often means less has to be done to them afterwards.
`,
      },
      {
        heading: "What has to be healthy first?",
        body: `
Decay and gum disease are treated before teeth are moved, because plaque is harder to clean off during treatment. Have a check-up and a cleaning before you start.

At RedCity a check-up is ${checkup} and a cleaning is ${cleaning}. Braces and aligners aren't on RedCity's list of treatments, so ask about them before you travel.
`,
      },
      {
        heading: "Questions to ask before you start",
        body: `
1. Who plans the treatment, and are they an orthodontist?
2. Will I be examined in person before it starts, and how often after that?
3. What does the price include: extra trays, broken brackets, the retainer?
4. How long will I need to wear the retainer?

Have your mouth examined in person before any aligners are made, even if you order them online. X-rays and a look at your gums come first.
`,
      },
    ],
  },
  {
    slug: "sensitive-teeth-causes-and-relief",
    title: "Sensitive Teeth: Causes, Home Care and When to See a Dentist",
    metaDescription:
      "Why teeth sting with cold water, hot chai or sweets, how to use sensitive toothpaste properly, and the signs that mean you should see a dentist.",
    answer:
      "Teeth sting with cold, hot or sweet things when the layer under the enamel is exposed, often by hard brushing, acid or shrinking gums. A toothpaste for sensitive teeth, used every day and not rinsed off, helps most people within a few weeks. See a dentist if the pain lingers, stays in one tooth, or hurts when you bite.",
    relatedService: "root-canal-treatment",
    sections: [
      {
        heading: "Why do teeth become sensitive?",
        body: `
Under the hard enamel is a softer layer called dentine. It is full of tiny channels that lead towards the nerve. When enamel wears away or gums shrink back, cold, heat and sweetness get into those channels, and you feel a quick, sharp jolt.
`,
      },
      {
        heading: "What causes it?",
        body: `
• **Brushing too hard,** or with a hard brush. It wears the enamel and pushes the gums back.
• **Acid.** Fizzy drinks, juice, lemon and stomach acid from reflux soften enamel. Brushing straight afterwards wears it faster.
• **Shrinking gums,** from gum disease or with age.
• **Grinding,** which wears down or cracks the teeth.
• **Whitening.** It often causes sensitivity, which usually settles when the treatment ends.

Decay, a crack or an infection can feel the same at first. That is why sensitivity that doesn't settle needs a check.
`,
      },
      {
        heading: "What helps at home?",
        body: `
1. Use a toothpaste with potassium nitrate, potassium citrate or stannous fluoride. It works slowly, and it wears off if you stop.
2. Spit after brushing, but don't rinse, so that it stays on your teeth.
3. At night, rub a little on the sore spot with a clean finger and leave it there.
4. Use a soft brush and small circles, without pressing.
5. Wait at least an hour after sour food or fizzy drinks before you brush.

Give it a few weeks.
`,
      },
      {
        heading: "Sensitivity, or something more?",
        body: `
How long the pain lasts, and how many teeth it affects, tell you the most.
`,
        table: {
          caption: "Ordinary sensitivity and signs of a bigger problem compared",
          columns: ["Compare", "Usually just sensitivity", "Needs a check soon"],
          rows: [
            ["How long it lasts", "A few seconds", "It lingers after the cold or hot has gone"],
            ["Where", "Several teeth, near the gum", "One particular tooth"],
            ["When you bite", "No pain", "It hurts"],
            ["At night", "You sleep through", "It wakes you"],
            ["Other signs", "None", "Swelling, a bad taste or a fever"],
            ["With sensitive toothpaste", "Better in a few weeks", "No change"],
          ],
        },
      },
      {
        heading: "How does a dentist treat it?",
        body: `
First by finding the cause, sometimes with an X-ray. Then, depending on what it is:
• a fluoride gel or another treatment painted onto the tooth
• a filling over a worn or decayed spot
• gum treatment, or sometimes a graft to cover a bare root
• a night guard, if you grind your teeth

Most sensitive teeth never need a root canal. It is only for a tooth whose nerve is badly inflamed or infected. See [signs you might need one](/blog/signs-you-might-need-a-root-canal).

At RedCity a check-up is ${checkup}, and you hear what was found, your options and the cost before any treatment starts.
`,
      },
    ],
  },
  {
    slug: "bleeding-gums-causes-and-treatment",
    title: "Bleeding Gums When You Brush: Causes and Treatment",
    metaDescription:
      "Gums that bleed when you brush are often an early sign of gum disease, and the early stage can be reversed. What helps at home and when to get help.",
    answer:
      "Gums that bleed when you brush are usually an early sign of gum disease, caused by plaque along the gum line. Don't stop brushing there. Clean gently and thoroughly twice a day, and clean between your teeth once a day. If they still bleed after two weeks, see a dentist. The early stage can be reversed.",
    relatedService: "teeth-cleaning",
    sections: [
      {
        heading: "Why do gums bleed?",
        body: `
Plaque is a sticky film of bacteria that forms on teeth every day. If it stays along the gum line, the gums become red, swollen and quick to bleed. After a while it hardens into tartar, which a toothbrush can't remove.

It often doesn't hurt, and that is why people ignore it.
`,
      },
      {
        heading: "Two stages of gum disease",
        body: `
The first stage can be put right. The second can only be stopped from getting worse, which is why early bleeding is worth acting on.
`,
        table: {
          caption: "Gingivitis and periodontitis compared",
          columns: ["Compare", "Early (gingivitis)", "Later (periodontitis)"],
          rows: [
            ["What you notice", "Red or puffy gums that bleed when you brush", "Gums pulling back, bad breath, gaps, loose teeth"],
            ["What is affected", "Only the gum", "The gum and the bone that holds the teeth"],
            ["Can it be reversed?", "Yes", "No, but it can be controlled"],
            ["What it usually needs", "A cleaning and better daily care", "Deep cleaning under the gums, sometimes over several visits"],
          ],
        },
      },
      {
        heading: "What should you do at home?",
        body: `
1. Brush for two minutes, twice a day, with a soft brush and fluoride toothpaste. Angle it towards the gum.
2. Don't skip the places that bleed. Gentle cleaning is what lets them heal.
3. Clean between your teeth once a day with floss or small interdental brushes.
4. Spit and don't rinse. Don't use mouthwash straight after brushing.
5. Stop smoking and chewing tobacco. Tobacco makes gum disease worse, and it can hide the bleeding.
`,
      },
      {
        heading: "When should you see a dentist?",
        body: `
**Book a check-up** if your gums still bleed after two weeks of careful cleaning, are sore or swollen, or if your breath stays bad.

**Ask for an urgent appointment** if a tooth is loose, your gums are very sore and swollen, or you have an ulcer, a lump, or a red patch in your mouth. Have an ulcer or patch that lasts more than three weeks examined, even if it doesn't hurt.
`,
      },
      {
        heading: "Who is more at risk?",
        body: `
• People with diabetes. The World Health Organization notes a link that runs both ways: each can affect the other.
• People who smoke or chew tobacco.
• Pregnant women, whose gums can bleed more easily.
• People who take certain medicines, including blood thinners. Don't stop a medicine by yourself. Tell your dentist and doctor about the bleeding.
`,
      },
      {
        heading: "How is it treated?",
        body: `
The dentist measures the space between your gums and teeth to see how far it has gone. An early case needs scaling, and advice on cleaning. A later one needs deep cleaning, and sometimes surgery or removing a tooth that can't be saved.

Scaling [doesn't damage enamel or loosen healthy teeth](/blog/does-teeth-cleaning-damage-enamel). At RedCity a check-up is ${checkup} and a cleaning is ${cleaning}. Deeper treatment is quoted in writing first.
`,
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
