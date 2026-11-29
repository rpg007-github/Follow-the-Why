window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q05 = {
title: "Why does a protein fold the way it does?",
blocks: [
{p:"A newly made protein comes off the ribosome as a floppy string. Within seconds or less, most proteins fold into one exact shape, the same shape every time, in every cell. If the chain had to try every possible shape to find the right one, it would take longer than the age of the universe. So how does it know where to go? And who tells it?"},

{h:"Fundamentals"},
{q:"What's the question you should be asking?",
 a:"Not \"what shape does a protein have?\" but \"where is the information for that shape stored?\" The answer is in the sequence itself. The order of amino acids determines which shape has the lowest free energy in water. So, under the right conditions, the chain folds itself. Nothing outside has to carry a blueprint."},
{q:"How do we know the sequence contains the information?",
 a:"From Anfinsen's experiment with ribonuclease. He unfolded the enzyme with urea and broke its disulfides with a reducing agent, so it lost all activity. When he slowly removed both chemicals, the enzyme refolded and became active again. No cell, no helpers, just the chain in a test tube. The shape came back because the sequence encodes it."},
{q:"If the sequence holds the information, what force drives the chain toward its shape?",
 a:"Mostly the hydrophobic effect. The greasy side chains collapse toward the middle to get away from water, because that frees the water molecules that were ordered around them. Water always wins. Once the chain collapses, hydrogen bonds, salt bridges and tight packing fine tune the shape."},
{q:"Why doesn't the chain have to try every shape?",
 a:"Because folding is downhill, and it's downhill in many directions. Picture a funnel. The wide top holds countless loose shapes. Each small step that buries a greasy group or forms a good contact lowers the free energy a little, so the chain slides down toward the narrow bottom, the folded state. It doesn't search randomly. It rolls downhill. The puzzle of how a random search would take forever is called Levinthal's paradox, and the funnel is the answer. Where the funnel picture stops working: real funnels are smooth, and real folding landscapes have bumps and side pockets where a chain can get stuck."},

{p:"So the chain folds because the folded shape is the lowest free energy state, and the path there is downhill. Now let's use your earlier courses to see why."},

{h:"Connecting the courses"},
{q:"Using Gibbs free energy from General Chemistry, what makes the folded state the favored one?",
 a:"ΔG equals ΔH minus TΔS. Folding loses the chain's own freedom, which is a big entropy loss. But it gains entropy for water, as greasy groups are buried, and it gains favorable contacts inside the protein. The total ΔG for folding comes out negative but small. The folded state wins, but only by a modest margin, which is why proteins can unfold under stress."},
{q:"If folding is spontaneous, why do cells need chaperones?",
 a:"Chaperones don't tell the protein what shape to take. They help it avoid getting stuck or tangled along the way. A cell is very crowded, and a half folded chain with greasy patches exposed can stick to other chains and form clumps. Chaperones like Hsp70 bind those exposed patches, and barrel shaped ones like GroEL in bacteria give a chain a protected space to fold. Many chaperones use ATP to bind and release their clients. A common wrong answer is that chaperones carry the shape information. They don't. The sequence does."},
{q:"Where do proteins fold in a cell, and why does that matter?",
 a:"Cytosolic proteins fold in the cytosol, often starting while the chain is still coming off the ribosome. Proteins destined for secretion or for membranes fold in the endoplasmic reticulum, which you met in Biology I. The ER is more oxidizing, so disulfides can form there, and it has its own chaperones and quality control. Folding in the right place gives a protein the right chemistry for its future job."},
{q:"If the sequence determines the shape, can you predict the shape from the sequence?",
 a:"For a long time that was one of the great unsolved problems in biology. In recent years, computer programs trained on many known structures, most famously AlphaFold, have become very good at predicting the shapes of many proteins from their sequences alone. Work on protein structure prediction and design was recognized with the 2024 Nobel Prize in Chemistry. Predictions are still checked against experiments, and some proteins, especially floppy ones, remain hard to predict."},

{q:"Which parts of a protein tend to form first, and why does that help folding?",
 a:"Often, local pieces like helices and hairpin turns form quickly, because they only need hydrogen bonds between nearby residues. Those small pieces cut down the number of ways the chain can arrange itself, so assembling the full fold is faster. Many proteins also fold in units called domains, each folding somewhat on its own. Exactly what order folding follows varies from protein to protein."},

{h:"Predicting new cases"},
{q:"A mutation replaces a leucine deep in a protein's core with a lysine. Predict what happens to folding.",
 a:"Lysine's side chain is long and positively charged. Burying a charge in a greasy core costs a lot of energy, because the charge loses water and has no partner. The folded state becomes less favorable, maybe less favorable than the unfolded state. The protein may fail to fold, or fold and fall apart easily. The cell's quality control may then destroy it."},
{q:"In cystic fibrosis, the most common mutation deletes one phenylalanine from the CFTR protein, a chloride channel. The channel can still work in principle, yet patients have very little of it at the cell surface. Why?",
 a:"Missing that one amino acid makes CFTR fold poorly. The ER's quality control recognizes it as misfolded and sends it for destruction before it reaches the membrane. So the problem is mostly folding and trafficking, not a broken channel. Newer drugs called correctors help the mutant protein fold well enough to reach the surface, and potentiators help the channel open once it's there."},
{q:"Is \"sequence determines shape\" true everywhere?",
 a:"Mostly, but with exceptions. Some proteins, or parts of proteins, are intrinsically disordered. They don't have one fixed shape on their own and only take a shape when they bind a partner. Tau, a protein involved in Alzheimer's disease, is largely disordered in solution. So the rule is better stated: the sequence determines the shape, or lack of one, in a given environment."},
{q:"A protein that folds perfectly in a cell is made in bacteria for a drug company, but it forms useless clumps. Predict two likely reasons.",
 a:"First, the protein may need disulfides, and the bacterial cytosol is reducing, so they don't form. Second, the bacterium may be making it so fast that chains clump before chaperones can help. Researchers often slow production, lower the temperature or send the protein to a more oxidizing compartment. Same sequence, different environment, different result."},

{q:"A protein is placed in a nonpolar solvent instead of water. Predict what happens to its fold.",
 a:"The fold usually falls apart or rearranges. In a nonpolar solvent there's no water to push greasy side chains inside, so the hydrophobic effect disappears, and polar groups now prefer to hide. The sequence is the same, but the environment changed what the lowest energy shape is. That's a strong test of the idea that water drives folding."},

{h:"MCAT level"},
{mcat:{passage:"A small protein is unfolded with urea. When urea is removed rapidly, much of the protein forms clumps and little activity returns. When urea is removed slowly, most of the activity returns. When the chaperone GroEL and ATP are added during rapid removal, activity returns to near the slow removal level. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does rapid removal of urea give less activity?",
  choices:["A. The sequence is changed by urea","B. Many partly folded chains with exposed greasy patches meet and stick together before they can fold","C. Rapid removal breaks peptide bonds","D. The protein needs urea to be active"],
  a:"B. When many chains are half folded at the same time, their greasy patches find each other and clump. A is wrong because urea doesn't change the sequence. C is wrong because urea doesn't break peptide bonds. D is wrong because slow removal restored activity."},
 {q:"What does the GroEL result show?",
  choices:["A. GroEL carries the information for the protein's shape","B. GroEL helps chains avoid clumping, letting them reach the shape their sequence encodes","C. GroEL breaks disulfides","D. GroEL is a protein"],
  a:"B. GroEL gives chains a protected space and keeps them from sticking to one another. A is the common misconception: the slow removal result shows that the shape is reachable without any chaperone. D is the trap: true, but it doesn't answer the question. C is not what GroEL does."},
 {q:"Why does GroEL need ATP?",
  choices:["A. To add phosphate to the protein","B. To make the folding reaction downhill","C. To drive cycles of binding and releasing its client protein","D. To break the peptide bonds of misfolded chains"],
  a:"C. ATP binding and hydrolysis change GroEL's shape, which lets it capture a chain and then release it to fold. B is wrong because folding is already downhill; the chaperone helps with the path, not the destination. A and D don't describe chaperone function."},
 {q:"Discrete question. A protein's folded state is favored by a ΔG of minus 20 kJ per mole. A mutation makes that ΔG less favorable by 15 kJ per mole. Another mutation makes it less favorable by 25 kJ per mole. Which mutant is still mostly folded?",
  choices:[],
  a:"The first. Minus 20 plus 15 gives minus 5 kJ per mole, still negative, so folding is still favored, though by less. Minus 20 plus 25 gives plus 5 kJ per mole, so unfolding is now favored. Because folding margins are small, a single mutation can tip the balance, which is why so many genetic diseases are really folding diseases."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why a protein folds the way it does.",
 a:"The instructions for a protein's shape are written in the order of its amino acids. In water, the greasy amino acids get pushed to the middle, and that collapse sets up the rest of the shape. The chain doesn't search every possible shape; it rolls downhill in energy toward the most stable one, like a ball in a funnel. Helper proteins called chaperones keep it from getting stuck or clumping, but they don't decide the shape. When one amino acid change makes folding fail, you can get diseases like cystic fibrosis."},
{p:"<b>Notice what we did.</b> We asked where the information lives and what makes the end state downhill. When something in biology seems to happen as if by intention, look for the free energy landscape that makes it happen on its own."}
]};
