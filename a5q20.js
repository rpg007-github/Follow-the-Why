window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q20 = {
title: "How do kinases turn proteins on and off?",
blocks: [
{p:"Adrenaline hits your liver and within seconds glucose pours into your blood. No new enzymes were made in that time. There wasn't enough time to make any. Instead, enzymes that were already there switched on, and others switched off. The switch is a single small chemical group stuck onto the protein: a phosphate. How can one phosphate, out of a protein with hundreds of amino acids, flip it from off to on? Let's take it apart."},

{h:"Fundamentals"},
{q:"In plain words, what does a kinase do?",
 a:"A kinase moves a phosphate group from ATP onto another molecule. A protein kinase puts it on a protein, on the hydroxyl group of a serine, threonine or tyrosine side chain. ATP becomes ADP. The opposite enzyme, a phosphatase, removes the phosphate by hydrolysis, using water. Kinase puts it on, phosphatase takes it off. That pair is the switch."},
{q:"Why those three amino acids?",
 a:"Serine, threonine and tyrosine all have a hydroxyl group, an OH, on their side chain. From Organic Chemistry, that oxygen can act as a nucleophile and attack the outermost phosphorus of ATP, forming a phosphate ester. Other amino acids lack that handy OH. Most human kinases target serine and threonine. Tyrosine kinases are a smaller group, but they're especially important in growth signaling."},
{q:"What's so special about a phosphate group that it can change a protein's behavior?",
 a:"At physiological pH, an attached phosphate carries about two negative charges, and it's fairly bulky. Dropping two negative charges onto a protein surface can break or make ionic attractions and hydrogen bonds, which shifts the local shape. Structure begets function, so a new shape can open an active site, close one, or change what the protein binds. It's one of the biggest changes you can make to a side chain with one small group."},
{q:"Is adding a phosphate downhill? What pays for it?",
 a:"Attaching phosphate to a serine on its own would be uphill. ATP pays for it. Breaking ATP's terminal phosphoanhydride bond releases plenty of free energy, so the overall transfer is strongly downhill. Removing the phosphate by hydrolysis is also downhill. So a full on and off cycle costs one ATP. That's the price of a reliable switch: both directions go forward, and neither undoes itself on its own."},

{q:"Why is phosphorylation a better switch for fast responses than making or destroying the protein?",
 a:"Speed and reversibility. Adding or removing a phosphate takes seconds, and the protein is reused. Making a new protein takes transcription and translation, which takes much longer, and destroying one means the cell has to build it again later. Phosphorylation flips what's already there."},

{h:"Connecting the courses"},
{q:"Is protein phosphorylation a redox reaction? Follow the electrons.",
 a:"No. Nothing gains or loses electrons here. The phosphorus stays in the same oxidation state before and after. It's a group transfer: a phosphoryl group moves from one oxygen, on ATP, to another, on the protein. Students sometimes connect phosphate with energy and assume electrons must be moving. They aren't. Mg<sup>2+</sup> helps by shielding the negative charges on ATP, so the serine oxygen can get close enough to attack."},
{q:"After adrenaline or glucagon binds the liver cell, cAMP rises and activates protein kinase A. What does protein kinase A do to glycogen breakdown and glycogen building?",
 a:"It switches breakdown on and building off at the same time. Through a cascade, phosphorylation activates glycogen phosphorylase, which cuts glucose units off glycogen. Phosphorylation also inactivates glycogen synthase, which would otherwise build glycogen. One signal, opposite effects on two enzymes. That prevents a wasteful cycle of building and breaking down glycogen at once. The tempting mistake is to think phosphorylation always means on. It doesn't. It depends on the protein."},
{q:"Many signals pass through a chain of kinases, each one phosphorylating the next. Why use a cascade instead of one kinase?",
 a:"Amplification and control. One active kinase can phosphorylate many copies of the next kinase, each of which phosphorylates many copies of the next. A few signal molecules outside the cell become a huge response inside. A cascade also gives several points where other signals can join in or where phosphatases can shut it down. The MAP kinase pathway, with Ras, Raf, MEK and ERK, is a classic example."},
{q:"Phosphorylation can also create a binding site. How does that work for receptor tyrosine kinases?",
 a:"When a growth factor binds, two receptor chains come together and phosphorylate each other's tyrosines. Some signaling proteins carry a domain, called an SH2 domain, that binds phosphotyrosine with its surrounding sequence. So the new phosphates act like docking spots, and the signaling proteins gather on the receptor. Here phosphate isn't changing an enzyme's activity directly. It's changing who sticks to whom, through noncovalent interactions."},
{p:"So, phosphate can work in two ways: it can change a protein's shape, or it can build a landing pad for another protein. Either way, the cell reads phosphorylation as information."},

{h:"Predicting new cases"},
{q:"A researcher changes a key serine in an enzyme to alanine. Another changes it to aspartate. Predict what each mutation does if phosphorylation normally activates the enzyme.",
 a:"Alanine has no hydroxyl, so it can't be phosphorylated, and the enzyme stays off. Aspartate has a negatively charged side chain that can sometimes mimic a phosphoserine, so the enzyme may stay partly on even without a kinase. These are standard tools for testing whether a phosphorylation site matters. Be careful: aspartate is a smaller charge than phosphate and isn't always a perfect mimic."},
{q:"In chronic myeloid leukemia, a chromosome swap creates the BCR ABL fusion, a tyrosine kinase that's always on. Imatinib blocks it by binding in the ATP pocket. Why does an always on kinase drive cancer, and why does blocking the ATP site work?",
 a:"A growth signal that never turns off tells cells to keep dividing. Imatinib occupies the ATP binding pocket, so ATP can't get in and the kinase can't transfer phosphate. Is it true everywhere? Many kinase inhibitors used in cancer work at the ATP site, but because ATP pockets look alike across kinases, selectivity is a real design challenge. Imatinib was a landmark because it targets a kinase specific to the cancer cells."},
{q:"In Alzheimer's disease, the protein tau, which normally helps stabilize microtubules in neurons, is found heavily phosphorylated inside tangles. Predict how too much phosphate could affect tau's job.",
 a:"Tau binds microtubules partly through positive charges on its binding region, and microtubule surfaces are negatively charged. Adding many negative phosphates weakens that attraction, so tau comes off. Detached tau can then clump with other tau molecules. Microtubules, the tracks for transport along axons, become less stable. Whether hyperphosphorylation is a cause or a consequence of the disease process is still an active research question, and other changes to tau also matter."},
{q:"A cell is treated with a drug that blocks a major serine and threonine phosphatase. Predict what happens to proteins controlled by kinases.",
 a:"Phosphates go on but don't come off, so those proteins get stuck in their phosphorylated state. Proteins activated by phosphorylation stay on, and those inhibited by it stay off. The switch loses its off position. This shows that a phosphorylation state reflects a balance between kinases and phosphatases, not just whether a kinase is active."},

{q:"Insulin acts on the liver after a meal, opposite to glucagon. Predict whether insulin signaling would favor phosphatase activity on glycogen synthase.",
 a:"Yes. Insulin promotes glycogen building, and glycogen synthase is active when its phosphates are removed. So insulin signaling shifts the balance toward dephosphorylation of glycogen synthase and glycogen phosphorylase, which turns building on and breakdown off. Same enzymes, opposite hormone, opposite phosphorylation state."},

{h:"MCAT level"},
{mcat:{passage:"An enzyme is purified from liver cells before and after treatment with glucagon. The enzyme from treated cells is more active. Treating that enzyme with a phosphatase returns its activity to the untreated level. A mutant enzyme in which serine 14 is replaced with alanine shows low activity and does not respond to glucagon. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What conclusion is best supported?",
  choices:["A. Glucagon binds directly to the enzyme","B. Phosphorylation of serine 14 activates the enzyme","C. Phosphorylation inactivates the enzyme","D. Serine 14 is in the active site"],
  a:"B. The phosphatase reverses activation, so phosphate is responsible, and removing the OH at serine 14 blocks the effect. A is wrong because glucagon acts on a surface receptor, and the passage gives no evidence of direct binding. D is tempting, but the data show only that serine 14 matters for regulation, not where it sits."},
 {q:"Why does replacing serine with alanine prevent the glucagon effect?",
  choices:["A. Alanine is hydrophobic","B. Alanine lacks the hydroxyl group needed to form a phosphate ester","C. Alanine is smaller than serine","D. Alanine denatures the enzyme"],
  a:"B. No hydroxyl, no attachment site. A and C are the trap: both are true facts about alanine, but neither explains why phosphorylation can't happen. D is contradicted by the data, since the mutant still has low activity, not none."},
 {q:"Which molecule supplies the phosphate added to serine 14?",
  choices:["A. Inorganic phosphate from the cytoplasm","B. The terminal phosphate of ATP","C. cAMP","D. Glucagon"],
  a:"B. Kinases transfer the outermost phosphate of ATP. A is the phosphatase's product, not the kinase's source. C is a second messenger that activates protein kinase A but doesn't donate the phosphate."},
 {q:"Discrete question. Over one minute, a single kinase molecule phosphorylates and a phosphatase removes the phosphate from the same target protein 100 times. How many ATP does that cost, and is anything wasted?",
  choices:[],
  a:"100 ATP, one per cycle. The phosphatase releases phosphate as inorganic phosphate, so the energy from each ATP isn't recovered. That looks wasteful, but it's the cost of a switch that can respond quickly in either direction. Cells limit the cost by regulating kinases and phosphatases so they aren't both fully active on the same target at the same time."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how kinases turn proteins on and off.",
 a:"A kinase is an enzyme that takes a phosphate from ATP and sticks it onto a protein. That phosphate carries negative charge, so it changes the protein's shape or what it can bind. Depending on the protein, that can switch it on or switch it off. Another enzyme, a phosphatase, removes the phosphate and flips it back. Cells use this to respond to hormones in seconds, and when a kinase gets stuck on, it can help drive cancer."},
{p:"<b>Notice what we did.</b> We asked what a phosphate is made of, two negative charges and some bulk, and then asked what those would do to a protein's shape. Take the change apart, and its effect becomes predictable."}
]};
