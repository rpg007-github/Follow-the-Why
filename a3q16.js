window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q16 = {
title: "What is entropy, and why does it matter for proteins?",
blocks: [
{p:"A protein starts as a long floppy chain that could wiggle into billions of shapes. Then, in a fraction of a second, it folds into one precise shape. That sounds like the opposite of entropy, which you learned means things become more disordered. So how can folding happen on its own? The answer is hiding in the water around the protein, and once you see it, you'll understand membranes, drug binding and even some of the diseases of misfolding."},

{h:"Fundamentals"},
{q:"What is entropy, in plain words?",
 a:"Entropy is a measure of how many different ways a system can be arranged while still looking the same overall. More possible arrangements means higher entropy. \"Disorder\" is a common shortcut, but \"number of ways to be\" is closer to the truth. A shuffled deck has more possible arrangements than a sorted one, so shuffled is overwhelmingly more likely."},
{q:"How does entropy fit into whether a reaction can go on its own?",
 a:"Through ΔG equals ΔH minus TΔS, from General Chemistry II. ΔH is the heat change, mostly from bonds and interactions. ΔS is the entropy change. A process is favorable when ΔG is negative. So a process can be favorable because it releases heat, because it increases entropy, or both. Notice T multiplies ΔS: entropy matters more at higher temperature."},
{q:"When a protein chain folds, does its own entropy go up or down?",
 a:"Down. The unfolded chain could take a huge number of shapes. The folded protein takes essentially one. So the chain itself loses entropy when it folds, which works against folding. If that were the whole story, proteins would never fold. The missing piece is the water."},
{q:"What does water do around an oily, nonpolar side chain like leucine or phenylalanine?",
 a:"Water can't hydrogen bond to a nonpolar surface. So water molecules next to it arrange themselves into a more ordered cage, keeping their hydrogen bonds with each other. That ordered cage has low entropy. Water molecules are stuck in fewer arrangements than they would be in open liquid."},

{p:"So here's the question you should be asking: if the protein loses entropy when it folds, who gains it?"},

{h:"Connecting the courses"},
{q:"When the protein folds and buries its nonpolar side chains in the middle, what happens to that ordered water?",
 a:"It's released. The caged water molecules go back into the open liquid, where they can tumble around in far more ways. So the water gains a lot of entropy. That gain is bigger than what the protein chain loses, and the total entropy goes up. That's the hydrophobic effect. Water always wins: oily groups get pushed together not because they love each other, but because water is happier when they're out of the way."},
{q:"From Biology I, why do phospholipids form a bilayer by themselves in water?",
 a:"Same reason. The fatty acid tails are nonpolar. Packing the tails together, away from water, frees up water molecules and raises the total entropy. The polar heads face the water and interact with it happily. Nobody has to assemble a membrane by hand. Entropy of the water builds it."},
{q:"Besides the hydrophobic effect, what other interactions hold a folded protein together?",
 a:"Hydrogen bonds, ionic attractions between charged side chains, and van der Waals contacts between atoms that fit snugly, plus covalent disulfide bonds in some proteins. These noncovalent forces contribute through ΔH. A folded protein is held together by many weak interactions working together, which is why it's only modestly stable. Small changes can tip it over."},
{q:"Why do disulfide bonds make a protein more stable, in entropy terms?",
 a:"A disulfide bond links two cysteines covalently. In the unfolded state, that link stops the chain from wandering into as many shapes. So the unfolded chain starts with less entropy, which means folding costs less entropy. That's why many proteins secreted outside the cell, where conditions are harsher, have disulfides."},

{q:"Why does oil separate from water in salad dressing, in entropy terms?",
 a:"Same hydrophobic effect. Oil droplets spread out in water force water into ordered cages around each droplet. When droplets merge, there's less oily surface touching water, so fewer water molecules are caged. The water gains entropy. Shake it and it mixes for a moment; leave it and water always wins."},

{h:"Predicting new cases"},
{q:"Why does heating a protein, like frying an egg white, unfold it?",
 a:"Look at the T in TΔS. Raising temperature makes the entropy term matter more. The unfolded chain has far more possible shapes, and at high temperature that freedom wins over the weak interactions holding the fold together. The protein unfolds and often sticks to other unfolded proteins. Structure begets function, so the egg white protein stops working and turns white and solid."},
{q:"In sickle cell disease, a single change swaps glutamate for valine on the surface of hemoglobin. Using entropy, predict why the hemoglobin molecules stick together.",
 a:"Glutamate is charged and happy in water. Valine is nonpolar. That valine creates an oily patch on the surface, surrounded by ordered water. When the oxygen is released, hemoglobin's shape changes and the patch fits into a pocket on a neighboring hemoglobin. Burying it releases ordered water and raises entropy, so the molecules pile into long fibers that bend red blood cells into sickle shapes."},
{q:"Alzheimer's disease involves amyloid beta and tau proteins that clump into insoluble deposits. What role might the hydrophobic effect play?",
 a:"When a protein misfolds or is cut into fragments, nonpolar regions that would normally be hidden can end up exposed. Those exposed patches can stick to the same patches on other molecules, partly through the hydrophobic effect, and stack into stable aggregates. How exactly these aggregates damage neurons is still an active area of research, so be careful with simple stories."},
{q:"A drug molecule binds a pocket on an enzyme. Nonpolar parts of the drug fit into a nonpolar pocket. Where does much of the binding energy come from?",
 a:"Often from entropy, through the same hydrophobic effect. Water was ordered around both the drug's nonpolar surface and the empty pocket. Binding releases that water. This is one reason drug designers pay close attention to how well a drug's shape fills a pocket. The common wrong answer is that it's all from hydrogen bonds. Those help, but water released from oily surfaces is a major contributor."},

{q:"Cells contain chaperone proteins that help other proteins fold. Do chaperones tell a protein what shape to take?",
 a:"No. The shape is set by the amino acid sequence; structure begets function, and sequence begets structure. Chaperones mostly shield exposed nonpolar patches on newly made or stressed proteins, so they don't stick to each other before folding properly. Many chaperone levels rise when cells are heated, which is why they are also called heat shock proteins."},

{h:"MCAT level"},
{mcat:{passage:"A small globular protein is studied in water at different temperatures. Unfolding is measured by the loss of its folded shape. At 25 degrees C, nearly all molecules are folded. At 70 degrees C, most are unfolded. When the protein is mutated so that one buried leucine becomes a serine, the protein unfolds at a lower temperature. When urea, which disrupts hydrogen bonding and helps solvate nonpolar groups, is added at 25 degrees C, the protein unfolds. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does replacing a buried leucine with serine make the protein less stable?",
  choices:["A. Serine is polar, so burying it gives less hydrophobic effect and may leave a hydrogen bonding group without a partner","B. Serine forms disulfide bonds","C. Leucine is an essential amino acid","D. Serine is larger than leucine"],
  a:"A. Leucine's nonpolar side chain contributes to the hydrophobic core. Serine has a polar hydroxyl, which is not well suited to the core. C is the trap: leucine is essential in your diet, which is true, but it has nothing to do with stability. B confuses serine with cysteine. D is false: serine is smaller."},
 {q:"Why does raising temperature favor unfolding?",
  choices:["A. Unfolding has a positive ΔS, and the TΔS term grows with temperature","B. Heat breaks the peptide bonds","C. Unfolding has a negative ΔS","D. Heat changes the amino acid sequence"],
  a:"A. The unfolded chain has many more possible shapes, so its entropy is higher. At higher T, that entropy gain outweighs the interactions holding the fold. B and D are wrong: denaturation by heat leaves the peptide bonds and sequence intact."},
 {q:"How does urea cause unfolding at 25 degrees C?",
  choices:["A. It cuts the protein into fragments","B. It makes the unfolded state more comfortable in solution, reducing the hydrophobic effect and competing for hydrogen bonds","C. It raises the temperature","D. It adds disulfide bonds"],
  a:"B. Urea helps surround exposed nonpolar groups and competes with the protein's own hydrogen bonds, so the unfolded state is less costly. A is wrong; urea doesn't cut peptide bonds."},
 {q:"Discrete question. For a process at 300 K, ΔH is plus 20 kJ/mol and ΔS is plus 0.1 kJ/mol per K. Is the process favorable?",
  choices:[],
  a:"Yes. ΔG equals ΔH minus TΔS, which is 20 minus 300 times 0.1, or 20 minus 30, giving minus 10 kJ/mol. The process absorbs heat but is driven by entropy, the same pattern as the hydrophobic effect near room temperature."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what entropy has to do with protein folding.",
 a:"Entropy is about how many ways a system can be arranged, and nature tends toward more ways. A floppy protein chain has many shapes, so folding into one shape seems to go against entropy. But water forms ordered cages around the protein's oily parts. When the protein folds and tucks those oily parts inside, the water is set free, and the water gains more entropy than the protein loses. So proteins fold, and membranes form, largely because water is happier that way."},
{p:"<b>Notice what we did.</b> When the protein's own entropy went the wrong way, we asked who else was in the system. Looking at the whole system, water included, turned a contradiction into an explanation."}
]};
