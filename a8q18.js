window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q18 = {
title: "What is epigenetics?",
blocks: [
{p:"Identical twins start with the same DNA. Yet as they age, they can differ in which diseases they get, and when. A liver cell divides and makes more liver cells, never neurons, even though both carry the same genes. Something besides the DNA sequence is being remembered and passed along. That something is called epigenetics, and it's one of the most talked about and most misunderstood words in biology. So let's pin down what it actually means."},

{h:"Fundamentals"},
{q:"In plain words, what is epigenetics?",
 a:"Changes in which genes are used that can be passed on when a cell divides, without any change in the DNA sequence itself. Epi means on top of. Think of the genome as a book and epigenetic marks as sticky notes and paper clips that say read this chapter, skip that one. Copy the book with its notes and the new copy is read the same way."},
{q:"What are the main kinds of epigenetic marks?",
 a:"Two big ones. First, DNA methylation: a methyl group, one carbon with three hydrogens, is attached to a cytosine, usually where a C is followed by a G. Second, chemical tags on histones, the proteins DNA wraps around, such as acetyl groups or methyl groups added to their lysines. Both change how easily a gene can be read."},
{q:"What does DNA methylation usually do to a gene?",
 a:"When methylation is heavy in a gene's promoter, it usually silences the gene. The methyl groups can block some transcription factors from binding, and they attract proteins that pack the DNA tightly. Tightly packed DNA is hard for RNA polymerase to reach, so the gene stays off."},
{q:"How does a methylation pattern survive cell division?",
 a:"DNA replication is semiconservative: each new double helix has one old strand and one new strand. Right after copying, the old strand still has its methyl groups and the new strand doesn't. An enzyme called DNMT1 recognizes this half methylated DNA and adds methyl groups to the new strand opposite the methylated ones. The pattern is copied along with the sequence. That's what makes it heritable through divisions."},
{q:"Is an epigenetic mark permanent?",
 a:"No, and that's the point. Marks can be added and removed by enzymes. That makes epigenetics a way to lock in decisions, like what kind of cell to be, while still allowing changes when needed. Most marks are wiped and reset in the early embryo and in the cells that become eggs and sperm, which is one reason it's hard for marks to pass between generations."},

{h:"Connecting the courses"},
{p:"Okay, here's where Organic Chemistry earns its keep. Why should sticking a small group on a histone change anything about a gene?"},
{q:"Histones are rich in lysine. What charge does a lysine side chain carry, and why does that matter for DNA?",
 a:"Lysine ends in an amine group that is protonated at body pH, so it carries a positive charge. DNA's phosphate backbone is negative. Opposite charges attract, so lysine rich histones hold DNA tightly. It's an ionic interaction, one of the noncovalent forces from General Chemistry."},
{q:"Adding an acetyl group to a lysine tends to turn genes on. Reason out why.",
 a:"Acetylation converts the lysine's amine into an amide. An amide nitrogen isn't basic, so it doesn't pick up a proton, and the positive charge is gone. With less positive charge, histones grip the negative DNA less tightly, so the chromatin loosens. Acetylated lysines are also recognized by proteins that help turn on transcription. The enzymes that add acetyl groups are called HATs, and the enzymes that remove them are called HDACs."},
{q:"Is histone methylation also a switch for turning genes on?",
 a:"It depends on which lysine is methylated. Unlike acetylation, methylation doesn't remove lysine's positive charge, so it works mainly by being recognized by other proteins. Methylation at some lysines marks active genes, and at others it marks silent ones. That's honest complexity: the same chemical change can mean opposite things depending on where it sits."},
{q:"Why is a female cat with orange and black patches, a calico, a living example of epigenetics?",
 a:"In female mammals, one X chromosome in each cell is shut down early in development, in a process called X inactivation. In cats, a coat color gene sits on the X, with one version for orange and one for black. Each early cell picks an X at random to silence, and every cell descended from it keeps that choice. Patches of orange and black fur are clones of cells that made different choices. Same DNA, different pattern, inherited through divisions."},

{q:"Where in the cell does all this happen, and why there?",
 a:"In the nucleus, on chromatin, because that's where the DNA and histones are and where transcription happens. The marks are placed right on the material being read. It makes sense to put the controls on the book itself rather than somewhere else in the cell."},

{h:"Predicting new cases"},
{q:"In some cancers, the promoter of a tumor suppressor gene becomes heavily methylated. Predict the effect, and how a drug might reverse it.",
 a:"Heavy methylation silences the gene, so the brake on cell division is lost, the same result as a mutation, but with the DNA sequence unchanged. Drugs such as azacitidine and decitabine block DNA methyltransferases. As cells divide without maintaining methylation, the marks fade and silenced genes can switch back on. They are used for certain blood cancers, such as myelodysplastic syndromes."},
{q:"Prader Willi syndrome and Angelman syndrome can both come from a deletion in the same region of chromosome 15. How can the same deletion cause two different diseases?",
 a:"Through imprinting, where some genes are marked based on which parent they came from, and only one parent's copy is used. In this region, some genes are active only on the copy from the father, and others only on the copy from the mother. Lose the father's copy and you lose the father's active genes, giving Prader Willi syndrome. Lose the mother's copy, giving Angelman syndrome. Same DNA missing, different epigenetic history."},
{q:"A study finds that people exposed to famine before birth have different methylation at some genes decades later. Can you conclude the famine caused their health problems through epigenetics?",
 a:"Not from that alone. It shows an association. Methylation differences can be a cause, a consequence or a side effect of something else, and different tissues have different patterns. In humans, evidence that marks pass from parents to grandchildren is limited and debated. The honest answer: environment can shape epigenetic marks, but proving those marks cause a disease takes more than finding them."},
{q:"Is epigenetic regulation found in bacteria and plants too?",
 a:"Yes, in different forms. Bacteria methylate their DNA, partly to tell their own DNA from invading viral DNA, which their restriction enzymes cut. Plants use DNA methylation and histone marks widely. A well studied case is vernalization in some plants, where weeks of winter cold silence a gene that blocks flowering, and that silencing is maintained as cells divide, so the plant flowers in spring."},

{h:"MCAT level"},
{mcat:{passage:"Cancer cells in culture had low expression of Gene T, a tumor suppressor. Sequencing showed the Gene T coding sequence and promoter were normal. The promoter was heavily methylated, and nearby histones had low acetylation. Cells treated with a DNA methyltransferase inhibitor for several divisions showed increased Gene T expression. Cells treated with an HDAC inhibitor alone showed a small increase. Cells treated with both showed the largest increase. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why did the methyltransferase inhibitor need several cell divisions to work?",
  choices:["A. The drug takes days to enter cells","B. Existing methyl marks are lost mainly as new unmethylated strands are made and not filled in","C. Gene T must mutate first","D. HDACs must be destroyed first"],
  a:"B. Blocking maintenance methylation means each new strand stays unmethylated, so methylation is diluted with each round of replication. C contradicts the fact that the sequence was normal. A and D are not supported."},
 {q:"What does the HDAC inhibitor do to histone lysines?",
  choices:["A. Adds methyl groups","B. Keeps acetyl groups on, reducing positive charge and loosening chromatin","C. Increases positive charge","D. Cuts the DNA near Gene T"],
  a:"B. HDACs remove acetyl groups. Blocking them keeps lysines acetylated and neutral, so DNA is held less tightly. C is the reverse of what happens."},
 {q:"Which conclusion is best supported by the combination result?",
  choices:["A. Gene T silencing involves both DNA methylation and histone deacetylation","B. Gene T is located on the X chromosome","C. Epigenetic marks are inherited through cell division","D. Tumor suppressor genes restrain cell division"],
  a:"A. The combination worked best, so both layers contribute. C and D are true statements, but they don't follow from this particular comparison. That's the true but doesn't answer the question trap. B has no support."},
 {q:"Discrete question. Male calico cats are rare. Using X inactivation, explain why, and what is usually true of a male calico.",
  choices:[],
  a:"Calico patches need two X chromosomes carrying different coat color versions, with one X silenced at random in each patch. A typical male has one X and one Y, so every cell uses the same X and he is either orange or black, not both. A male calico usually has two X chromosomes plus a Y, an unusual chromosome count, and such males are typically sterile."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what epigenetics is.",
 a:"Epigenetics is how cells mark which genes to use without changing the DNA letters themselves. The marks are small chemical tags, like methyl groups on DNA or acetyl groups on the proteins DNA wraps around, that loosen or tighten how accessible a gene is. When a cell divides, the marks get copied, so a liver cell keeps making liver cells. The marks can also change, which is why cancers sometimes silence protective genes and why some drugs try to switch them back on. It's like the same book with different sticky notes telling each reader which pages to skip."},
{p:"<b>Notice what we did.</b> We took the vague word epigenetics and asked two concrete questions: what chemical change is made, and how does it get copied? Charge on a lysine and semiconservative replication did most of the work."}
]};
