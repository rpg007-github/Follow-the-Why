window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q19 = {
title: "What is CRISPR?",
blocks: [
{p:"Imagine being able to find one particular sentence in a library of six thousand books and change one word. That's roughly what editing a single gene in a human cell means. For decades it was slow, expensive and unreliable. Then researchers borrowed a tool that bacteria had been using for a very long time to fight viruses, and gene editing became something a student lab can do. So what is this tool, and how does it find its target?"},

{h:"Fundamentals"},
{q:"Where does CRISPR come from originally?",
 a:"From bacteria and archaea, as an immune system. When a virus that infects bacteria, called a phage, attacks and the bacterium survives, it can save a short piece of the phage's DNA in a special region of its own chromosome. That region is a CRISPR array, short repeated sequences with saved phage pieces between them. It's a library of mugshots of past invaders."},
{q:"How does the bacterium use those saved pieces?",
 a:"It transcribes them into short RNAs. Each RNA joins a Cas protein, and the RNA acts as a guide. If the same phage invades again, the guide RNA base pairs with the matching phage DNA, and the Cas protein cuts it. A cut phage genome can't take over the cell. The RNA does the finding and the protein does the cutting."},
{q:"What is Cas9?",
 a:"One particular Cas protein, from Streptococcus pyogenes in the best known version, that cuts both strands of DNA wherever its guide RNA directs it. Researchers found that Cas9 needs only the protein plus a guide RNA, and they could fuse the two natural RNAs it uses into a single engineered guide RNA. Change about 20 bases of the guide, and you point Cas9 at a different spot in a genome."},
{q:"How does the guide RNA recognize its target?",
 a:"Base pairing, the same rule you learned in Biology I. Cas9 opens a stretch of DNA, and the guide RNA tries to pair with one strand. If about 20 bases match, A with T, G with C and U with A, the guide holds on and Cas9 cuts. It's hydrogen bonding and base stacking, the same noncovalent interactions that hold the DNA helix together."},
{q:"After Cas9 cuts, does the edit happen automatically?",
 a:"No. Cas9 only makes the cut. The cell does the rest, using its own repair systems to fix the double strand break. The edit is whatever the repair leaves behind. That's a key idea: CRISPR is a targeting tool, and the cell's own DNA repair is the editor."},

{h:"Connecting the courses"},
{p:"So the cut is the easy part to picture. The real questions are how Cas9 avoids cutting the wrong things, and what the cell does with the break. Both connect to things you already know."},
{q:"If the bacterium stores phage sequences in its own chromosome, why doesn't Cas9 cut the bacterium's own CRISPR array?",
 a:"Because Cas9 also needs a short sequence right next to the target, called a PAM. For the common Cas9, that's any base followed by two Gs, written NGG. The phage DNA has a PAM beside the matching sequence, but the stored copy in the bacterial array doesn't. No PAM, no cut. It's a built in way to tell self from invader."},
{q:"The cell repairs a Cas9 cut in one of two main ways. Which is quick and sloppy, and which is accurate?",
 a:"Nonhomologous end joining just glues the ends back. It often adds or removes a few bases at the joint. If the cut is in a gene's coding sequence, those small insertions or deletions often shift the reading frame and knock the gene out. Homologous recombination, or homology directed repair, copies from a matching template. If researchers supply a template with a desired change, the cell can copy that change in. That's accurate, but it works mainly in dividing cells and is less efficient."},
{q:"Why is a frameshift such a reliable way to knock out a gene?",
 a:"From your mutation lesson: the ribosome reads in threes. An insertion or deletion that isn't a multiple of three scrambles every codon after it, and a stop codon usually shows up soon. The protein is cut short and usually useless, and cells often destroy the faulty mRNA too. So a messy repair, which sounds like a bad thing, is actually a dependable way to turn a gene off."},
{q:"Why is a 20 base guide usually enough to pick one site in a whole human genome?",
 a:"Do the counting. Each position can be one of four bases, so the number of possible 20 base sequences is 4 to the 20th, about a trillion. The human genome is about three billion base pairs. A trillion possibilities spread over a few billion sites means a well chosen 20 base sequence will usually occur once. The catch: Cas9 sometimes tolerates a mismatch or two, so similar sequences elsewhere can get cut. Those are off target effects, and checking for them is a big part of the work."},

{q:"Is the guide RNA made of DNA or RNA in the edited cell, and does that matter?",
 a:"RNA. RNA can base pair with a DNA strand just as DNA can, using U in place of T. Using RNA as the guide means scientists can change the target simply by changing a short RNA sequence, without redesigning the protein. That flexibility is what made CRISPR so much easier than older editing tools, which needed a new protein for every target."},

{h:"Predicting new cases"},
{q:"People with sickle cell disease have a mutated adult beta globin gene but a normal fetal globin gene that shut off after birth. A treatment approved in 2023 uses CRISPR on a patient's own blood stem cells. Reason out what it might target.",
 a:"Rather than fixing the beta globin mutation, the treatment disrupts a regulatory sequence that lets a repressor called BCL11A be made in red cell precursors. With less repressor, the fetal globin gene switches back on. The edited stem cells are returned to the patient, and their red cells carry fetal hemoglobin, which doesn't sickle. A cut that knocks out a brake turns a healthy backup gene on."},
{q:"Why edit stem cells outside the body and put them back, instead of injecting CRISPR into the bloodstream?",
 a:"Control and delivery. Outside the body, researchers can edit cells, check them, and give back only edited cells. Inside the body, Cas9 and the guide have to reach the right cells in the right organ, avoid an immune response, and not affect other tissues. Blood stem cells are a good target because they can be collected, edited and returned, and they make every blood cell for life."},
{q:"Researchers use a version of Cas9 that is broken so it can't cut, then attach an enzyme to it. What could that be good for?",
 a:"A dead Cas9 still finds its target with the guide RNA, but doesn't cut. Attach a transcription activator and you can turn a gene up. Attach a repressor and you turn it down. Attach an enzyme that chemically changes one base, and you get a base editor, which can change one letter without a double strand break. The targeting part and the doing part can be separated."},
{q:"In 2018 a researcher announced that he had edited human embryos, and twins were born. Why did scientists around the world object?",
 a:"Edits made in an embryo are present in every cell, including eggs or sperm, so they're passed to future generations. Off target cuts and mixtures of edited and unedited cells were real risks, the medical need wasn't urgent, and the families couldn't fully consent for future generations. Most scientists and many countries consider germline editing for reproduction unacceptable for now. Editing body cells in a patient, which aren't passed on, is treated very differently."},

{h:"MCAT level"},
{mcat:{passage:"Cultured cells were given Cas9 and one of three guide RNAs targeting the start of Gene R. Guide 1 matches the target fully and sits next to an NGG sequence. Guide 2 matches fully but the target has no adjacent NGG. Guide 3 matches the target with two mismatches near the end closest to the PAM. Cells were later tested for small insertions and deletions in Gene R. Guide 1 cells showed many, Guide 2 cells showed almost none, and Guide 3 cells showed few. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why did Guide 2 fail even though it fully matched?",
  choices:["A. The guide RNA was degraded","B. Cas9 requires a PAM next to the target to cut","C. Gene R is not transcribed","D. Full matches inhibit Cas9"],
  a:"B. Without NGG beside the target, Cas9 doesn't bind and cut, even with a perfect match. D is the reverse of the truth. A and C are not supported."},
 {q:"Why were small insertions and deletions seen in Guide 1 cells?",
  choices:["A. Cas9 inserts random bases","B. The breaks were repaired by end joining, which often adds or removes a few bases","C. The guide RNA was copied into DNA","D. Homologous recombination always adds bases"],
  a:"B. Cas9 only cuts. The scars come from the cell's quick repair pathway. A gives Cas9 a job it doesn't do. D is wrong because homologous recombination copies a template accurately."},
 {q:"Which statement is true and best explains the low editing by Guide 3?",
  choices:["A. Base pairing between the guide and target is made of hydrogen bonds","B. Cas9 is a bacterial protein","C. Mismatches near the PAM weaken guide binding enough to reduce cutting","D. The human genome has about three billion base pairs"],
  a:"C. Mismatches, especially those in the bases closest to the PAM, lower pairing and reduce cutting. A, B and D are true statements, but none explains why Guide 3 edited less. That's the true but doesn't answer the question trap."},
 {q:"Discrete question. An insertion of 1, 2, 3 or 4 bases occurs at a Cas9 cut site inside a coding sequence. Which of these would not shift the reading frame?",
  choices:[],
  a:"Only the 3 base insertion. It adds one full codon, so every codon after it is still read in the right frame, and the protein gains one amino acid. Insertions of 1, 2 or 4 bases aren't multiples of three, so they shift the frame and usually create an early stop codon."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what CRISPR is.",
 a:"CRISPR started as a bacterial immune system that saves pieces of virus DNA and uses them to recognize and cut that virus next time. Scientists turned it into a tool: a protein called Cas9 carries a short RNA guide that matches the gene you want, and it cuts the DNA there. The cell then repairs the cut, either sloppily, which usually breaks the gene, or by copying a template you supply, which can make a precise change. It's already used to treat sickle cell disease by switching back on a backup hemoglobin gene. The hard parts are delivering it to the right cells and avoiding cuts in the wrong places."},
{p:"<b>Notice what we did.</b> We split CRISPR into finding, cutting and repairing, and saw that each part rests on something you already knew: base pairing, double strand breaks and the reading frame. New tools are usually old rules put together in a new way."}
]};
