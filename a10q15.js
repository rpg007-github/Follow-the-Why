window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q15 = {
title: "Why do humans and yeast share so many enzymes?",
blocks: [
{p:"Baker's yeast is a single cell that makes bread rise and beer bubble. You are trillions of cells that write essays and run marathons. Yet if you lined up your glycolysis enzymes next to yeast's, you'd see the same ten steps, the same intermediates and many of the same amino acids in the active sites. Why would two such different organisms run on so much of the same machinery? The answer says something deep about how life works and why yeast is in so many research labs."},

{h:"Fundamentals"},
{q:"What's the simplest explanation for two organisms having nearly the same enzyme?",
 a:"They inherited it from a common ancestor. Humans and yeast are both eukaryotes, cells with a nucleus, and they share an ancestor that lived very long ago. That ancestor already had these enzymes, and both lineages kept copies of the genes. Genes that come from a shared ancestor are called homologs. The common wrong answer is that yeast and humans each invented the same enzyme separately. That can happen for a simple trait, but not for whole matched sets of complex proteins."},
{q:"Over all that time, mutations kept happening. Why didn't these enzymes change beyond recognition?",
 a:"Because most changes to an essential enzyme make it worse, and an organism with a broken glycolysis enzyme tends not to survive or reproduce. Natural selection keeps removing those changes. That's called purifying selection. So the important parts of the enzyme stay the same, while parts that don't matter much are free to drift. Conserved means kept, and things are kept because changing them costs too much."},
{q:"Which parts of an enzyme are most conserved?",
 a:"The active site and the residues that hold the overall fold together. Structure begets function: the active site has to bind the same substrate and stabilize the same transition state, so its amino acids are under tight constraint. Loops on the surface, far from the action, often vary a lot. Compare a human enzyme with the yeast version and the identical stretches usually point you right to the parts that do the chemistry."},
{q:"Is it only enzymes? What else do humans and yeast share?",
 a:"A great deal of core cell machinery: ribosomes, the proteins that copy and repair DNA, the motor proteins and cytoskeleton, the system that tags proteins for destruction and the machinery that runs the cell cycle. Anything every eukaryotic cell must do tends to be done by related proteins. What's different tends to be what makes a big multicellular animal: nerves, immune cells, hormones and the signals that coordinate tissues."},
{q:"Does sharing an enzyme mean sharing the same gene sequence?",
 a:"Not exactly. Because the genetic code has more than one codon for most amino acids, DNA sequences drift faster than protein sequences, and protein sequences drift faster than the folded shape. So over long times, shape is the most conserved, then protein sequence, then DNA sequence. Two enzymes can look quite different on paper and still fold into nearly the same structure."},

{p:"So shared ancestry gives the parts, and selection keeps them. Now let's connect that to metabolism you know and to labs that put it to work."},

{h:"Connecting the courses"},
{q:"Yeast and your muscle both face the same problem when oxygen runs out. What is the problem?",
 a:"Glycolysis needs NAD+ to accept electrons at the glyceraldehyde 3 phosphate step. Without oxygen, NADH can't hand its electrons to the electron transport chain, so NAD+ runs out and glycolysis would stop. Both cells have to find another place to unload the electrons from NADH. Same problem, because the same pathway came from the same ancestor."},
{q:"Yeast solves it by making ethanol, and your muscle makes lactate. Follow the electrons in each.",
 a:"In yeast, pyruvate first loses a carbon as carbon dioxide to become acetaldehyde. Then NADH hands a hydride, a proton with two electrons, to acetaldehyde, which becomes ethanol. In muscle, NADH hands its hydride straight to pyruvate, which becomes lactate. In both, NADH loses electrons, a small organic molecule catches them, and they end up in a waste product that leaves the cell. When hydrogen moves, count the electrons: a hydride carries two. Different endings on a shared pathway."},
{q:"In a classic experiment, researchers took a yeast strain whose cell cycle gene was broken, so it couldn't divide properly, and gave it a human gene. The yeast divided normally again. What does that tell you?",
 a:"That the human protein can do the yeast protein's job inside a yeast cell. That kind of rescue is called complementation. It was done with the gene for the cell cycle enzyme now called CDK1, and it helped show that the machinery controlling cell division is shared from yeast to humans, work recognized with a Nobel Prize in 2001. Since then, many human genes have been shown to rescue the matching yeast mutants, though not all can."},
{q:"Why is yeast such a useful model for human biology, compared with a bacterium?",
 a:"Yeast is a eukaryote, so it has a nucleus, mitochondria, an endoplasmic reticulum and a Golgi, and it divides using the same cell cycle machinery you do. Bacteria lack all of those. Yet yeast grows fast, is cheap and is easy to modify genetically. Much of what we know about protein secretion, autophagy and the cell cycle came first from yeast."},
{q:"Yeast and humans both have mitochondria. Where did those come from?",
 a:"From an ancient bacterium taken up by an ancestral cell, the endosymbiotic theory you met in Biology I. Mitochondria still have their own small circular DNA and bacteria like ribosomes. Because that event happened before yeast and animals split, both inherited mitochondria and the Krebs cycle and electron transport chain inside them."},

{h:"Predicting new cases"},
{q:"Antibiotics like penicillin target bacterial cell walls and barely touch your cells. Why is it much harder to find drugs that kill fungi without hurting you?",
 a:"Because fungi are eukaryotes and share so much of your machinery. A drug that blocks a fungal ribosome or a fungal enzyme is likely to hit yours too. Antifungal drugs exploit the few big differences. Fungal membranes use a sterol called ergosterol instead of cholesterol, and azole antifungals block an enzyme in ergosterol synthesis. Even so, the human enzymes in the same family can be affected, which is part of why these drugs interact with other medicines."},
{q:"A patient has a missense mutation, one changed amino acid, in an enzyme. In one case it's at a position identical in humans, yeast and bacteria. In another, it's at a position that varies widely. Which is more likely to cause disease?",
 a:"The one at the position identical in all three. If evolution kept the same amino acid for billions of years, changing it probably damages function. A position that varies among species tolerates change. Clinical geneticists use exactly this reasoning, conservation across species, as one piece of evidence when judging whether a variant is harmful."},
{q:"Predict which kind of human gene is least likely to have a yeast counterpart.",
 a:"Genes for things only multicellular animals do, such as antibodies, the receptors that let cells stick together into tissues, or the hormones that coordinate organs. Yeast never needed them. Genes for things every eukaryotic cell does, like copying DNA or making ATP, are the most likely to have yeast counterparts."},
{q:"Human disease genes for some inherited mitochondrial disorders have yeast counterparts. How could yeast help study them?",
 a:"Researchers can put the matching mutation into the yeast gene and see whether the yeast can still grow on fuels that require mitochondria. If the mutation breaks growth, it likely damages function. Then they can screen for compounds or second mutations that restore growth. Yeast can't show you a patient's symptoms, which is where the model stops working, but it can test whether a protein still does its basic chemistry."},

{h:"MCAT level"},
{mcat:{passage:"A yeast strain lacks a working gene for an enzyme in the pathway that makes pyrimidine nucleotides, the building blocks of RNA and DNA that include uracil. It can't grow unless uracil is added to its food. Humans make pyrimidines by the same basic pathway. Researchers give separate groups of this strain one of three genes: the normal yeast gene, the matching human gene, or the human gene with a single change in a residue that is identical across many species. On food without uracil, yeast with the yeast gene grow well, yeast with the normal human gene grow, and yeast with the changed human gene don't grow. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains why the normal human gene restores growth?",
  choices:["A. The human enzyme catalyzes the same reaction in yeast","B. The human gene supplies histidine directly","C. Yeast copies the human gene into its own sequence","D. Humans and yeast have identical genomes"],
  a:"A. Complementation shows the human enzyme can do the missing step. B is wrong because genes code for proteins, and the enzyme still has to make the nucleotide. D is false: the genomes are very different, which is why complementation of a single gene is meaningful."},
 {q:"Why might changing one conserved residue stop growth?",
  choices:["A. The residue is likely important for binding or catalysis","B. Any single change in any protein destroys it","C. The change makes the gene too long","D. The yeast rejects human proteins"],
  a:"A. Conservation across many species suggests the residue is under tight constraint. B is too strong: many single changes are harmless, especially at variable positions. D is ruled out by the normal human gene working."},
 {q:"Which statement best explains why humans and yeast share this enzyme?",
  choices:["A. Both inherited the gene from a common ancestor, and selection preserved its function","B. The yeast strain can't grow without uracil","C. Humans must get all their pyrimidines from food","D. The enzyme evolved separately in each lineage"],
  a:"A. Shared ancestry plus purifying selection explains the similarity. B is true but doesn't answer the question: it describes the broken strain, not why the two species share the enzyme. C is false, since the passage says humans make pyrimidines by the same pathway. D is unlikely for a whole matched enzyme that works in both species."},
 {q:"Discrete question. Two enzymes, one human and one yeast, are 50 percent identical in amino acid sequence across 300 residues. Most of the identical residues cluster in a few regions. Where would you predict the active site is, and why?",
  choices:[],
  a:"In or near the clustered identical regions. Residues that bind substrate and do the chemistry are under the strongest constraint, so they stay the same across lineages, while surface residues drift. About 150 residues match, and if they gather in a few stretches, those stretches are the best first guess for the active site, which you could then test by changing one residue and measuring activity."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why humans and yeast share so many enzymes.",
 a:"Humans and yeast both descend from an ancient single celled ancestor that already had a nucleus, mitochondria and the basic enzymes for things like breaking down sugar. Both lineages inherited those genes. Over time, any change that broke an essential enzyme tended to kill the cell, so the important parts stayed the same. That's why a human gene can sometimes fix a yeast cell missing its own version. It's also why yeast is so useful for studying human cells, and why drugs against fungi are harder to make than drugs against bacteria."},
{p:"<b>Notice what we did.</b> We asked why something didn't change, which is just as revealing as asking why something did. When a feature stays the same for a very long time, look for the constraint that keeps it there."}
]};
