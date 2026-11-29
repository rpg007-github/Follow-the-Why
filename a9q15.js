window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q15 = {
title: "How can one changed base cause a whole disease?",
blocks: [
{p:"Your genome has about 3 billion base pairs in each set. Change one of them, one letter out of billions, and you can get sickle cell disease, a lifelong illness that affects blood, pain, organs and lifespan. That seems wildly out of proportion. How can something so small do something so big? The answer is a chain of cause and effect, from DNA to RNA to protein to shape to the whole body. Let's follow the chain."},

{h:"Fundamentals"},
{q:"Remind yourself from Biology I: how does the cell read DNA into a protein?",
 a:"DNA is transcribed into messenger RNA. The mRNA is read by the ribosome three bases at a time. Each three base group, a codon, stands for one amino acid, and the amino acids are joined in order into a chain. That chain folds into the protein. So the base sequence decides the amino acid sequence, and the amino acid sequence decides the shape."},
{q:"Does every single base change cause a disease?",
 a:"No, most don't. Most of the genome doesn't code for protein. And within a gene, the code has spare room: most amino acids have more than one codon, often differing only in the third base. A change that swaps one codon for another that means the same amino acid is called silent. The protein comes out the same."},
{q:"What are the main things a single base change can do inside a gene?",
 a:"It can be silent, with no change in the amino acid. It can be missense, swapping one amino acid for another. It can be nonsense, turning a codon into a stop codon so the protein ends early. And if a single base is added or deleted instead of changed, it shifts the reading frame, so every codon after it is read wrong. That's a frameshift."},
{q:"Which of those usually does the most damage, and why?",
 a:"Nonsense and frameshift changes usually do the most, because they wreck everything downstream of the change. Missense changes can be harmless or devastating depending on which amino acid changes and where. A missense change on the surface of a protein, to a similar amino acid, may do nothing. A missense change in an active site or at a key folding position can destroy the protein."},
{q:"In sickle cell disease, one base change in the beta globin gene swaps glutamate for valine at position 6. Remind yourself from organic chemistry: what's different about those two side chains?",
 a:"Glutamate's side chain carries a carboxylate group that's negatively charged at body pH, so it's polar and loves water. Valine's side chain is a small branch of carbons and hydrogens, nonpolar, and it avoids water. So the change puts a greasy patch on the surface of the hemoglobin where a charged, water loving patch used to be."},

{h:"Connecting the courses"},
{q:"Why would a greasy patch on the outside of a protein be a problem?",
 a:"Water always wins. Nonpolar surfaces in water get pushed together, because that frees the water molecules that were forced into ordered cages around them. That's the hydrophobic effect, driven mostly by entropy. The new valine fits into a nonpolar pocket on a neighboring hemoglobin. When hemoglobin is in its deoxygenated shape, that pocket is exposed, so the molecules stick together into long fibers."},
{q:"Why does sickling happen mainly when oxygen is low?",
 a:"Because hemoglobin changes shape when it gives up oxygen. Structure begets function. In the deoxygenated shape, the pocket that the valine can stick into is available, so fibers form. When oxygen binds again, the shape shifts and the fibers can come apart. That's why low oxygen, dehydration and infection, which all favor deoxygenated hemoglobin or concentrate it, can set off painful sickling episodes."},
{q:"Now climb up the chain. How do fibers inside a red blood cell become a whole body disease?",
 a:"The fibers stretch the cell into a stiff, curved shape. Normal red cells are flexible and squeeze through capillaries narrower than they are. Stiff sickled cells get stuck, block small vessels and starve tissue of oxygen, which causes pain crises and organ damage. The cells are also damaged and removed early, so they live much shorter lives, causing anemia. One base, one amino acid, one sticky patch, one stiff cell, blocked vessels, damaged organs."},
{q:"Cystic fibrosis is often caused by losing three bases, which removes one phenylalanine from the CFTR protein, a chloride channel. Why does losing one amino acid out of about 1,480 matter so much?",
 a:"The missing phenylalanine causes the protein to misfold. The cell's quality control system in the endoplasmic reticulum recognizes the misfolded protein and sends much of it to be destroyed, so little channel reaches the cell surface. Without the chloride channel, less salt and water move out onto airway surfaces, mucus gets thick and sticky, and the lungs and pancreas are damaged. Notice that it's three bases, so the reading frame stays intact. Drugs called CFTR modulators help the protein fold and work better, which is a direct use of this molecular understanding."},
{q:"A base change can also land outside the coding sequence. How could that cause disease?",
 a:"Remind yourself that genes contain introns, which are spliced out of the RNA. A change at a splice site can make the cell cut in the wrong place, adding or removing chunks of the message. Some beta thalassemias arise this way. A change in a promoter or enhancer can lower how much RNA is made at all. So the protein can be perfectly normal in sequence and still be missing."},

{h:"Predicting new cases"},
{q:"A single base change turns codon 20 of a 400 amino acid protein into a stop codon. Predict what happens to the protein.",
 a:"Translation stops after 19 amino acids, so almost no functional protein can be made. In fact, mRNA with an early stop is often destroyed by the cell through a surveillance process called nonsense mediated decay, so very little is made at all. This is usually a complete loss of function for that copy."},
{q:"A missense change swaps one leucine for an isoleucine on the outside surface of an enzyme, far from the active site. Predict its effect.",
 a:"Probably little or none. Both are nonpolar with similar size, and the location doesn't matter much for shape or catalysis. The common wrong instinct is that any amino acid change is bad. Biology tolerates many changes, which is why people differ at millions of positions in their genomes and are mostly healthy."},
{q:"Carriers of one sickle allele are partly protected against severe malaria. How does a disease allele stay common?",
 a:"Where malaria is common, carriers survive malaria better than people with two normal alleles, while people with two sickle alleles have sickle cell disease. So carriers have the advantage, and natural selection keeps both alleles around. That's why the sickle allele is more common in populations whose ancestors lived where malaria was widespread. It's a real example of balancing selection."},
{q:"A single base change in a gene that controls cell division makes its protein permanently switched on. Why might that lead to cancer, even though only one copy changed?",
 a:"Because it's a gain of function. A protein stuck in the on position keeps sending a \"divide\" signal regardless of what the other copy does. Mutations that lock the RAS protein in its active, GTP bound form are an example found in many cancers. One change, one stuck switch, a cell that won't stop dividing."},

{h:"MCAT level"},
{mcat:{passage:"Three patients each carry a single change in the same gene, which encodes a 300 amino acid enzyme. Patient 1 has a base substitution in the third position of codon 150 that does not change the amino acid. Patient 2 has a substitution in codon 150 that replaces an aspartate in the active site with an alanine. Patient 3 has a single base deletion in codon 40. Enzyme activity is measured in cells from each patient. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which patient is most likely to show normal enzyme activity?",
  choices:["A. Patient 1","B. Patient 2","C. Patient 3","D. None of them"],
  a:"A. A third position change that keeps the same amino acid is silent, so the protein is unchanged. B is wrong because an active site change can destroy catalysis. C is a frameshift near the start, which scrambles almost the whole protein."},
 {q:"Why might replacing aspartate with alanine destroy activity?",
  choices:["A. Alanine cannot form peptide bonds","B. Aspartate's charged carboxylate may be needed for catalysis or binding, and alanine has only a methyl group","C. Alanine is a stop codon","D. The mRNA is destroyed"],
  a:"B. Aspartate carries a negatively charged side chain that can take part in acid base chemistry or bind a positive charge. Alanine's side chain is a small nonpolar methyl group that can do neither. A is wrong because every amino acid forms peptide bonds through its backbone. C and D confuse an amino acid with a codon and describe what happens with nonsense changes."},
 {q:"Which statement best explains why patient 3's change is so severe?",
  choices:["A. Deletions are more common than substitutions","B. The deletion shifts the reading frame, changing every codon after codon 40","C. The deletion removes the promoter","D. The DNA is double stranded"],
  a:"B. Removing one base shifts how every later codon is read, so the amino acids after position 40 are wrong and a stop codon usually appears soon. D is the trap: it's true but has nothing to do with the severity of the change. A is an irrelevant claim, and C is wrong because the deletion is inside the coding sequence."},
 {q:"Discrete question. A deletion removes three bases in a row from the middle of a gene, all within one codon. How does this differ from a one base deletion?",
  choices:[],
  a:"Three bases is one whole codon, so the reading frame is preserved. The protein is missing just one amino acid and everything after is read correctly. It can still be harmful, as with the common cystic fibrosis change, but it is very different from a one base deletion, which scrambles every codon after it."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how one changed base can cause a whole disease.",
 a:"Your DNA is read three letters at a time to decide which amino acid goes next in a protein, and the order of amino acids decides the protein's shape. Change one letter in the wrong place and you can swap in a very different amino acid, or stop the protein early. In sickle cell disease, one letter change puts a greasy amino acid on the outside of hemoglobin, so the molecules stick together into stiff fibers when oxygen is low. Those fibers bend red blood cells into stiff shapes that jam small blood vessels and die early. So one tiny change spreads, step by step, from a molecule to a cell to the whole body."},
{p:"<b>Notice what we did.</b> We followed the chain from base to codon to amino acid to shape to cell to organ, asking at each level what changes. When a cause seems too small for its effect, look for the steps that carry it upward."}
]};
