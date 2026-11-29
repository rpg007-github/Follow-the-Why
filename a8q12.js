window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q12 = {
title: "What is a mutation, and when does it matter?",
blocks: [
{p:"Every time one of your cells divides, it copies about six billion base pairs. Even with excellent proofreading, a few mistakes slip through. So you are, right now, a patchwork of cells with slightly different DNA. Most of those changes do nothing at all. A single different letter in one gene, though, causes sickle cell disease. So the real question isn't \"what is a mutation?\" It's \"why do some changes matter and most don't?\""},

{h:"Fundamentals"},
{q:"In plain words, what is a mutation?",
 a:"A change in the sequence of DNA. It can be as small as one base swapped for another, a few bases added or removed, or as large as a piece of a chromosome moved, lost or copied. It's a change in the information, not damage that's still sitting there unrepaired. Damage becomes a mutation once it's copied into both strands and can no longer be read as a mistake."},
{q:"Where do mutations come from?",
 a:"Two main sources. Some are copying errors, when DNA polymerase puts in the wrong base and the error escapes proofreading and repair. Others come from damage: UV light, chemicals in tobacco smoke, radiation, or plain chemistry, like a cytosine that loses its amine group in water. Water always wins, so even with no outside threat, DNA slowly gets damaged just by sitting in a watery cell."},
{q:"Remind yourself from Biology I: how does a cell read a gene into a protein?",
 a:"DNA is transcribed into mRNA, and mRNA is read three bases at a time by the ribosome. Each three base unit, a codon, specifies one amino acid or a stop. There are 64 codons and only 20 amino acids, so most amino acids have more than one codon. That redundancy is the key to why many mutations don't matter."},
{q:"A single base change in a gene can be silent, missense or nonsense. What do those mean?",
 a:"Silent means the new codon still codes for the same amino acid, often because the change is in the third base of the codon. Missense means the codon now codes for a different amino acid. Nonsense means the codon became a stop codon, so the protein ends early. Silent changes usually do nothing, nonsense changes usually wreck the protein, and missense changes can go either way."},
{q:"What happens if one base is inserted or deleted inside a gene?",
 a:"It shifts the reading frame. The ribosome still reads in threes, so every codon after the change is read wrong, and a stop codon usually appears soon by chance. That's called a frameshift. Think of the sentence THE CAT ATE THE RAT. Delete one letter and read in threes: THC ATA TET HER AT. Every word after the change is garbage."},

{h:"Connecting the courses"},
{p:"So a mutation changes a protein. Whether that matters depends on the protein's shape. Time to bring in Organic Chemistry and what you know about side chains."},
{q:"In sickle cell disease, one base change swaps glutamate for valine near the surface of beta globin. Why is that one swap so harmful?",
 a:"Look at the side chains. Glutamate carries a negative charge and is happy in water. Valine is nonpolar and avoids water. Putting a sticky nonpolar patch on the outside of hemoglobin lets it stick to a nonpolar pocket on a neighboring hemoglobin when oxygen is low. The molecules stack into long fibers that bend red cells into stiff crescents, which jam small blood vessels. One charge lost, and water no longer keeps the proteins apart."},
{q:"Would swapping glutamate for aspartate in the same spot likely cause disease? Reason it out.",
 a:"Probably not, or much less. Aspartate is also negatively charged and water loving, just one carbon shorter. Swapping between similar side chains is called a conservative change, and it usually keeps the shape and the surface chemistry close to normal. The common wrong answer is that any amino acid change is harmful. What matters is how different the new side chain is, and where it sits."},
{q:"The most common cystic fibrosis mutation deletes three bases. Why doesn't that cause a frameshift, and why is it still harmful?",
 a:"Three bases is exactly one codon, so the reading frame after it stays intact. The protein just loses one amino acid, a phenylalanine. But that missing amino acid makes the CFTR chloride channel misfold, and the cell's quality control destroys most of it before it reaches the membrane. Structure begets function: one missing piece can keep the whole protein from folding."},
{q:"Does a mutation in a skin cell matter for your children?",
 a:"No. Only mutations in the germ line, the cells that make eggs and sperm, can be passed on. Mutations in any other cell are somatic. They stay in you and the cells descended from that one cell. Somatic mutations can still matter a lot to you, because cancer begins with somatic mutations in genes that control cell division."},

{q:"Why are mutations in the third base of a codon so often silent?",
 a:"Because of wobble. The third base pairs more loosely with the transfer RNA, and the genetic code is arranged so that codons differing only in the third base often code for the same amino acid. For example, GGU, GGC, GGA and GGG all mean glycine. Change the third base and the protein often stays the same."},

{h:"Predicting new cases"},
{q:"A mutation sits outside any protein coding sequence, in a promoter. Can it matter?",
 a:"Yes. A promoter or enhancer controls when and how much a gene is read. A change there can turn a gene up, down or on at the wrong time without touching the protein. A real example: in many adults, a change in a regulatory region near the lactase gene keeps it switched on after childhood, which lets them digest milk sugar. Most of the genome doesn't code for protein, but some of it controls genes that do."},
{q:"Are all mutations bad?",
 a:"No. Most are neutral, many are harmful, and a few help in a particular environment. Carrying one sickle cell allele gives some protection against severe malaria, which is why that allele is common in regions where malaria has been widespread. Mutation plus selection is how evolution works. Whether a change helps depends on the setting."},
{q:"A bacterium picks up a missense mutation in the ribosomal protein that an antibiotic binds. Predict the outcome when the antibiotic is used.",
 a:"If the change keeps the ribosome working but weakens drug binding, that bacterium survives while its neighbors die. It divides, and soon the whole population is resistant. The antibiotic didn't cause the mutation. It selected for one that was already there by chance. That's why finishing a prescribed course and using antibiotics only when needed both matter."},
{q:"Someone carries one broken copy of a gene and one normal copy and is perfectly healthy. Someone else with one broken copy of a different gene has disease. How can both be true?",
 a:"It depends on whether half the normal amount of protein is enough. For many enzymes, one working copy makes plenty, so the broken copy is recessive. For some proteins, half isn't enough, or the broken protein actively interferes with the normal one, as when it joins a protein complex and spoils it. Then one bad copy is enough to cause disease, so the mutation acts as dominant."},

{h:"MCAT level"},
{mcat:{passage:"An enzyme has 300 amino acids. Its active site includes a histidine at position 57 that removes a proton from the substrate. Four mutant versions were made: Mutant 1 changes a surface leucine at position 210 to isoleucine. Mutant 2 changes histidine 57 to alanine. Mutant 3 changes the codon for amino acid 20 to a stop codon. Mutant 4 deletes one base in the codon for amino acid 290. Each mutant was tested for activity. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which mutant is most likely to keep nearly normal activity?",
  choices:["A. Mutant 1","B. Mutant 2","C. Mutant 3","D. Mutant 4"],
  a:"A. Leucine and isoleucine are both nonpolar with the same number of carbons, so this is a conservative change on the surface, far from the active site. B removes the catalytic base. C ends the protein after 19 amino acids. D causes a frameshift, though only near the end."},
 {q:"Mutant 2 loses almost all activity but folds normally. What is the best explanation?",
  choices:["A. Alanine cannot form peptide bonds","B. Alanine's side chain cannot accept a proton, so the catalytic step fails","C. Alanine is hydrophobic, so the protein unfolds","D. The mRNA for Mutant 2 is degraded"],
  a:"B. Histidine's ring can pick up and release a proton near neutral pH, and alanine's methyl group can't. A is false, since every amino acid forms peptide bonds. C contradicts the passage, which says it folds. D contradicts the fact that a protein was made and tested."},
 {q:"Mutant 4 has a frameshift, yet keeps partial activity. Which statement best explains this?",
  choices:["A. Frameshifts are always harmless","B. The frameshift occurs near the end, so the first 289 amino acids, including the active site, are normal","C. DNA polymerase corrects the frameshift","D. One base deletion changes only one codon"],
  a:"B. Everything before the deletion is read correctly, so most of the protein is intact. D is the tempting trap: it sounds right but is false, because every codon after a one base deletion is misread. C is false, since the mutation is already in the DNA. A is far too broad."},
 {q:"Discrete question. A gene has a two base insertion in codon 50. How many bases would a second nearby insertion need to add to restore the reading frame after it, and would the protein then be normal?",
  choices:[],
  a:"One base. Two plus one makes three, which restores reading in threes downstream. The protein still wouldn't be normal: the codons between the two insertions are misread, and one extra amino acid is added. If that short stretch is in a tolerant region, though, the protein may still work. Reading frame math is just counting in threes."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a mutation is and when it matters.",
 a:"A mutation is a change in the letters of your DNA, from copying errors or damage. Most do nothing, because the code has backup spellings for most amino acids or the change lands somewhere unimportant. It matters when it changes a protein's shape where shape counts, cuts the protein short, shifts how the gene is read, or changes how much of the protein is made. Whether it gets passed to children depends on whether it happened in an egg or sperm cell. And a change that hurts in one setting, like sickle cell, can help in another, like malaria."},
{p:"<b>Notice what we did.</b> We stopped asking whether a change happened and started asking what it does to the protein's structure. Structure begets function, so the size, location and chemistry of a change tell you how much it matters."}
]};
