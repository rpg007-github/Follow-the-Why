window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q17 = {
title: "Why is histidine so useful in enzymes?",
blocks: [
{p:"Look at the active sites of enzymes, the pockets where the chemistry happens, and one amino acid shows up again and again: histidine. It's in the enzymes that digest your food, in the enzyme that handles carbon dioxide in your blood, and right next to the iron in hemoglobin. Out of twenty amino acids, why would evolution keep picking this one? The answer is a single number, and you already know how to read it."},

{h:"Fundamentals"},
{q:"What does histidine's side chain look like?",
 a:"It's a ring of five atoms called imidazole: three carbons and two nitrogens. The ring is flat and aromatic, like benzene from Organic Chemistry, meaning its electrons are shared around the ring. One nitrogen usually carries a hydrogen. The other has a lone pair of electrons that can grab a proton."},
{q:"Histidine's side chain has a pKa of about 6. Remind yourself: what does that mean?",
 a:"At pH 6, half of the histidine side chains carry an extra proton and a positive charge, and half don't. Below pH 6, most are protonated and positive. Above pH 6, most are neutral. The pKa is the pH at which the molecule is exactly undecided."},
{q:"Your cells sit near pH 7.2 to 7.4. Why does a pKa of about 6 make histidine special there?",
 a:"Because it's close. One unit away, about 1 in 10 histidines is protonated, so a real fraction of them can go either way. Compare lysine, with a side chain pKa near 10.5, which is almost always positive in a cell, and glutamate, near 4, which is almost always negative. Those are stuck in one state. Histidine is the one side chain that can easily pick up or drop a proton at the pH of life. The tempting wrong answer is that histidine is useful because it's charged. It's useful because it can switch."},
{q:"Why would an enzyme want a group that can switch?",
 a:"Many reactions need a proton removed from one place and added to another. A group that can grab a proton is called a base, and a group that can hand one over is called an acid. Histidine can do both. It can pull a proton off the substrate in one step and hand a proton back in the next step. An enzyme can't use stomach acid or strong base in your cytoplasm, so it builds its own acid and base into the active site."},
{p:"So here's the pattern worth seeing. Structure begets function: a ring with two nitrogens gives a pKa near 6, and a pKa near 6 gives a group that can shuttle protons at the pH inside your cells."},

{q:"Cysteine and tyrosine side chains can also lose a proton. Why aren't they as handy as histidine for shuttling protons?",
 a:"Their pKa values are higher, roughly 8 for cysteine and 10 for tyrosine as free amino acids. At pH 7.4 they mostly keep their protons, so they don't switch back and forth as easily. They can still do chemistry in some enzymes, especially when their surroundings shift their pKa, but histidine starts out closest to the pH of the cell."},

{h:"Connecting the courses"},
{q:"From Organic Chemistry: why is histidine's pKa so much lower than lysine's, even though both use nitrogen?",
 a:"Look at the nitrogen that grabs the proton. In lysine it's sp<sup>3</sup>, and its lone pair sticks out, easy to share. In histidine it's sp<sup>2</sup>, part of the flat ring, and an sp<sup>2</sup> lone pair is held closer to the nucleus, so it's a weaker base and lets go of a proton at a lower pH. Resonance helps a little in the other direction: once protonated, the positive charge is spread across both ring nitrogens, which is why histidine is a bit more basic than a simple ring like pyridine. Put together, the ring lands histidine's pKa near 6. Structure tunes the pKa."},
{q:"In serine proteases like chymotrypsin, which digest proteins in the small intestine, histidine sits between a serine and an aspartate. This group is called the catalytic triad. What does histidine do there?",
 a:"Serine's OH group needs to attack the peptide bond, but an OH is a weak attacker. Histidine acts as a base and pulls the proton off serine's OH. When hydrogen moves, count the electrons. Histidine takes only the bare H+. The two electrons from the O and H bond stay on serine's oxygen, which makes it negatively charged and a much stronger attacker, a nucleophile. The aspartate holds histidine in the right position and helps stabilize its positive charge. Later in the cycle, histidine hands that proton back to help release the product."},
{q:"Carbonic anhydrase converts carbon dioxide and water into bicarbonate and H+. It holds a zinc ion with three histidines. Why use histidine to hold a metal?",
 a:"The lone pair on a histidine nitrogen can be shared with a metal ion, like a hand holding a ball. Three histidines grip the zinc from three sides, leaving a fourth spot open for a water molecule. The zinc pulls on the water's electrons, which makes the water give up a proton much more easily. That turns water into a hydroxide, which attacks carbon dioxide. So here histidine isn't moving protons itself. It's positioning a metal that helps a water molecule do it."},
{q:"In hemoglobin, one histidine binds directly to the iron in each heme. Why does that matter?",
 a:"That histidine, called the proximal histidine, anchors the heme to the protein using its nitrogen lone pair. When oxygen binds the iron on the other side, the iron moves slightly, the histidine moves with it, and that shift travels through the protein. That's part of how one subunit tells the others that oxygen has arrived, which is the basis of cooperative binding. A second histidine, on the oxygen side, helps hold the bound oxygen in place."},

{q:"Hemoglobin releases more oxygen when the blood is more acidic, which is called the Bohr effect. Where does histidine come in?",
 a:"When pH falls, some groups on hemoglobin pick up protons, and several of the important ones are histidines. Picking up those protons favors the shape of hemoglobin that holds oxygen less tightly. So in active tissue, where acid is being made, hemoglobin lets go of more oxygen right where it's needed. Again, it works because histidine's pKa is close enough to blood pH to respond."},

{h:"Predicting new cases"},
{q:"A researcher replaces the histidine in chymotrypsin's catalytic triad with alanine, which has a small, nonreactive side chain. Predict the effect on activity.",
 a:"Activity drops enormously. Without histidine, nothing pulls the proton off serine, so serine stays a weak attacker. The enzyme might still bind its substrate, because binding uses other parts of the active site, but the chemistry barely happens. This is a common lab experiment, called site directed mutagenesis, for testing which residues matter."},
{q:"An enzyme that uses a histidine as a base is tested at different pH values. Predict how activity changes as pH drops from 7 to 5.",
 a:"Activity falls. As pH drops below histidine's pKa, more and more histidines carry an extra proton. A histidine that already has its proton can't grab another one, so it can't act as a base. If the enzyme also needs a second group in the opposite state, you often get a bell shaped curve, with activity highest in the middle. Plotting activity against pH is one way biochemists guess which groups are involved."},
{q:"In the lab, scientists often add a short string of histidines, a His tag, to a protein so they can purify it on a column containing nickel. How do they get the protein back off the column?",
 a:"They wash the column with a high concentration of imidazole, the same ring that's on histidine's side chain. Imidazole competes for the nickel, displaces the histidines, and the protein comes off. Lowering the pH also works, because protonated histidines can't share their lone pair with the metal. Both tricks come straight from histidine's structure."},
{q:"Is histidine always the best choice? Why don't all enzymes use it?",
 a:"No single residue fits every job. Some reactions need a group that's always negative, like aspartate, or always positive, like lysine, to hold a charged substrate. Some use cysteine's sulfur as an attacker instead of serine's oxygen. And a protein's surroundings can shift any side chain's pKa, so other residues can sometimes act as acids or bases too. Histidine is common because its pKa is already in the right place without any special help."},

{h:"MCAT level"},
{mcat:{passage:"An enzyme's activity is measured from pH 4 to pH 10. Activity is low at pH 4, rises to a maximum near pH 7, and falls again above pH 9. Site directed mutagenesis replaces histidine 45 with alanine, and the mutant enzyme shows almost no activity at any pH. A second mutant replaces lysine 90 with arginine, which has a similar positive charge, and its activity curve looks like the normal enzyme's. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains why activity is low at pH 4?",
  choices:["A. Histidine 45 is mostly protonated and can't act as a base","B. Lysine 90 loses its positive charge","C. The enzyme is broken into fragments","D. The substrate becomes a stronger acid"],
  a:"A. At pH 4, two units below histidine's pKa of about 6, most histidines carry an extra proton and can't accept another. B is backwards: lysine keeps its positive charge at low pH and loses it only at high pH. C isn't supported by the passage."},
 {q:"What does the lysine 90 to arginine result most likely show?",
  choices:["A. Position 90 needs a positive charge, but not specifically lysine","B. Lysine 90 is the catalytic base","C. Arginine is more reactive than histidine","D. Lysine 90 is not in the protein"],
  a:"A. Arginine keeps the positive charge, and the enzyme works normally, so what matters is the charge. B is unlikely: if lysine 90 were the base, changing it would likely alter the curve. C compares two residues the experiment never compares directly, so nothing in the data supports it."},
 {q:"Which statement is true but doesn't explain why the histidine 45 mutant is inactive?",
  choices:["A. Alanine can't accept or donate a proton","B. Histidine contains an aromatic ring","C. Histidine's pKa is near the pH of the experiment","D. The mutant has lost the group that moves protons in the reaction"],
  a:"B. It's true that histidine is aromatic, but aromaticity alone isn't what the enzyme needs. Phenylalanine is aromatic too, and it can't move protons. A, C and D all explain the loss of activity, since they describe losing the proton shuttle."},
 {q:"Discrete question. At pH 7.0, roughly what fraction of free histidine side chains, with a pKa of 6.0, carry an extra proton?",
  choices:[],
  a:"About 9 percent. pH is one unit above the pKa, so the neutral form outnumbers the protonated form by 10 to 1. That's 1 protonated out of 11 total, about 9 percent. The common mistake is to answer 10 percent by treating 10 to 1 as 1 out of 10. It's close, but 10 to 1 means 11 parts in total."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why histidine is so useful in enzymes.",
 a:"Many reactions in your body need a proton pulled off one molecule and put on another. Histidine's side chain is a small ring that can either hold an extra proton or let it go, and its tipping point is close to the pH inside your cells. That means it can switch easily, grabbing a proton in one step and handing it back in the next. Most other amino acids are stuck either charged or uncharged at body pH. Histidine also has a nitrogen that can hold metals like zinc and iron, which is why it shows up in enzymes and in hemoglobin."},
{p:"<b>Notice what we did.</b> We compared a pKa to the pH where the protein actually works. The number on the page only becomes meaningful once you ask what it means in the place where the molecule lives."}
]};
