window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q08 = {
title: "Why is RNA less stable than DNA?",
blocks: [
{p:"Scientists have recovered DNA from bones tens of thousands of years old. Meanwhile, in a lab, an RNA sample can fall apart in an afternoon if you're careless. And the first mRNA vaccines had to be shipped frozen. Two molecules that look almost identical on paper, with very different lifespans. So what's the question you should be asking? Find the one difference in structure, and ask what it does. Structure begets function, and sometimes it begets fragility."},

{h:"Fundamentals"},
{q:"Take the two sugars apart. What is the one difference between ribose and deoxyribose?",
 a:"Ribose, in RNA, has an OH group on its 2 prime carbon. Deoxyribose, in DNA, has just a hydrogen there. Deoxy means \"missing an oxygen,\" and that's the missing oxygen. Everything else about the sugar is the same."},
{q:"Why would one extra OH matter so much?",
 a:"Because of where it sits. The 2 prime OH is right next to the 3 prime carbon, which is attached to the phosphate that links this nucleotide to the next one. So the RNA backbone carries a reactive group sitting right beside every one of its own links."},
{q:"What is the other big structural difference between most RNA and DNA?",
 a:"Most RNA is a single strand, while DNA is a double helix. In a double helix, the bases are tucked inside and the backbone is held in a regular, stiff shape. A single strand is more flexible and more exposed, so its bonds are easier for chemicals and enzymes to reach."},
{q:"Is an unstable RNA a design flaw?",
 a:"No, and that's the important idea. Most RNA in a cell is a temporary message. If mRNA lasted forever, the cell couldn't stop making a protein once it started. Because mRNA breaks down, the cell can change which proteins it makes in minutes to hours. DNA is the permanent archive, so it needs to be stable. RNA is the sticky note."},
{q:"Water always wins. What reaction eventually breaks both DNA and RNA backbones?",
 a:"Hydrolysis, adding water across a bond. Both backbones are thermodynamically unstable in water, meaning breaking them is downhill. What differs is how fast it happens. DNA's backbone hydrolyzes extremely slowly. RNA's goes much faster, because it carries its own helper."},

{h:"Connecting the courses"},
{q:"From Organic Chemistry: how does the 2 prime OH attack the backbone?",
 a:"The 2 prime oxygen, especially once it loses its proton, is a nucleophile, an electron rich group looking for something positive. The phosphorus next door is electron poor, because it's bonded to several electronegative oxygens. So the 2 prime oxygen attacks the phosphorus. The bond to the next nucleotide breaks, and the RNA is cut. What's left is a small ring, a 2 prime, 3 prime cyclic phosphate, on one piece and a free 5 prime OH on the other."},
{q:"Why is this attack so fast compared with water attacking DNA?",
 a:"Because the attacking group is attached to the same molecule and held right next to its target. An outside water molecule has to find the bond by chance and line up correctly. A built in nucleophile is always in position. That's the same reason reactions that form five or six membered rings happen readily in Organic Chemistry."},
{q:"From General Chemistry: why does RNA fall apart quickly in basic solution, but DNA doesn't?",
 a:"Base removes the proton from the 2 prime OH, turning it into a negatively charged oxygen, a much stronger nucleophile. So RNA's self cutting speeds up a lot. DNA has no 2 prime OH, so base doesn't trigger that reaction. Biochemists actually use this difference: treating a sample with base destroys the RNA and leaves the DNA."},
{q:"The enzymes that cut RNA, called ribonucleases, are everywhere, even on your skin. How do some of them use the same chemistry?",
 a:"A well studied one, ribonuclease A, uses two histidine side chains. One pulls the proton off the 2 prime OH, making it a better nucleophile. The other donates a proton to help the leaving group go. So the enzyme speeds up the exact reaction RNA is already prone to. That's why labs working with RNA wear gloves and use special RNase free supplies."},
{q:"What protects mRNA inside the cell?",
 a:"In eukaryotes, the 5 prime cap and the 3 prime poly A tail block enzymes that chew RNA from the ends. Proteins bound to the mRNA also shield it. As the poly A tail gets shortened over time, the mRNA becomes more vulnerable and is eventually degraded. So the tail works a bit like a timer."},

{h:"Predicting new cases"},
{q:"mRNA vaccines use a modified nucleoside, N1 methylpseudouridine, in place of uridine, and wrap the mRNA in lipid nanoparticles. Why both?",
 a:"Two different problems. The modified nucleoside reduces how strongly the body's immune sensors react to the RNA as if it were a virus, and helps more protein get made from it. The lipid nanoparticle, a small bubble of fat like molecules, protects the RNA from ribonucleases and helps it enter cells. Neither change removes the 2 prime OH, which is why cold storage was still needed for early versions."},
{q:"A researcher makes a short RNA where the 2 prime OH of every nucleotide is replaced with a methoxy group, OCH<sub>3</sub>. Predict its stability.",
 a:"It becomes much more stable. The oxygen is still there, but it has no proton to lose and can't easily act as the attacking nucleophile, so self cutting is blocked. Chemists use this kind of modification, called 2 prime O methyl, in some research tools and RNA based drugs. Cells also put this mark on certain natural RNAs."},
{q:"Why is DNA, not RNA, the molecule used to store the genome in all cellular life?",
 a:"Because the genome must last the whole life of the cell and be passed on accurately. DNA's missing 2 prime OH makes its backbone far more resistant to breaking. Add the double helix, which buries the bases, and the use of thymine, which lets repair enzymes detect damaged cytosine, and DNA is built for permanence. Some viruses do use RNA genomes, and they tend to mutate fast."},
{q:"If RNA is so fragile, why do many scientists think early life used RNA before DNA?",
 a:"Because RNA can do two jobs: store information and act as a catalyst. RNA enzymes, called ribozymes, exist today. The part of the ribosome that forms peptide bonds is made of RNA. So RNA could have been both the gene and the enzyme. This is the RNA world idea. Be honest: it's a strongly supported hypothesis, not a settled fact, and the details of how it happened are still debated."},

{h:"MCAT level"},
{mcat:{passage:"Three nucleic acid samples were incubated at pH 7 and at pH 11. Sample 1 was double stranded DNA. Sample 2 was single stranded RNA. Sample 3 was single stranded RNA in which every 2 prime OH was replaced by a hydrogen. At pH 11, Sample 2 broke into small fragments, while Samples 1 and 3 remained largely intact. At pH 7, all three remained largely intact over the same time. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains the breakdown of Sample 2 at pH 11?",
  choices:["A. Base removes the proton from the 2 prime OH, which then attacks the neighboring phosphate","B. Base breaks the hydrogen bonds between strands","C. Uracil is unstable in base","D. Base removes the phosphate groups"],
  a:"A. The negatively charged 2 prime oxygen is a strong nucleophile and cuts the backbone. B is wrong because Sample 2 is single stranded, so there are no strand pairs to separate, and separation wouldn't fragment the chain anyway. C is not supported. D is not what the reaction does."},
 {q:"What does Sample 3 show?",
  choices:["A. The 2 prime OH is required for the breakdown","B. Single stranded nucleic acids are always stable","C. Uracil protects RNA","D. Hydrogen bonds hold RNA together"],
  a:"A. Removing only the 2 prime OH prevented breakdown, so that group is responsible. B is contradicted by Sample 2. C and D have no support in the design."},
 {q:"A student concludes that Sample 1 survived because it was double stranded. Which response is best?",
  choices:["A. Sample 3 was single stranded and also survived, so the lack of a 2 prime OH is enough to explain it","B. DNA uses thymine instead of uracil","C. Correct, because DNA is a double helix","D. DNA is found in the nucleus"],
  a:"A. Sample 3 controls for strand number. B is the trap: true, but the bases weren't tested and don't explain survival in base. C repeats the unsupported claim. D is true but irrelevant to a test tube."},
 {q:"Discrete question. In the self cutting reaction of RNA, identify the nucleophile, the electrophile, and what kind of bond breaks.",
  choices:[],
  a:"The nucleophile is the 2 prime oxygen of ribose, which is electron rich. The electrophile is the phosphorus of the neighboring phosphate, which is electron poor because it's bonded to several electronegative oxygens. The bond that breaks is the phosphodiester bond to the 5 prime oxygen of the next nucleotide, leaving a 2 prime, 3 prime cyclic phosphate on one fragment and a 5 prime OH on the other."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why RNA is less stable than DNA.",
 a:"RNA's sugar has one extra OH group, on the 2 prime carbon, that DNA's sugar lacks. That OH sits right next to the link that joins each nucleotide to the next. It can attack that link and cut the chain, and this happens much faster in basic conditions or with the help of enzymes that cut RNA. DNA, missing that OH and wrapped in a double helix, lasts far longer. That fragility suits RNA's job as a temporary message, while DNA's stability suits its job as the permanent archive."},
{p:"<b>Notice what we did.</b> We found the one structural difference between two similar molecules and asked what it could attack. A single OH in the wrong place explains a lab precaution, a vaccine design and why genomes are made of DNA."}
]};
