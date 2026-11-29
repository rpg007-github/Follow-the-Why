window.LESSONS = window.LESSONS || {};
window.LESSONS.a1q07 = {
title: "Why do some molecules have charged ends?",
blocks: [
{p:"A soap molecule has one end that loves water and one end that hates it. So does every phospholipid in your cell membranes. Amino acids have a positive end and a negative end at the same time. Why would a molecule have charged ends at all, and what good does it do? It turns out there are two different reasons, and once you see both, membranes, proteins and even how drugs get absorbed start to make sense."},

{h:"Fundamentals"},
{q:"What does it mean for a molecule to have a charged end?",
 a:"It means one region of the molecule carries positive or negative charge, while another region is neutral or has the opposite charge. There are two kinds. A partial charge comes from uneven sharing of electrons in a polar bond. A full charge comes from a group that has actually gained or lost H+, so it carries a whole positive or negative charge. Students often lump these together, but they behave differently."},
{q:"Where do partial charges come from?",
 a:"From electronegativity, which you learned in General Chemistry I. When oxygen or nitrogen shares electrons with carbon or hydrogen, it pulls them closer. Oxygen's end becomes partly negative, and the other end partly positive. Water has a partly negative oxygen and two partly positive hydrogens, so it has charged ends without ever gaining or losing an electron overall."},
{q:"Where do full charges come from?",
 a:"From acids and bases. A carboxyl group, COOH, can give away H+. When hydrogen moves, count the electrons: H+ leaves with none, so the electrons stay behind, and the group becomes carboxylate with a full negative charge. An amino group, NH2, can pick up H+ and become NH3+, with a full positive charge. Phosphate groups also lose H+ and carry negative charge."},
{q:"At the pH of your blood, about 7.4, which form are carboxyl and amino groups in?",
 a:"Mostly charged. Carboxyl groups usually give up their H+ at a pH between about 2 and 5, so at 7.4 nearly all of them have lost it and are negative. Amino groups usually hang onto H+ until the pH gets up around 9 to 10.5, so at 7.4 nearly all of them have it and are positive. So an amino acid in your blood carries both charges at once. A molecule like that is called a zwitterion."},

{p:"So now we know where the charges come from. The bigger question is what a molecule does with them. Let's put a charged end and an uncharged end on the same molecule."},

{h:"Connecting the courses"},
{q:"A phospholipid has a charged phosphate head and two fatty acid tails. What happens when you put phospholipids in water?",
 a:"They form a bilayer. The charged heads face the water on both sides, and the tails hide in the middle, away from water. A molecule with a water loving part and a water avoiding part is called amphipathic. Nobody arranges them. Water molecules hydrogen bond to each other and to the heads, and squeeze the nonpolar tails together. Water always wins, and the membrane is what's left over."},
{q:"Soap and the bile salts your liver makes are also amphipathic. How do they help clean a greasy pan or digest fat?",
 a:"They form small clusters called micelles. The nonpolar parts point inward and dissolve into the grease, and the charged or polar parts face out into the water. That breaks big fat droplets into tiny ones that water can carry away. In your intestine, bile salts do this to dietary fat, which gives the digestive enzymes much more surface to work on. Glucose doesn't need bile salts because it already dissolves in water."},
{q:"In General Chemistry II you learned the Henderson Hasselbalch equation. In plain words, what does it say about charge?",
 a:"It compares the pH with a group's pKa, the pH at which half of that group has given up its H+. If the pH is below the pKa, the group mostly keeps its H+. If the pH is above the pKa, the group mostly loses it. Each pH unit away from the pKa changes the ratio tenfold. So you can predict a group's charge just by comparing two numbers."},
{q:"Why can a charged molecule not slip through a cell membrane on its own?",
 a:"The middle of the membrane is the nonpolar tail region. A charged molecule is surrounded by a shell of water, and pulling it into an oily layer with no water would cost a lot of energy. So charged molecules need channels or transporters. Cells use this on purpose: adding a phosphate to glucose right after it enters the cell traps it inside, because the charged sugar phosphate can't leave."},

{q:"Does a molecule with partial charges count as charged overall?",
 a:"No. Water has a partly negative end and partly positive ends, but the charges balance, so its overall charge is zero. It's polar, not charged. An ion has a full charge and doesn't balance out."},

{h:"Predicting new cases"},
{q:"Aspirin is a weak acid with a carboxyl group and a pKa around 3.5. Predict whether more of it is uncharged in the stomach, at a pH around 2, or in the small intestine, at a pH around 7.",
 a:"In the stomach. At pH 2, below the pKa, most aspirin keeps its H+ and is uncharged, so it can cross cell membranes there. At pH 7, well above the pKa, almost all of it is charged. This is a textbook example of how pH shapes drug absorption, though in real life the small intestine still absorbs a lot because it has so much surface area."},
{q:"When a kinase adds a phosphate to a serine on a protein, it adds negative charge. Why can that switch the protein on or off?",
 a:"Structure begets function. A new negative charge can attract positive side chains and repel negative ones nearby, pulling part of the protein into a new shape. That shape change can open an active site, close it, or create a docking spot for another protein. In Alzheimer's disease, the protein tau carries extra phosphates, which weakens its hold on microtubules, and that's thought to be part of how the disease damages neurons."},
{q:"In the lab, you break open cells with a detergent such as SDS. Using what you know about charged ends, why does that work?",
 a:"SDS is amphipathic, with a long nonpolar tail and a charged sulfate head. Its tails push into the membrane's nonpolar core, and its heads stay in water, so the detergent pulls lipids apart into small micelles. The membrane falls apart and the cell's contents spill out. SDS also coats proteins and unfolds them, which is why it's used in gel electrophoresis."},
{q:"Is it true everywhere that membranes form with charged heads out and tails in? Test it on a bacterium and on the archaea that live in hot springs.",
 a:"Bacteria, plants and animals all build bilayers with polar heads facing water and nonpolar tails inside. Archaea build their membranes from different lipids, with tails linked by ether bonds instead of ester bonds, and some even have tails that span the whole membrane. But the rule holds: charged or polar parts face water, nonpolar parts hide. The chemistry changes, and the organizing principle doesn't."},

{q:"At the pH of blood, does a phosphate group in DNA carry charge?",
 a:"Yes, negative. The phosphate in each link of the backbone has given up its H+, so the whole DNA strand carries a long row of negative charges. That's why DNA runs toward the positive electrode in a gel."},

{h:"MCAT level"},
{mcat:{passage:"The amino acid glycine has a carboxyl group with a pKa near 2.3 and an amino group with a pKa near 9.6. Samples of glycine were placed in buffers at pH 1, pH 6 and pH 12 and then subjected to electrophoresis, in which charged molecules move toward the electrode of opposite charge. At pH 1, glycine moved toward the negative electrode. At pH 6, it barely moved. At pH 12, it moved toward the positive electrode. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does glycine move toward the negative electrode at pH 1?",
  choices:["A. Both groups hold their H+, so the amino group is positive and the carboxyl group is neutral, giving a net positive charge","B. Both groups have lost their H+","C. Glycine has a positive side chain","D. Low pH makes all molecules move faster"],
  a:"A. At pH 1, below both pKa values, both groups keep their H+. The amino group is NH3+ and the carboxyl group is uncharged COOH, so the net charge is plus 1, and the molecule moves toward the negative electrode. B describes high pH. C is false, since glycine's side chain is just a hydrogen. D doesn't explain direction."},
 {q:"Why does glycine barely move at pH 6?",
  choices:["A. Glycine has no charged groups at pH 6","B. It carries one positive and one negative charge, which cancel to a net charge near zero","C. pH 6 is below both pKa values","D. Glycine is too large to move"],
  a:"B. At pH 6, the carboxyl group has lost its H+ and is negative, while the amino group still holds its H+ and is positive. It's a zwitterion with net charge near zero. A is the common mistake: it has two charged groups, just balanced. C is false, since 6 is above 2.3."},
 {q:"Which statement best explains why glycine moves toward the positive electrode at pH 12?",
  choices:["A. Glycine is an amino acid","B. At pH 12, above both pKa values, both groups have lost H+, so the amino group is neutral and the carboxylate is negative","C. Glycine contains nitrogen","D. Electrophoresis separates molecules by size"],
  a:"B. Above pH 9.6 the amino group gives up its extra H+ and becomes neutral, leaving only the negative carboxylate, a net charge of minus 1. A and C are the trap: both are true, but they're true at every pH and can't explain why the direction changes. D isn't what drives direction here."},
 {q:"Discrete question. At pH 4.3, what is the ratio of deprotonated to protonated carboxyl groups on glycine?",
  choices:[],
  a:"About 100 to 1. The Henderson Hasselbalch equation says pH equals pKa plus the log of the ratio of deprotonated to protonated forms. Here 4.3 equals 2.3 plus log of the ratio, so the log is 2, and the ratio is 10 to the second power, or 100. Two pH units above the pKa means a hundredfold more of the charged form."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why some molecules have charged ends.",
 a:"Some molecules have partial charges because atoms like oxygen pull shared electrons closer, making one end slightly negative. Others have full charges because a group like a carboxyl or amino group loses or gains H+ depending on the pH. When a molecule has a charged end and an oily end, water pulls the charged ends toward it and squeezes the oily ends together. That's how cell membranes, soap bubbles and bile salt clusters form. Charged ends also decide what can cross a membrane and can switch proteins on and off when a phosphate is added."},
{p:"<b>Notice what we did.</b> We split one vague idea, charged ends, into two causes, uneven sharing and gain or loss of H+, and then asked what water does with each. Splitting a fuzzy idea into its separate causes is often the fastest way to understand it."}
]};
