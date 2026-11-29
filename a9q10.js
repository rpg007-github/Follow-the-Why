window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q10 = {
title: "How do targeted cancer drugs work?",
blocks: [
{p:"Old chemotherapy is a blunt tool: it hits any cell that's dividing, cancer or not. Then in the early 2000s, a pill called imatinib turned a deadly leukemia into a condition many patients can manage for years. It worked because it hit one protein that the cancer depended on and normal cells mostly didn't. So what does \"targeted\" actually mean? The real question is: what is different about this cancer cell, and can a drug find that difference?"},

{h:"Fundamentals"},
{q:"How is a targeted drug different from classic chemotherapy?",
 a:"Classic chemotherapy attacks a process every dividing cell uses, like copying DNA or building the mitotic spindle. A targeted drug attacks a specific molecule that's abnormal or overused in the cancer, often the product of an oncogene. So the idea is to hit what's different, not what's shared."},
{q:"What are the two main kinds of targeted drug, and how can you often tell them apart by name?",
 a:"Small molecules, which are small enough to enter cells and often block an enzyme from inside. Many end in \"inib,\" as in imatinib, for inhibitor. And monoclonal antibodies, large proteins that bind a target on the cell surface or outside the cell. Their names end in \"mab,\" as in trastuzumab. The size difference tells you where each can work."},
{q:"Most small molecule targeted drugs block kinases. Where on the kinase do many of them bind?",
 a:"In the pocket where ATP normally sits. A kinase moves a phosphate from ATP onto its target, so if a drug fills the ATP pocket, the kinase can't do its job. That's competitive inhibition, the same idea from your enzyme lessons. The hard part is selectivity: humans have hundreds of kinases with similar ATP pockets, so a drug has to fit one shape better than the others."},
{q:"Why can't an antibody block a kinase inside the cell?",
 a:"An antibody is a large protein, far too big and polar to cross the membrane. So antibodies work on things the cell displays outside: receptors, or growth factors floating near the cell. Trastuzumab binds the outside part of HER2. A common wrong answer is that antibodies can go anywhere in the body, so they can reach anything."},
{q:"Why does a patient's tumor need to be tested before many targeted drugs are given?",
 a:"Because the drug only helps if the target is there and the tumor depends on it. A HER2 drug helps HER2 positive tumors. An EGFR kinase inhibitor helps lung cancers with certain EGFR mutations. Without the target, the patient gets the side effects and none of the benefit."},

{h:"Connecting the courses"},
{q:"Imatinib blocks the BCR ABL kinase in chronic myeloid leukemia. Why does it hurt the cancer more than normal cells?",
 a:"The leukemia cells depend heavily on the always on BCR ABL kinase, while normal cells mostly don't need ABL at that level. Remove the signal the cancer is built around and it collapses. Imatinib also blocks a few related kinases, such as KIT, which is why it's also used in gastrointestinal stromal tumors driven by KIT."},
{q:"Some tumors use hormones as their growth signal. How do hormone therapies count as targeted?",
 a:"Many breast cancers carry estrogen receptors and grow when estrogen binds. Tamoxifen blocks the receptor in breast tissue, and aromatase inhibitors block the enzyme that makes estrogen from androgens in many tissues after menopause. Prostate cancers often depend on androgen signaling, so blocking androgens helps. The target is the cancer's dependence on a hormone signal."},
{q:"PARP inhibitors are used in some cancers with BRCA mutations. What's the target, and why does it work only in those tumors?",
 a:"PARP helps repair single strand DNA breaks. Normal cells can survive without it because they have BRCA to fix the double strand breaks that result. BRCA mutant tumor cells can't, so blocking PARP leaves them with breaks they can't repair. The target isn't an oncogene. It's a weakness created by a missing tumor suppressor."},
{q:"Antibodies can carry a poison. How does that change what an antibody can do?",
 a:"An antibody drug conjugate is an antibody chemically linked to a powerful chemotherapy drug. The antibody delivers the drug to cells displaying the target, the cell takes it in, and the poison is released inside. It's targeted delivery of a blunt tool. Side effects still happen, partly because some normal cells also display the target."},
{q:"Immune checkpoint inhibitors are antibodies too, but they don't bind the cancer cell's growth signals at all. What do they target?",
 a:"Brakes on T cells. T cells carry checkpoint proteins that turn them down to prevent autoimmunity, and some tumors take advantage of those brakes to escape attack. Blocking the brake lets the patient's own T cells attack the tumor. The side effects can include autoimmune inflammation, which fits: you've loosened the immune system's own safety controls."},

{h:"Predicting new cases"},
{q:"Cetuximab is an antibody against EGFR used in some colorectal cancers. It doesn't help tumors with an activating KRAS mutation. Why?",
 a:"KRAS sits downstream of EGFR. If KRAS is stuck on, blocking the receptor above it doesn't stop the signal. So colorectal tumors are tested for RAS mutations before this drug is used. Always ask whether the broken step is above or below the drug's target."},
{q:"A patient's lung cancer responds well to an EGFR kinase inhibitor, then grows back a year later. A new mutation is found in the EGFR kinase's ATP pocket. Predict what the mutation does.",
 a:"It changes the shape of the pocket so the drug fits poorly while ATP still binds, so the kinase works again. A well known one in EGFR is called T790M. Newer drugs, like osimertinib, were designed to bind the resistant form. Evolution in action: the drug selects for any cell that happens to carry a resistance mutation."},
{q:"EGFR inhibitors commonly cause an acne like rash. Using what EGFR normally does, why?",
 a:"Skin cells use EGFR signaling for normal growth and repair. The drug can't tell a skin cell's normal EGFR from a tumor's, so the skin is affected too. Targeted doesn't mean side effect free. It means the target is chosen to matter more to the tumor than to normal tissue."},
{q:"In melanoma with mutant BRAF, combining a BRAF inhibitor with a MEK inhibitor often works better than a BRAF inhibitor alone. Why might hitting two steps in the same pathway help?",
 a:"Tumors often escape a single block by reactivating the pathway below it. MEK sits just after BRAF, so blocking both makes it harder for the signal to get through. It's like closing two doors in a hallway: the cancer has to find a way around both."},

{h:"MCAT level"},
{mcat:{passage:"Three tumor cell lines are treated with a small molecule that blocks the ATP pocket of Kinase K. Line 1 depends on an overactive Kinase K for growth and stops growing with the drug. Line 2 has normal Kinase K and grows because of an overactive protein downstream of Kinase K; it keeps growing with the drug. Line 3 began like Line 1, but after months of exposure it now grows with the drug, and its Kinase K carries a new mutation in the ATP pocket. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does the drug fail in Line 2?",
  choices:["A. The drug can't enter Line 2 cells","B. The growth signal is driven by a step downstream of the drug's target","C. Line 2 lacks ATP","D. Kinase K is absent in Line 2"],
  a:"B. Blocking Kinase K can't stop a signal that starts below it. D contradicts the passage, which says Line 2 has normal Kinase K. A has no support."},
 {q:"What is the most likely effect of the new mutation in Line 3?",
  choices:["A. It increases drug binding","B. It reduces drug binding while still allowing ATP to bind","C. It destroys the kinase","D. It makes the cells need more growth factor"],
  a:"B. The kinase must still work for the cells to grow, so ATP must still bind, but the drug must fit poorly. C can't be right, because the cells still depend on the kinase."},
 {q:"Which explanation best accounts for why Line 1 responds to the drug?",
  choices:["A. Kinase K is a protein","B. Line 1's growth depends on Kinase K activity, which the drug blocks by occupying the ATP site","C. Kinases use ATP","D. Line 1 divides rapidly"],
  a:"B. The key is dependence plus a block on that dependence. A and C are true, but they don't answer the question; they apply to Line 2 and Line 3 too. D would matter for classic chemotherapy, not for a targeted drug."},
 {q:"Discrete question. A drug binds its target kinase with a dissociation constant of 1 nanomolar and a different kinase with a dissociation constant of 1,000 nanomolar. At 10 nanomolar drug, roughly what fraction of each kinase is bound, and what does that say about selectivity?",
  choices:[],
  a:"Fraction bound is drug concentration divided by the sum of drug concentration and the dissociation constant. For the target, 10 divided by 11, about 91 percent. For the other kinase, 10 divided by 1,010, about 1 percent. A thousandfold difference in binding gives good selectivity at this dose. Raise the dose a lot and the second kinase starts to fill, which is one source of side effects."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how targeted cancer drugs work.",
 a:"Many cancers depend on one overactive protein, often a growth signal that's stuck on. Targeted drugs are designed to block that specific protein: small pills that get inside cells and jam an enzyme, or antibodies that grab a receptor on the outside. Because normal cells depend on that protein less, the drug hurts the cancer more than the patient. Doctors test the tumor first, because the drug only works if the target is there and the problem isn't further down the line. Cancers can evolve resistance, so new drugs and combinations keep being developed."},
{p:"<b>Notice what we did.</b> We asked what makes the cancer different and where the broken step sits in the pathway. Every success, failure and side effect followed from those two questions."}
]};
