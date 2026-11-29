window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q07 = {
title: "How does DNA make RNA?",
blocks: [
{p:"Your DNA is the master copy of every recipe your cells will ever use, and it stays locked in the nucleus. Proteins are made out in the cytoplasm. So how does a recipe get from the vault to the kitchen? The cell makes a working copy in RNA. That copying step is called transcription. Before you learn the steps, ask the plain question: if you already know how DNA copies itself, what has to be different when you copy just one gene into RNA?"},

{h:"Fundamentals"},
{q:"What is transcription, in plain words?",
 a:"Making an RNA copy of one gene, using one strand of DNA as the pattern. The enzyme that does it is RNA polymerase. The DNA is left unchanged and can be read again and again."},
{q:"How is RNA different from DNA, chemically?",
 a:"Three ways. RNA's sugar is ribose, which has an OH on the 2 prime carbon, where DNA has only a hydrogen. RNA uses uracil where DNA uses thymine. And RNA is usually a single strand, not a double helix. Otherwise the backbone is built the same way."},
{q:"Does RNA polymerase copy both DNA strands?",
 a:"No, only one strand for any given gene. That strand is called the template strand. The other strand, the coding strand, has the same sequence as the RNA, except with T in place of U. Which strand is the template can differ from gene to gene."},
{q:"How does RNA polymerase know where a gene starts?",
 a:"It binds a promoter, a DNA sequence just before the start of the gene. In bacteria a protein called sigma factor helps RNA polymerase recognize the promoter. In eukaryotes, a set of proteins called general transcription factors gathers at the promoter first, often at a sequence called the TATA box, and then RNA polymerase joins them."},
{q:"Unlike DNA polymerase, RNA polymerase doesn't need a primer. Why is that important?",
 a:"Because it means transcription can start right at a promoter, with no help. RNA polymerase can join the first two nucleotides itself. That's also why primase, which makes primers for DNA replication, is itself a kind of RNA polymerase."},

{h:"Connecting the courses"},
{q:"In which direction is the RNA built, and where does the energy come from?",
 a:"5 prime to 3 prime, just like DNA. The 3 prime OH of the growing RNA attacks the innermost phosphate of an incoming ribonucleotide triphosphate, ATP, UTP, GTP or CTP. Pyrophosphate leaves, and its breakdown into two phosphates makes the reaction strongly downhill. The template is read 3 prime to 5 prime, since the RNA is antiparallel to it."},
{q:"RNA polymerase also unwinds the DNA. How does it do that without a separate helicase?",
 a:"RNA polymerase opens a small bubble of DNA itself, roughly a dozen or so base pairs, and moves it along the gene. Behind it, the DNA zips back up, and the new RNA peels away. So only a short stretch of RNA is paired with DNA at any moment. Copying a whole chromosome needs helicase. Copying one gene only needs a moving bubble."},
{q:"Eukaryotes have three main RNA polymerases. Why divide the work?",
 a:"Each makes different kinds of RNA. RNA polymerase I makes most ribosomal RNA. RNA polymerase II makes messenger RNA and some small RNAs. RNA polymerase III makes transfer RNA and a small ribosomal RNA. Separate enzymes let the cell control each kind of RNA separately. Bacteria use just one RNA polymerase for all of them."},
{q:"In eukaryotes, the first RNA copy isn't ready to use. What three changes are made before it leaves the nucleus?",
 a:"First, a modified G nucleotide, the 5 prime cap, is added to the front end. Second, introns are cut out and exons joined by the spliceosome, a machine made of RNA and protein. Third, a long string of A nucleotides, the poly A tail, is added to the 3 prime end. The cap and tail protect the mRNA from enzymes that chew RNA from the ends and help ribosomes recognize it."},
{q:"Bacteria have no nucleus. How does that change the timing of transcription and translation?",
 a:"In bacteria, ribosomes can start translating an mRNA while it's still being made. There's no nuclear membrane in the way. In eukaryotes the RNA must be processed and moved out of the nucleus first. Separation in space gives eukaryotes time to edit, but it also makes the process slower."},

{h:"Predicting new cases"},
{q:"The death cap mushroom contains alpha amanitin, which blocks RNA polymerase II. Why is the liver hit especially hard?",
 a:"Blocking RNA polymerase II stops new mRNA, so cells can't replace their proteins. The toxin is absorbed from the gut and reaches the liver first, and liver cells take it up readily, so they're exposed to high amounts. Without new mRNA, liver cells die. This is one reason death cap poisoning can cause liver failure."},
{q:"Rifampin, an antibiotic used for tuberculosis, blocks bacterial RNA polymerase. Why doesn't it shut down our own transcription?",
 a:"Because bacterial RNA polymerase differs in structure from our RNA polymerases, and rifampin binds the bacterial enzyme specifically. Structure begets function, and here it begets selectivity too. Bacteria can become resistant when a mutation changes the drug's binding pocket."},
{q:"A cell has a mutation in the sequence that marks where an intron should be cut. Predict the mRNA and the protein.",
 a:"The intron may stay in the mRNA, or an exon may be skipped. If an intron is kept, its extra bases often shift the reading frame or contain a stop codon, so the protein is shortened or nonfunctional. This is a common way that gene mutations cause disease even when the exons themselves are normal."},
{q:"RNA polymerase makes more errors than DNA polymerase. Why can the cell tolerate that?",
 a:"Because RNA is a temporary copy. A mistake in one mRNA affects only the proteins made from that one molecule, and it isn't passed to daughter cells. A mistake in DNA is permanent and inherited. RNA polymerase does have some proofreading, but less is needed. The cost of an error determines how much the cell spends on accuracy."},

{h:"MCAT level"},
{mcat:{passage:"Researchers compared three versions of a gene placed into cultured human cells. Version 1 had a normal promoter and normal gene sequence. Version 2 had a deleted TATA box. Version 3 had a normal promoter but an enhancer several thousand base pairs upstream deleted. Version 1 made the most mRNA. Version 2 made almost none. Version 3 made some, but less than Version 1. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why did Version 2 make almost no mRNA?",
  choices:["A. Without the TATA box, general transcription factors and RNA polymerase II cannot assemble properly","B. The gene had no exons","C. RNA polymerase needed a primer","D. The mRNA was not capped"],
  a:"A. The TATA box helps position the machinery that starts transcription. B is wrong because only the promoter was changed. C is wrong because RNA polymerase doesn't need a primer. D describes processing after transcription, which can't be the cause if transcription never starts."},
 {q:"How could an enhancer thousands of base pairs away affect transcription?",
  choices:["A. DNA loops so that proteins bound at the enhancer contact the promoter","B. RNA polymerase starts transcription at the enhancer","C. The enhancer encodes a protein","D. The enhancer is spliced into the mRNA"],
  a:"A. Looping brings distant proteins close to the promoter, where they help recruit RNA polymerase. B, C and D confuse an enhancer with a gene."},
 {q:"Which statement best explains why Version 3 still made some mRNA?",
  choices:["A. The promoter alone supports a basic level of transcription","B. Enhancers can be upstream or downstream of a gene","C. RNA polymerase II makes mRNA","D. Enhancers are always required"],
  a:"A. A promoter can start transcription at a low level, and enhancers increase it. B is the trap: true, but it doesn't explain why some mRNA was still made. C is true but doesn't explain the difference between versions. D contradicts the data."},
 {q:"Discrete question. A DNA template strand reads 3 prime TACGGT 5 prime. What RNA is made, written 5 prime to 3 prime?",
  choices:[],
  a:"5 prime AUGCCA 3 prime. Pair each base, using U for A: T gives A, A gives U, C gives G, G gives C, G gives C, T gives A. Because the template is written 3 prime to 5 prime, the RNA reads 5 prime to 3 prime directly from left to right. Notice it starts with AUG, the start codon."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how DNA makes RNA.",
 a:"The cell copies one gene at a time into RNA, which acts as a disposable working copy of the recipe. RNA polymerase binds a promoter at the start of the gene, opens a small bubble in the DNA, and uses one strand as a pattern. It strings together matching RNA nucleotides, using U where DNA would have T, building in the 5 prime to 3 prime direction. In eukaryotes the RNA then gets a cap, a tail, and has its introns cut out before it leaves the nucleus. Because RNA is temporary, the cell can make many copies when it needs a protein and stop when it doesn't."},
{p:"<b>Notice what we did.</b> We compared transcription with something we already knew, DNA replication, and asked what had to be different. Most of the details are answers to that one comparison."}
]};
