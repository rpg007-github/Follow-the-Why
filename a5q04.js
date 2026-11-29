window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q04 = {
title: "What holds a protein in its shape?",
blocks: [
{p:"Crack an egg into a hot pan and the clear part turns white and solid in seconds. You haven't broken a single peptide bond. The protein chains are all still there, in the same order. What changed is their shape. So whatever holds a protein in its shape must be much weaker than the bonds holding the chain together. What are those forces, and why are they so easy to undo?"},

{h:"Fundamentals"},
{q:"What's the difference between the bonds that make the chain and the forces that give it shape?",
 a:"The chain itself is held by covalent peptide bonds, strong bonds where atoms share electrons. That's the primary structure, the sequence. The shape comes mostly from many weak, noncovalent interactions between parts of the chain. One weak interaction is easy to break, but thousands of them working together hold the shape, like Velcro: each hook is weak, but the whole strip holds. And like Velcro, it peels from the edge, one contact at a time, once things start to come apart."},
{q:"Name the main forces that hold a folded protein together.",
 a:"Hydrogen bonds, between a hydrogen on N or O and another N or O. Ionic interactions, also called salt bridges, between a plus side chain like lysine and a minus one like glutamate. Van der Waals contacts, weak attractions between atoms packed closely together. The hydrophobic effect, which pushes greasy side chains to the inside. And in some proteins, covalent disulfide bonds between cysteines."},
{q:"Which of those forces matters most for folding?",
 a:"The hydrophobic effect. Greasy side chains can't hydrogen bond with water, so water molecules around them are forced into ordered cages. Burying those side chains in the protein's core frees the water, which increases the water's entropy. So the driving force isn't really greasy parts attracting each other. It's water preferring to be disordered. Water always wins."},
{q:"How do the levels of structure map onto these forces?",
 a:"Primary structure is the sequence, held by peptide bonds. Secondary structure, the helices and sheets, is held mainly by hydrogen bonds between backbone C=O and N to H groups. Tertiary structure, the full 3D fold of one chain, is held by side chain interactions: the hydrophobic effect, salt bridges, hydrogen bonds and disulfides. Quaternary structure, how several chains fit together, uses the same forces between chains. Hemoglobin, with four chains, is the classic example."},

{p:"So: strong covalent bonds for the chain, many weak forces for the shape. Now let's tie each force to a course you've had."},

{h:"Connecting the courses"},
{q:"From General Chemistry, why are hydrogen bonds and ionic interactions weaker inside a cell than you might expect?",
 a:"Because the protein is surrounded by water. Water is very polar and very good at hydrogen bonding and at surrounding ions. So when a protein forms a hydrogen bond between two of its own groups, it usually had to break hydrogen bonds those groups had with water. The net gain is small. A salt bridge on the surface is weakened the same way, because water shields the charges. Inside the greasy core, away from water, those interactions are stronger."},
{q:"Using Gibbs free energy, explain why a folded protein is only barely stable.",
 a:"ΔG equals ΔH minus TΔS. Folding gains favorable contacts, which helps ΔH, and frees water, which increases entropy. But folding also locks a floppy chain into one shape, which loses a lot of the chain's own entropy. Those big terms nearly cancel. So the net ΔG of folding is favorable but small. That's why modest heat, a change in pH or a single mutation can tip a protein into unfolding."},
{q:"Where did you learn about disulfide bonds, and how are they different from the other forces?",
 a:"You met thiols and their oxidation in Organic Chemistry. A disulfide is a covalent bond between two cysteine sulfurs, formed by oxidation. Each sulfur loses a hydrogen, which leaves as a proton plus an electron, so electrons are removed. Unlike the other forces, a disulfide is not weak. It's a covalent staple. But many proteins have none at all, so disulfides add stability rather than define the fold."},
{q:"In Biology I, you learned that proteins in membranes are inside a greasy layer. Predict which side chains face the lipids.",
 a:"Nonpolar ones. In water, the greasy side chains go inside. In a membrane, the surroundings are greasy, so the parts of the protein crossing the membrane have nonpolar side chains on their outside, facing the lipid tails. The same rule applies, just in a different setting: put each side chain where its surroundings match it."},

{q:"Why do metal ions like zinc help hold some proteins in shape?",
 a:"A metal ion can bind several side chains at once, often cysteines and histidines, pulling distant parts of the chain together. Zinc finger proteins, which bind DNA, use a zinc ion this way to hold a small folded unit in shape. Remove the zinc and that unit falls apart. It's another way of stapling a fold, using coordination bonds instead of disulfides."},

{h:"Predicting new cases"},
{q:"Researchers add urea, which disrupts hydrogen bonding and helps greasy groups dissolve, plus beta mercaptoethanol, which breaks disulfides, to the enzyme ribonuclease. Then they remove both slowly. What happens?",
 a:"With both present, the enzyme unfolds and loses activity. When both are slowly removed, the enzyme refolds and regains activity, with the right disulfides reformed. This was Anfinsen's classic experiment. The lesson is that the information for the shape is in the sequence. Given the right conditions, the chain finds its shape again."},
{q:"A hair perm uses one chemical, then another. Using disulfides, predict what each one does.",
 a:"Hair is mostly keratin, which has many disulfide bonds. The first chemical is a reducing agent that breaks disulfides, so the strands can be reshaped around curlers. The second is an oxidizing agent that forms new disulfides in the new positions, locking in the curl. It's the same chemistry as protein disulfides, applied to your head."},
{q:"Why does a high fever, or an egg in a hot pan, unfold proteins while leaving peptide bonds intact?",
 a:"Heat gives molecules more motion. Weak interactions break with that extra shaking, and once some break, the rest peel away more easily. Peptide bonds are covalent and much stronger, so normal cooking or fever temperatures don't break them. The egg white turns solid because unfolded chains expose their greasy parts and stick to each other in a tangled mass."},
{q:"Is the same balance of forces true everywhere, including in a bacterium that lives in hot springs?",
 a:"The forces are the same, but the balance can be tuned. Proteins from heat loving microbes often have more salt bridges, tighter packing in the core and other features that resist unfolding at temperatures that would cook a human enzyme. Structure begets function, and evolution adjusts the structure to the environment."},

{q:"Detergents like SDS, used in gel electrophoresis, unfold proteins. Predict how.",
 a:"SDS has a greasy tail and a charged head. The tails coat the protein's greasy parts, so the core no longer needs to stay buried, and the many negative heads repel each other and pull the chain open. That's why SDS gels separate proteins by length rather than by shape. A common wrong answer is that SDS breaks peptide bonds. It doesn't; the chain stays intact."},

{h:"MCAT level"},
{mcat:{passage:"A protein made of two identical chains is studied under four conditions. In buffer alone, it is folded and active. In a detergent that coats greasy surfaces, the two chains separate but each stays partly folded, and activity is lost. In a reducing agent alone, activity is unchanged. At pH 2, the protein unfolds. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What most likely holds the two chains together?",
  choices:["A. Disulfide bonds between chains","B. Hydrophobic contacts between chains","C. Peptide bonds between chains","D. Hydrogen bonds with water"],
  a:"B. The detergent, which coats greasy surfaces, separated the chains, so their interface is mainly greasy. A is wrong because the reducing agent, which breaks disulfides, had no effect. C is wrong because peptide bonds join residues within a chain, not separate chains. D is wrong because water bonds don't hold chains to each other."},
 {q:"Why does pH 2 unfold the protein?",
  choices:["A. Acid breaks the peptide bonds","B. Glutamate and aspartate pick up protons, so salt bridges are lost and the protein carries a large positive charge","C. pH 2 forms new disulfides","D. Proteins are made of amino acids, which are acids"],
  a:"B. At pH 2, acidic side chains are below their pKa, so they become neutral, and the salt bridges they formed with lysine and arginine are lost. The many positive charges left behind repel each other. D is the trap: amino acids do carry acid groups, but that doesn't explain unfolding. A is wrong because peptide bonds survive brief exposure to pH 2 at room temperature."},
 {q:"What does the reducing agent result tell you?",
  choices:["A. The protein has no important disulfides holding its active shape","B. The protein contains no cysteine","C. Reducing agents always unfold proteins","D. The protein is from the cytosol"],
  a:"A. If disulfides were holding the active shape, breaking them would hurt activity. B goes too far: the protein may contain cysteines that aren't in disulfides. C is false, as this result shows. D is plausible, since cytosolic proteins rarely have disulfides, but the passage doesn't tell you where it came from."},
 {q:"Discrete question. Folding a protein has a ΔH of minus 200 kJ per mole and a ΔS of minus 0.6 kJ per mole per kelvin. Is folding favorable at 310 K, body temperature? At what temperature would it stop being favorable?",
  choices:[],
  a:"ΔG equals ΔH minus TΔS. At 310 K: minus 200 minus 310 times minus 0.6, which is minus 200 plus 186, so ΔG is minus 14 kJ per mole. Folding is favorable, but only barely. ΔG reaches zero when T equals ΔH divided by ΔS, which is 200 divided by 0.6, about 333 K, or about 60 degrees Celsius. Above that, unfolding wins. These are teaching numbers, chosen to show how small the margin is."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what holds a protein in its shape.",
 a:"A protein's chain is held together by strong bonds, but its shape is held by thousands of weak attractions, like Velcro. The biggest one is water itself: greasy parts of the chain get pushed into the middle because water prefers not to be organized around them. Hydrogen bonds, attractions between opposite charges and, in some proteins, sulfur to sulfur staples add the rest. Because each force is weak, heat, acid or chemicals can unfold the protein without breaking the chain. That's why a cooked egg turns white, and why a fever that's too high is dangerous."},
{p:"<b>Notice what we did.</b> We separated what holds the chain together from what holds its shape. Then we asked what the surroundings, mostly water, want. In biology, the environment is often doing half the work."}
]};
