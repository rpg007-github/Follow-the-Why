window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q14 = {
title: "How do cells repair DNA?",
blocks: [
{p:"Each of your cells takes thousands of hits to its DNA every single day: bases knocked off by water, letters changed by oxygen radicals, mistakes left by copying. If even a small fraction stuck, you'd be riddled with mutations by lunchtime. Yet most of your cells keep a nearly perfect genome for decades. So the question to ask is: how can a cell fix a mistake if it doesn't know what the right answer was?"},

{h:"Fundamentals"},
{q:"What's the single most important feature of DNA that makes repair possible?",
 a:"It's double stranded. Each strand is a complementary copy of the other, so if one strand is damaged, the other still carries the correct information. A pairs with T and G pairs with C. Cut out the bad stretch, read the good strand, and fill it back in. The backup copy is built right into the molecule."},
{q:"Where's the first line of defense against copying mistakes?",
 a:"DNA polymerase itself. As it adds bases, it checks whether each new base pairs correctly. If it puts in the wrong one, the mismatched base doesn't fit well, and the polymerase backs up, chops it off with a built in exonuclease that works in the 3' to 5' direction, and tries again. That's proofreading. It catches most errors as they happen."},
{q:"Proofreading isn't perfect. What catches the mistakes it misses?",
 a:"Mismatch repair. Proteins scan newly copied DNA for base pairs that don't fit, like a G across from a T. They cut out a stretch of the new strand containing the error, and polymerase fills it back in using the old strand as the guide. Proofreading plus mismatch repair makes copying astonishingly accurate."},
{q:"Here's the hard part of mismatch repair. A G is across from a T. Which one is wrong?",
 a:"The cell has to know which strand is new, because the new strand holds the mistake. In E. coli, the old strand carries methyl groups on certain adenines, and the newly made strand hasn't been methylated yet. So the repair proteins cut the unmethylated strand. Human cells use a different signal, related to breaks that naturally exist in the newly made strand. Without a way to tell old from new, the cell would fix the wrong base half the time and lock in the mutation."},
{q:"What does the cell do with a single damaged base, like a cytosine that lost its amine group and became uracil?",
 a:"Base excision repair. An enzyme called a glycosylase recognizes the wrong base and clips it off the sugar, leaving a gap with no base. Other enzymes cut the backbone at that spot, polymerase puts in the right base, and ligase seals the strand. One bad letter, one small patch."},

{h:"Connecting the courses"},
{p:"Okay, here's a question that looks unrelated but isn't. RNA uses uracil. DNA uses thymine. Why the difference?"},
{q:"Why does DNA use thymine instead of uracil? Use what you know about deamination.",
 a:"Cytosine slowly loses its amine group in water and turns into uracil. Water always wins. If uracil were a normal DNA base, the cell couldn't tell a real uracil from a damaged cytosine. Thymine is uracil with a methyl group added. Because DNA uses thymine, any uracil in DNA is clearly damage, and the glycosylase can remove it with confidence. A tiny methyl group makes the genome repairable."},
{q:"UV makes thymine dimers, which are bulky and bend the helix. Why can't base excision repair handle them?",
 a:"Glycosylases recognize particular small changes to a single base. A dimer spans two bases and distorts the helix shape. For bulky, distorting damage the cell uses nucleotide excision repair. Proteins detect the distortion, not the specific chemistry, then cut the damaged strand on both sides and remove a short stretch of roughly two dozen to thirty nucleotides. Polymerase fills the gap from the good strand. It's a general tool for anything that warps the helix."},
{q:"What's the worst kind of DNA damage, and why?",
 a:"A double strand break, where both strands are cut at the same spot. Now there's no intact partner strand right there to copy from. The chromosome is in two pieces, and if it isn't fixed the cell can lose a chunk of a chromosome or join the wrong ends together. X rays and some cancer drugs cause these breaks."},
{q:"Cells repair double strand breaks two main ways. What are they, and when is each used?",
 a:"Nonhomologous end joining just glues the two broken ends back together. It's fast and works anytime, but it often loses or adds a few bases at the joint, so it can leave a mutation. Homologous recombination uses an identical copy, the sister chromatid made during DNA replication, as a template, so it's accurate. That copy exists only after the DNA has been replicated, in S and G2 phase. Before that, the cell relies more on end joining."},

{q:"Repair costs energy. Where does it come from?",
 a:"Mostly from the nucleotides themselves and from ATP. Polymerase pays for each new base by breaking off two phosphates from the incoming nucleotide, and ligase uses ATP in many organisms to seal the last gap. Many repair proteins also burn ATP to move along DNA or change shape. Accuracy is not free, but it's far cheaper than a cell full of mutations."},

{h:"Predicting new cases"},
{q:"Lynch syndrome is caused by inherited defects in mismatch repair genes. Predict what happens.",
 a:"Copying errors that proofreading misses stay in the DNA, so mutations pile up with every cell division. Tissues that divide a lot, like the lining of the colon, accumulate mutations fastest. People with Lynch syndrome have a much higher lifetime risk of colon cancer and some other cancers, such as cancer of the uterine lining. Screening starts earlier for them for that reason."},
{q:"BRCA1 and BRCA2 help carry out homologous recombination. Why does losing them raise the risk of breast and ovarian cancer?",
 a:"Without accurate repair of double strand breaks, cells fall back on error prone end joining or don't repair the break at all. Chromosomes get scrambled, pieces get lost, and mutations build up in genes that control cell growth. Over time that greatly raises cancer risk. Notice that BRCA genes don't cause cancer directly. They protect the genome, and losing that protection lets other mutations accumulate."},
{q:"Drugs called PARP inhibitors block a protein used to fix single strand breaks. They kill BRCA deficient cancer cells but spare most normal cells. Why?",
 a:"When PARP is blocked, unrepaired single strand breaks turn into double strand breaks as the DNA is replicated. Normal cells fix those with homologous recombination. Cancer cells that lost BRCA can't, so the breaks pile up and the cells die. Knocking out either pathway alone is survivable, but knocking out both is lethal. That idea, called synthetic lethality, is the basis of drugs such as olaparib."},
{q:"A neuron never divides again. Does it still need DNA repair?",
 a:"Yes, maybe even more so, since it has to last a lifetime. Neurons use lots of oxygen and so face constant oxidative damage, and damage in actively read genes blocks transcription even without division. They rely on base excision repair and nucleotide excision repair. Without a sister chromatid, they can't use homologous recombination for double strand breaks. Defects in DNA repair are linked to several neurological diseases."},

{h:"MCAT level"},
{mcat:{passage:"Three cell lines were treated with agents that cause different kinds of DNA damage. Line 1 lacks a uracil glycosylase. Line 2 lacks a protein needed for nucleotide excision repair. Line 3 lacks BRCA2. Each line was exposed to UV light, to a chemical that causes cytosine deamination, or to X rays. Survival was compared with normal cells. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which line would be most sensitive to UV light?",
  choices:["A. Line 1","B. Line 2","C. Line 3","D. All three equally"],
  a:"B. UV makes pyrimidine dimers, bulky lesions removed by nucleotide excision repair. A is tempting, since UV can lead to deaminated cytosine within dimers, but the main lesion needs excision of a stretch, not one base. C is less likely, since BRCA2 deals mainly with double strand breaks."},
 {q:"Which line would be most sensitive to X rays?",
  choices:["A. Line 1","B. Line 2","C. Line 3","D. None, X rays cause no DNA damage"],
  a:"C. X rays cause double strand breaks, and BRCA2 is needed for accurate repair of those by homologous recombination. D is false. A and B handle single base and bulky damage, not breaks through both strands."},
 {q:"Line 1 cells survive the deaminating chemical but accumulate many mutations. Which statement best explains the mutations?",
  choices:["A. Uracil left in DNA pairs with adenine when the DNA is copied, converting a G to C pair into an A to T pair","B. DNA uses thymine rather than uracil","C. Deamination is caused by water","D. Line 1 cannot proofread"],
  a:"A. Unremoved uracil pairs like thymine, with adenine, so after replication the original G to C pair becomes A to T. B and C are both true statements, but neither explains how the mutation arises. That's the true but doesn't answer the question trap. D isn't supported, since the line lacks a glycosylase, not a proofreading activity."},
 {q:"Discrete question. When 5 methylcytosine loses its amine group, it becomes thymine, not uracil. Why are such sites hot spots for mutation?",
  choices:[],
  a:"The result is a T across from a G. Thymine is a normal DNA base, so no glycosylase removes it as foreign, unlike uracil. The cell has to resolve a T to G mismatch without an obvious answer, and if the DNA is copied first, one daughter gets a permanent C to T change. That's why methylated cytosines next to guanines are among the most frequently mutated sites in the human genome."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how cells repair DNA.",
 a:"DNA has two matching strands, so if one is damaged, the other still holds the correct sequence. Cells use that backup: they cut out the damaged piece and rebuild it by reading the good strand. Different tools handle different damage, from single wrong letters to bulky kinks from sunlight. When both strands break, the cell either glues the ends back, which is quick but sloppy, or copies from an identical chromosome, which is accurate. When repair genes fail, as in BRCA or Lynch syndrome, mutations pile up and cancer risk rises."},
{p:"<b>Notice what we did.</b> We asked how you can fix an error without knowing the right answer, and the answer was the second strand. Every repair pathway is a different way of finding and using that backup copy."}
]};
