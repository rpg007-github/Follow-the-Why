window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q02 = {
title: "Why are there 20 amino acids and not just two?",
blocks: [
{p:"Computers store everything in two symbols, zero and one. DNA gets by with four letters. So why do proteins need twenty different building blocks? If a protein were only a message, two would be plenty. But a protein isn't just a message. It has to grab things, bend, catalyze reactions and hold onto metals. So the real question is: what jobs does a protein have to do, and what chemistry does it need to do them?"},

{h:"Fundamentals"},
{q:"What's the question you should really be asking here?",
 a:"Not \"how many letters do you need to write a code?\" but \"how many different chemical tools do you need to build working machines?\" DNA's job is to store information, and four letters do that well. A protein's job is to do chemistry, and chemistry needs variety: greasy parts, charged parts, parts that can give or take a proton, parts that can form bonds with metals or with each other."},
{q:"Sort the twenty side chains into a few families. What are they?",
 a:"Nonpolar side chains, like leucine and valine, which avoid water. Polar uncharged side chains, like serine and asparagine, which hydrogen bond with water. Acidic side chains, aspartate and glutamate, which are negative at body pH. Basic side chains, lysine, arginine and histidine, which are positive or can become positive. And a few special cases: glycine, which is tiny; proline, whose side chain loops back to the backbone; and cysteine, which can form disulfide bonds."},
{q:"If you built proteins from only two amino acids, one greasy and one charged, what could you still do, and what would you lose?",
 a:"You could still make a chain that folds with its greasy parts inside and charged parts outside, so you'd get some shape. But you'd lose almost all the chemistry. No histidine to shuttle protons, no serine to attack a substrate, no cysteine to bind metals or form disulfides, no glycine for tight turns, no aromatic rings to stack. You'd have a shape without tools."},
{q:"How many different 100 amino acid chains can you build from twenty building blocks?",
 a:"Twenty multiplied by itself 100 times, which is 20<sup>100</sup>. That's a number with more than 130 digits, far more than the number of atoms in the observable universe. With only two building blocks you'd still get a huge number, 2<sup>100</sup>, but every one of those chains would be built from the same two chemical tools."},

{p:"So the number twenty is about chemical variety, not information. Now let's see how the courses you've taken explain what each family brings."},

{h:"Connecting the courses"},
{q:"Histidine is often found in enzyme active sites. Using General Chemistry II, why is it so useful?",
 a:"Its side chain has a pKa near 6, close to the pH inside a cell. When pH is near pKa, a group is easily protonated or deprotonated. So histidine can act as an acid in one step and a base in the next, handing protons back and forth during a reaction. Lysine, with a pKa around 10, would almost always hold its proton and couldn't switch roles as easily."},
{q:"Where did you learn the genetic code, and how does it fit the number twenty?",
 a:"Biology I and II. There are 64 three letter codons. Sixty one of them code for amino acids, and three are stop signals. Since 61 is more than 20, most amino acids have more than one codon. That redundancy, called degeneracy, means many single letter changes in DNA still give the same amino acid. Two letter codons would give only 16 combinations, not enough for twenty amino acids, which is one way to see why codons are three letters long."},
{q:"Cysteine has a thiol group, SH. Using Organic Chemistry, what can two cysteines do that no other pair of amino acids can?",
 a:"Two thiols can be oxidized to form a covalent sulfur to sulfur bond, a disulfide bridge. Count the electrons: each sulfur gives up a hydrogen, which leaves as a proton plus an electron, so forming the disulfide is an oxidation. Disulfides staple distant parts of a chain together, which is why they're common in proteins that leave the cell, like insulin and antibodies."},
{q:"Is twenty the true limit? Are there any others?",
 a:"Twenty are coded in the standard way, but there are a couple of extras. Selenocysteine, with selenium in place of sulfur, is built into a few human proteins using a stop codon that's read differently in a special context. Pyrrolysine is used by some archaea and bacteria. And many amino acids are chemically changed after a protein is made, for example by adding phosphate groups. So the twenty are a starting kit, not the whole toolbox. Why the kit settled at twenty is still debated, and honestly no one knows for certain."},

{q:"Which amino acids carry aromatic rings, and what do the rings let them do?",
 a:"Phenylalanine, tyrosine and tryptophan. Their flat rings are greasy and can stack against other rings or against flat parts of a substrate. Tyrosine and tryptophan also absorb ultraviolet light near 280 nanometers, which is why biochemists can measure protein concentration by shining UV light through a sample."},

{h:"Predicting new cases"},
{q:"A mutation replaces a leucine buried in a protein's core with an isoleucine. Another replaces that leucine with an aspartate. Which is more likely to cause disease?",
 a:"The aspartate. Leucine and isoleucine are both greasy and about the same size, so that's a conservative change, and the core stays happy. Aspartate is charged. Burying a charge inside a greasy core costs a lot of energy, because the charge loses its water and has no partner. The protein may not fold. Same position, two mutations, very different results, because of the side chain chemistry."},
{q:"Collagen has glycine at every third position. Predict what happens if one of those glycines is replaced with a larger amino acid.",
 a:"Collagen is a triple helix, with three chains wound tightly together, and every third position faces the crowded center where only glycine's tiny hydrogen side chain fits. A bigger side chain jams the helix. Glycine substitutions like this are a well known cause of osteogenesis imperfecta, often called brittle bone disease. Structure begets function, and here the structure that matters is the smallest side chain of all."},
{q:"Why is proline often found at bends in a protein and rarely in the middle of an alpha helix?",
 a:"Proline's side chain loops back and bonds to its own backbone nitrogen. That locks the backbone angle and removes the hydrogen on that nitrogen, which the helix normally uses for a hydrogen bond. So proline breaks the helix pattern. That same rigidity makes it good at turns. A tempting wrong answer is that proline is too big. It's not about size, it's about the ring and the missing hydrogen."},
{q:"Proteins that work outside the cell often have disulfide bonds, while proteins in the cytosol rarely do. Is this true everywhere, and why?",
 a:"It's a strong general pattern. The cytosol is a reducing environment, rich in glutathione, which keeps cysteines as free thiols. The space outside the cell and the inside of the endoplasmic reticulum are more oxidizing, so disulfides can form and stay formed. Proteins headed for the harsh outside world use those staples for extra stability."},

{q:"Lysine is replaced with glutamate on the surface of a protein, right where it normally pairs with an aspartate on a partner protein. Predict the effect.",
 a:"The pair goes from attraction to repulsion. Lysine is positive and would attract aspartate, but glutamate is negative like aspartate, so the two now push each other away. The proteins may bind poorly or not at all. Surface residues often matter most at the places where proteins touch each other."},

{h:"MCAT level"},
{mcat:{passage:"An enzyme uses three active site residues: a serine, a histidine and an aspartate. Researchers make three mutant forms of the enzyme. In mutant 1, the serine is replaced with alanine, which has a methyl group in place of the hydroxyl. In mutant 2, the histidine is replaced with alanine. In mutant 3, a lysine on the enzyme's surface, far from the active site, is replaced with arginine. Mutants 1 and 2 lost nearly all activity. Mutant 3 behaved like the normal enzyme. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does replacing serine with alanine destroy activity?",
  choices:["A. Alanine is much larger than serine","B. Alanine lacks the hydroxyl group that serine uses to attack the substrate","C. Alanine is charged at body pH","D. Alanine cannot form peptide bonds"],
  a:"B. Alanine and serine are nearly the same size, but alanine has a methyl group where serine has a reactive OH. A is wrong because they are close in size. C is wrong because alanine's side chain is not charged. D is wrong because every amino acid forms peptide bonds through its backbone groups."},
 {q:"What job is the histidine most likely doing?",
  choices:["A. Forming a disulfide bond","B. Binding the substrate through its greasy side chain","C. Accepting and donating protons during the reaction","D. Providing a rigid bend in the backbone"],
  a:"C. With a pKa near 6, histidine can switch between protonated and deprotonated forms at cellular pH, so it can pull a proton off serine and later give one back. A describes cysteine, B describes a nonpolar residue, and D describes proline."},
 {q:"Why did mutant 3 behave normally?",
  choices:["A. Lysine and arginine are both positively charged, and the site is far from the active site","B. Arginine and lysine are both amino acids","C. Surface residues are never important","D. Arginine has a higher pKa than lysine"],
  a:"A. A positive side chain was replaced by another positive side chain on the surface, a conservative change away from the chemistry. B is the trap: true, but every substitution swaps one amino acid for another, so it explains nothing. D is also true but doesn't answer the question. C is wrong because surface residues can matter, for example in binding partners."},
 {q:"Discrete question. Using the genetic code, explain why a single letter DNA change at the third position of a codon is often silent, while one at the first or second position often changes the amino acid.",
  choices:[],
  a:"Most of the code's redundancy sits at the third position. For many amino acids, the first two letters decide the amino acid and the third can vary. Leucine, for example, is coded by CUU, CUC, CUA and CUG. So a third position change often keeps the same amino acid. Changes in the first or second letter usually move you to a different box of the codon table and a different amino acid, often with different chemistry."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why proteins use twenty amino acids instead of two.",
 a:"DNA only has to store information, so four letters are enough. Proteins have to actually do chemistry: grab molecules, move protons, bind metals and fold into precise shapes. Each amino acid brings a different chemical tool, like a greasy patch, a charge, a reactive hydroxyl, a proton shuttle or a sulfur that can staple the chain. With only two amino acids you could make a shape but almost no working machinery. That's why one wrong amino acid in the right spot can cause diseases like sickle cell disease or brittle bone disease."},
{p:"<b>Notice what we did.</b> We changed the question from \"how many letters do you need?\" to \"what jobs does the molecule have to do?\" When a number in biology seems arbitrary, ask what the system has to accomplish."}
]};
