window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q16 = {
title: "What is pKa?",
blocks: [
{p:"Here's something that should bother you. Aspirin is an acid. So is the acetic acid in vinegar. So is the carboxyl group on every amino acid in your body. Yet some acids give up their protons easily and some barely let go. pH told us how much H+ is in the solution. But how do we describe how badly a particular molecule wants to hold on to its proton? That's pKa, and once you understand it, you can predict the charge on almost any molecule in the body."},

{h:"Fundamentals"},
{q:"First, a reminder. What does it mean for something to be an acid?",
 a:"In General Chemistry, an acid is a molecule that gives away a proton, an H+. When hydrogen moves, count the electrons. The acid hands off the bare proton and keeps the electron pair that used to hold it. What's left behind is called the conjugate base. Acetic acid gives away H+ and becomes acetate. The electrons stay with acetate, which is why acetate carries a negative charge."},
{q:"Some acids let go of the proton easily and some don't. What's the question you should be asking?",
 a:"At what pH does this molecule let go? That's what pKa answers. The pKa is the pH at which exactly half of the molecules have their proton and half have given it away. Below the pKa, there's more H+ around, so most molecules keep their proton. Above the pKa, there's less H+, so most have let it go."},
{q:"Does a strong acid have a high pKa or a low pKa?",
 a:"Low. A strong acid gives up its proton even when lots of H+ is already around, which means even at a low pH. So the pH at which it's half given away is low. A carboxylic acid has a pKa around 4 or 5, so it gives up its proton easily. An amino group's protonated form has a pKa around 9 or 10, so it hangs on until the solution is quite basic. The trap is thinking a big number means a strong acid. It's the opposite."},
{q:"So at pH 7.4, in your blood, is a carboxyl group on an amino acid charged or not?",
 a:"Charged. Its pKa is well below 7.4, so the pH is above the pKa, and most carboxyl groups have given away their proton. They carry a negative charge. The amino group's pKa is well above 7.4, so the pH is below its pKa, and most amino groups keep an extra proton and carry a positive charge. That's why free amino acids in your body carry both a plus and a minus charge. That form is called a zwitterion."},
{p:"Here's the rule worth owning rather than memorizing: compare the pH to the pKa. If the pH is lower, the proton stays on. If the pH is higher, the proton comes off. Everything else in this lesson comes from that one comparison."},

{q:"Is pKa the same thing as pH?",
 a:"No. pH describes the solution: how much H+ is around. pKa describes a molecule: how tightly it holds its proton. A solution has one pH, but every acidic group in it has its own pKa. They look alike because both are logs, which is exactly why they get confused."},

{h:"Connecting the courses"},
{q:"In Organic Chemistry you learned that a more stable conjugate base means a stronger acid. Why would that be true?",
 a:"Giving away a proton leaves an electron pair behind on the base. If the base can hold that extra negative charge comfortably, letting go of the proton is easier. Charge is held comfortably when it sits on a very electronegative atom, or when it can be spread over several atoms by resonance. A carboxylate spreads its negative charge over two oxygen atoms by resonance, so carboxylic acids are fairly strong for organic acids. An alcohol can't spread the charge, so its pKa is much higher. Structure begets function, even for a single proton."},
{q:"How exactly do pH, pKa and the ratio of the two forms fit together?",
 a:"The Henderson Hasselbalch equation: pH equals pKa plus the log of the base form divided by the acid form. When pH equals pKa, the log term is zero, so the two forms are equal, which matches our definition. Every one pH unit above the pKa gives ten times more base form than acid form. Every one unit below gives ten times more acid form. So one unit makes a 10 to 1 ratio, about 91 percent in one form."},
{q:"Why does a drug's pKa matter for whether it gets into a cell?",
 a:"In Biology I you learned that a cell membrane has a fatty, nonpolar core. Charged molecules have trouble crossing it, because they'd have to leave the water molecules surrounding them. Uncharged molecules cross much more easily. So a drug that's a weak acid or a weak base crosses membranes mostly in its uncharged form, and how much is uncharged depends on the pH compared with its pKa."},
{q:"Is a drug's charge the same everywhere in the body?",
 a:"No, because pH varies from place to place. A weak acid is mostly uncharged in the very acidic stomach and mostly charged in the blood. Aspirin is a weak acid, so more of it is in the uncharged form in the stomach than in the blood. The same molecule can behave like two different molecules in two different places."},

{q:"Phenol has a pKa near 10, while ethanol is near 16. Both have an OH group. Why the big difference?",
 a:"When phenol gives up its proton, the negative charge left on the oxygen can spread into the benzene ring by resonance. When ethanol gives up its proton, the charge has nowhere to go and stays on one oxygen. A more stable conjugate base means a stronger acid, so phenol has the lower pKa."},

{h:"Predicting new cases"},
{q:"Local anesthetics like lidocaine are weak bases. They must cross a nerve cell membrane to work. Infected tissue is more acidic than normal tissue. Predict why dental numbing can work poorly near an infected tooth.",
 a:"A weak base picks up a proton when the pH is low. In acidic infected tissue, more lidocaine molecules carry an extra proton and a positive charge. Charged molecules cross the membrane poorly, so less drug reaches its target inside the nerve. This is a well known explanation for why local anesthetics are less effective in inflamed tissue, though other factors also contribute."},
{q:"An acid has a pKa of 4. What fraction is in the charged form at pH 6?",
 a:"pH is 2 units above pKa, so the base form outnumbers the acid form by 10 to the 2nd, or 100 to 1. About 99 percent is charged. The common mistake is to think pKa 4 and pH 6 are \"close,\" so the mix is near half. Two log units is a big difference."},
{q:"Glutamate's side chain has a pKa near 4. Lysine's side chain has a pKa near 10.5. Which one is likely to change its charge if a cell's pH changes from 7.4 to 7.0?",
 a:"Neither, very much. Both pKa values are more than 3 units from either pH, so glutamate stays almost fully negative and lysine stays almost fully positive. A side chain changes its charge with small pH shifts only if its pKa is close to the pH. That's exactly why histidine, with a pKa near 6, is so useful in enzymes, which is the subject of another lesson."},
{q:"Is a pKa fixed, or can it change?",
 a:"It can change with surroundings. Inside a folded protein, a side chain might be buried in a nonpolar pocket, or sit next to another charged group. Those surroundings make it easier or harder to hold a charge, which shifts the pKa up or down. Textbook pKa values are for the free molecule in water. In a protein, they're a starting point, not a guarantee."},

{h:"MCAT level"},
{mcat:{passage:"A weak acid drug, Drug A, has a pKa of 3.5. A weak base drug, Drug B, has a protonated form with a pKa of 9.5. Each is given by mouth. Researchers estimate how much of each drug is in its uncharged form in the stomach, at pH 2, and in the small intestine, at pH 7. Only the uncharged form readily crosses cell membranes. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"In which location is Drug A mostly uncharged?",
  choices:["A. The stomach, because pH 2 is below its pKa, so it keeps its proton","B. The small intestine, because pH 7 is closer to neutral","C. Both locations equally","D. Neither location, because acids are always charged"],
  a:"A. Below the pKa, an acid keeps its proton, and a weak acid with its proton on is neutral. B sounds reasonable because neutral pH seems to mean neutral molecule, but at pH 7 Drug A is well above its pKa and mostly charged. D is false: weak acids are uncharged when protonated."},
 {q:"At pH 7, what is the approximate ratio of charged to uncharged Drug B?",
  choices:["A. 1 to 1","B. 2.5 to 1","C. About 300 to 1","D. 1 to 300"],
  a:"C. pH 7 is 2.5 units below the pKa of 9.5, so the protonated, charged form outnumbers the uncharged form by 10 to the 2.5, about 300 to 1. B comes from subtracting and forgetting the log. D has the ratio flipped, the mistake of treating a base like an acid."},
 {q:"A student says Drug A will be absorbed mostly in the stomach because the stomach is acidic. Which statement is true but doesn't by itself support the student's prediction?",
  choices:["A. At pH 2, most of Drug A is uncharged","B. The stomach contains acid made by parietal cells","C. Uncharged molecules cross membranes more easily","D. Charged molecules cross membranes more easily than uncharged ones"],
  a:"B. It's true that parietal cells make stomach acid, but that fact alone says nothing about Drug A's charge. A and C together support the prediction. D is false, the reverse of how membranes work. One honest caution about the student's prediction: in practice, many weak acids are still absorbed largely in the intestine because its surface area is so much larger. Charge isn't the only factor."},
 {q:"Discrete question. An acid has a pKa of 6.0. At what pH will 90 percent of it be in the base form?",
  choices:[],
  a:"About pH 7.0. Ninety percent base and 10 percent acid is a 9 to 1 ratio, and the log of 9 is about 0.95. So pH equals 6.0 plus 0.95, about 7. The quick rule: one pH unit above the pKa gives about 90 percent base form."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what pKa means.",
 a:"Every acid has a pH at which half of its molecules have let go of their proton, and that pH is its pKa. If the solution is more acidic than the pKa, the molecule keeps its proton, and if it's less acidic, the molecule lets it go. A low pKa means the molecule gives up its proton easily, so it's a stronger acid. Whether a molecule has its proton or not decides its charge. And charge decides whether a drug can cross a cell membrane or how a protein folds."},
{p:"<b>Notice what we did.</b> We replaced a definition with a comparison: is the pH above or below the pKa? When you can turn a formula into one simple comparison, you can predict new cases without solving anything."}
]};
