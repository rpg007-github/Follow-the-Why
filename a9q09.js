window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q09 = {
title: "What is an oncogene?",
blocks: [
{p:"Here's something surprising. The genes that cause many cancers aren't foreign invaders. They're your own genes, the ones that normally tell your cells to grow when you heal a cut or grow as a child. A small change turns a helpful gene into a dangerous one. So what's the question you should be asking? It's this: what does the normal gene do, and what kind of change turns a useful signal into one that never stops?"},

{h:"Fundamentals"},
{q:"In plain words, what is an oncogene?",
 a:"A gene that drives cancer when it's too active. Before it's changed, the normal version is called a proto oncogene, and it does a useful job, usually helping cells grow or divide when they're supposed to. An oncogene is that same gene stuck in the on position."},
{q:"Is an oncogene a gain or a loss of function?",
 a:"A gain of function. The protein is more active, made in larger amounts, or active when it shouldn't be. Compare a tumor suppressor, where cancer comes from losing a brake. An oncogene is a gas pedal jammed down."},
{q:"How many mutated copies of an oncogene does a cell need to be affected?",
 a:"Usually one. The overactive protein sends its signal whether or not the normal copy is there, so the effect is dominant at the level of the cell. The common wrong answer is to treat oncogenes like tumor suppressors and say both copies must change."},
{q:"What kinds of proteins do proto oncogenes usually make?",
 a:"Pieces of the growth signaling chain: growth factors, their receptors, signal relay proteins like Ras, and transcription factors like Myc that turn on growth genes. Some also block cell death, like BCL2. Anywhere along the chain from the cell surface to the nucleus, a stuck on part can drive growth."},

{q:"If proto oncogenes can become dangerous, why does the body keep them at all?",
 a:"Because you can't live without them. Growth during development, wound healing, replacing blood and gut cells, and immune responses all need cells to divide on command. The danger isn't the gene; it's losing control over when it's on. Every useful accelerator in a car is also a hazard if it sticks."},

{p:"So the trick is to know the normal pathway. Once you do, an oncogene is just one link that refuses to turn off. Let's look at the ways that happens."},

{h:"Connecting the courses"},
{q:"Ras is a small G protein, on with GTP and off with GDP. Certain point mutations in Ras are among the most common in human cancer. What do they do?",
 a:"They stop Ras from cutting its GTP, mostly by blocking the help Ras normally gets to speed that step. So Ras stays loaded with GTP and stays on, sending growth signals constantly. One changed amino acid, one broken off switch. Structure begets function."},
{q:"A gene can become an oncogene without any change in its protein. How?",
 a:"By making too much of it. In gene amplification, a cell carries many extra copies of the gene, so it makes far more protein. HER2 amplification in some breast cancers is the classic example. The protein is normal; the amount isn't."},
{q:"In chronic myeloid leukemia, pieces of chromosomes 9 and 22 swap places, creating the Philadelphia chromosome. Why does that make an oncogene?",
 a:"The break joins part of a gene called BCR to part of a gene called ABL, which encodes a tyrosine kinase. The fused protein, BCR ABL, is a kinase that's always on, because the part that normally keeps ABL under control is gone. A new hybrid protein, built by a chromosome rearrangement, drives the cancer."},
{q:"In Burkitt lymphoma, a swap moves the MYC gene next to a region that drives antibody genes in B cells. Why is that dangerous even though MYC's sequence is unchanged?",
 a:"B cells make antibodies in huge amounts, so the regulatory DNA that drives antibody genes is very strong in those cells. Put MYC next to it and MYC is made at high levels all the time. MYC is a transcription factor that turns on growth genes, so the cells keep dividing. Location in the genome changed the amount, not the protein."},
{q:"The first oncogene was found in a virus that causes tumors in chickens. Where did the virus get it?",
 a:"From a host cell. The Rous sarcoma virus picked up a copy of a normal cellular gene, src, at some point in its history, and its version is altered so it's always active. That discovery showed that cancer genes are versions of our own genes, which changed how the field thought about cancer."},

{h:"Predicting new cases"},
{q:"Many melanomas carry a mutation in BRAF, the kinase just after Ras in the growth pathway, that makes it always active. Vemurafenib blocks the mutant BRAF. Would it help a melanoma driven by mutant Ras instead?",
 a:"Not reliably, and the drug can even cause trouble there. The drug was designed against the mutant form of BRAF. In cells where Ras is driving the signal, blocking BRAF can push the pathway through other routes, and drugs of this kind have even been seen to boost signaling in some of those cells. Match the drug to the mutation. That's why tumors are tested before treatment."},
{q:"If an oncogene is so powerful, why doesn't one oncogene alone usually turn a normal cell into cancer?",
 a:"Normal cells have defenses. A sudden strong growth signal can trigger p53 or a permanent arrest called senescence, which acts like an alarm. So a cell usually needs oncogene activation plus loss of tumor suppressors, often several changes, before it becomes cancer. Pedal and brakes both matter."},
{q:"Some tumors seem to depend heavily on a single oncogene, so blocking it causes the tumor to shrink sharply. Why would a cell with many mutations depend on one?",
 a:"Researchers call it oncogene addiction. The cell has rewired itself around that signal, so suddenly removing it collapses the system. It isn't fully understood why some tumors are so dependent and others aren't, which is an honest open question. It's the reason targeted drugs like imatinib work so well in chronic myeloid leukemia."},
{q:"BCL2 is overproduced in follicular lymphoma because of a chromosome swap. BCL2 doesn't make cells divide. Why is it still an oncogene?",
 a:"BCL2 blocks apoptosis. Cells that should die stay alive and keep accumulating mutations. An oncogene doesn't have to push division directly. It just has to give the cell an advantage it shouldn't have. A drug called venetoclax blocks BCL2 and is used in some blood cancers."},

{h:"MCAT level"},
{mcat:{passage:"Normal cells and cells expressing mutant Ras are grown without growth factor. Normal cells stop dividing. Mutant Ras cells keep dividing. When the mutant Ras gene is introduced into a cell line that lacks working p53 but still has both copies of the normal Ras gene, the cells keep dividing without growth factor. When the mutant Ras gene is introduced into freshly isolated normal cells with working p53, many of the cells stop dividing permanently instead. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why do cells keep dividing even though they still have two normal Ras genes?",
  choices:["A. Normal Ras is destroyed by mutant Ras","B. Mutant Ras acts dominantly, sending signals regardless of the normal copies","C. Mutant Ras makes growth factor","D. Normal Ras requires mutant Ras to work"],
  a:"B. A stuck on Ras sends growth signals whatever the normal copies do. That's what makes an oncogene dominant. A has no support. C isn't how Ras works; Ras relays signals inside the cell."},
 {q:"What best explains why many cells with working p53 stop dividing permanently after mutant Ras is added?",
  choices:["A. p53 repairs Ras","B. A strong, abnormal growth signal triggers a protective arrest that depends on tumor suppressors","C. Ras is a tumor suppressor","D. The cells ran out of GTP"],
  a:"B. Oncogene activation can trip alarms like p53, causing permanent arrest. That's why cancers usually need tumor suppressor loss too. C is backward, and D has no support."},
 {q:"A student says mutant Ras drives division \"because Ras binds GTP.\" Why is that incomplete?",
  choices:["A. Ras binds ATP","B. It's true, but normal Ras binds GTP too; the point is that mutant Ras can't hydrolyze it and stays on","C. Ras doesn't bind nucleotides","D. GTP blocks Ras"],
  a:"B. The statement is true but doesn't answer the question. Normal Ras also binds GTP. What's different is the broken off switch. A and C are false."},
 {q:"Discrete question. A tumor cell has 20 copies of the HER2 gene, compared with the normal 2. If each copy makes protein at the normal rate, how much more HER2 protein might you expect, and why could that drive growth even without extra growth factor?",
  choices:[],
  a:"Ten times as much, assuming equal output per copy, which is an approximation. With far more receptors packed into the membrane, they pair and activate each other more often, so the growth pathway runs even without much signal from outside. The protein is normal; the dose is the problem."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what an oncogene is.",
 a:"Your cells have normal genes that tell them to grow and divide when needed, like when you heal a cut. An oncogene is one of those genes after it's been changed so that it's stuck on. That can happen through a small mutation, extra copies of the gene, or a chromosome swap that makes a new hybrid protein. Only one changed copy is needed, because the stuck on signal doesn't care what the normal copy does. Drugs like imatinib work by blocking the stuck on protein."},
{p:"<b>Notice what we did.</b> We started from the normal pathway and asked how each link could get stuck on. Point mutation, extra copies and chromosome swaps all led to the same place: a signal that won't stop."}
]};
