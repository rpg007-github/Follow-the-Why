window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q11 = {
title: "If every cell has the same DNA, why are cells different?",
blocks: [
{p:"Here's something that should bother you. A neuron in your brain and a cell lining your gut came from the same fertilized egg. They carry the same genome, the same roughly 20,000 protein coding genes. Yet one fires electrical signals for decades and the other absorbs nutrients and gets replaced within days. If the instructions are identical, how can the products be so different? Let's take that apart, because the answer is one of the biggest ideas in all of biology."},

{h:"Fundamentals"},
{q:"Do your neurons and your skin cells really have the same DNA?",
 a:"Almost always, yes. Every cell comes from the same zygote by mitosis, and mitosis copies the whole genome faithfully. There are a few honest exceptions. Mature red blood cells in mammals throw out their nucleus, so they have no nuclear DNA at all. B cells and T cells cut and rejoin pieces of their antibody and receptor genes, so their DNA is slightly rearranged. And every cell picks up a few random mutations. But for the big picture, the genome is the same."},
{q:"So if the DNA is the same, what's different?",
 a:"Which genes are being used. A gene is only a set of instructions. A cell becomes a neuron or a liver cell by reading some genes and keeping others silent. That's called gene expression: making RNA, and usually protein, from a gene. Think of the genome as a giant cookbook in every kitchen. A bakery and a steakhouse own the same book, but they cook from different pages."},
{q:"Where does a cell decide which genes to read?",
 a:"Mostly at transcription, in the nucleus. A gene gets read when RNA polymerase lands on its promoter and starts making RNA. Whether that happens depends on proteins called transcription factors, which bind specific DNA sequences near the gene and either recruit or block the polymerase. A cell's identity is largely the set of transcription factors it has turned on."},
{q:"Why would it make sense to control genes at transcription rather than later?",
 a:"Because it's the cheapest place to stop. Making an mRNA and then a protein costs a lot of energy, since every nucleotide and every amino acid added is paid for with ATP or GTP. If you don't need the protein, the most efficient choice is never to start. Cells also control later steps, like mRNA splicing, mRNA lifetime and protein breakdown, but transcription is the first and biggest gate."},
{q:"Is a muscle cell's identity something it can lose?",
 a:"Under normal conditions it's very stable, because the pattern of active genes gets locked in and passed on through every cell division. Experiments show the locking is not permanent, though. When the nucleus of a frog's intestinal cell was moved into an egg whose own nucleus had been removed, it could direct the development of a whole tadpole. That told us the full set of instructions was still there. The intestinal cell had simply stopped reading most of it."},

{h:"Connecting the courses"},
{p:"Okay, so the real question is not \"what genes does a cell have?\" but \"how does a protein find the right gene and switch it on?\" For that, go back to General Chemistry and your noncovalent interactions."},
{q:"How does a transcription factor recognize its own short DNA sequence among billions of base pairs?",
 a:"Structure begets function. Each base pair shows a unique pattern of hydrogen bond donors, acceptors and methyl groups in the major groove of the helix. A transcription factor has amino acid side chains, often on an alpha helix, that fit that pattern with matching hydrogen bonds and van der Waals contacts. Positively charged lysines and arginines also attract the negatively charged phosphate backbone. No single bond is strong, but many weak ones together give tight, specific binding, like Velcro."},
{q:"In Biology I you learned that DNA wraps around histones. Why does that packing matter for which genes are used?",
 a:"Because DNA wound tightly around histones is hard to reach. Histones are rich in lysine and arginine, which are positively charged and hold the negative DNA close. Tightly packed regions, called heterochromatin, are mostly silent. Loosely packed regions, called euchromatin, are open for transcription factors and RNA polymerase. So a cell can silence whole neighborhoods of genes just by packing them away."},
{q:"How can one gene be turned on in liver and off in brain if both cells have the same promoter?",
 a:"Genes are controlled by more than the promoter. They also have enhancers, stretches of DNA that can sit thousands of base pairs away. Different enhancers bind different transcription factors. The DNA loops so that factors bound at the enhancer touch the machinery at the promoter. A liver cell has the transcription factors that fit the gene's liver enhancer, and a neuron doesn't. Same gene, same promoter, different combination of factors."},
{q:"Does a bacterium have the same problem of choosing genes?",
 a:"Yes, in a simpler form. In Biology I you met the lac operon. E. coli carries genes for breaking down lactose but only uses them when lactose is around and glucose is scarce. A repressor protein sits on the DNA and blocks transcription until lactose shows up. Same idea: one genome, and the cell reads the part that fits its situation. The difference is that a bacterium changes its choice in minutes, while your cells lock in a choice for a lifetime."},

{q:"Is a cell's identity just as locked in a plant?",
 a:"Less so. Many plant cells can be coaxed back into dividing and making a whole new plant, which is why a cutting from a stem can grow roots. The genome is still complete in those cells, and the plant switches the needed genes back on in response to hormones. Same principle, more flexibility."},

{h:"Predicting new cases"},
{q:"Red blood cell precursors make huge amounts of hemoglobin, but your neurons make essentially none. Neurons have the hemoglobin genes. Predict why they stay silent.",
 a:"Neurons lack the transcription factors that drive the globin genes in blood forming cells, and the globin region is packed away in their chromatin. The genes are present but unreadable there. A common wrong answer is that neurons deleted the genes. They didn't. The DNA is intact, just closed."},
{q:"Before birth you made fetal hemoglobin, and after birth you switched to adult hemoglobin. Why does that switch matter for people with sickle cell disease?",
 a:"Sickle cell disease comes from a mutation in the adult beta globin gene. The fetal globin gene is normal and still sitting in every blood forming cell, just switched off after infancy. If you can turn fetal hemoglobin back on, red cells carry a protein that doesn't sickle. That's exactly the strategy behind the drug hydroxyurea and newer gene editing treatments. It's a cure strategy built entirely on gene expression, not on fixing the mutation."},
{q:"Scientists can turn adult skin cells into stem cells by adding just a few transcription factors. What does that tell you about cell identity?",
 a:"That identity is maintained by a network of transcription factors, and if you force a new set of master factors into the cell, the network can be reset. Shinya Yamanaka showed this with four factors, producing induced pluripotent stem cells. Since the DNA never changed, the experiment proves again that cell type is about which genes are read."},
{q:"Many cancers switch on genes that the original tissue normally keeps silent. Why could that be dangerous?",
 a:"Some silent genes drive cell division or movement, which is fine in an embryo but harmful in an adult tissue. If a cancer cell switches on genes that let it divide without signals or migrate through tissue, it behaves like a cell that forgot what it was supposed to be. Some cancers also silence genes that normally put the brakes on division. Either way, the problem is the wrong genes being read at the wrong time."},

{h:"MCAT level"},
{mcat:{passage:"Researchers grew skin fibroblasts in culture and introduced a gene encoding MyoD, a transcription factor normally made in developing muscle. Fibroblasts expressing normal MyoD began making muscle proteins such as myosin, and some fused into long multinucleated cells. Fibroblasts given a mutant MyoD lacking its DNA binding region made no muscle proteins, even though the mutant protein was present in the nucleus at normal levels. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the best explanation for why normal MyoD turned fibroblasts toward muscle?",
  choices:["A. MyoD added new muscle genes to the fibroblast genome","B. MyoD bound regulatory DNA and activated muscle genes the fibroblasts already had","C. MyoD is itself the main structural protein of muscle","D. MyoD increased the rate of mitosis"],
  a:"B. The fibroblasts already carried the myosin genes, like every cell. MyoD binds their regulatory sequences and switches them on. A is the common misconception: the genome isn't changed. C is wrong because MyoD is a regulator, not a structural protein. D is not supported by anything in the passage."},
 {q:"Why did the mutant MyoD fail?",
  choices:["A. It never reached the nucleus","B. It could not recognize and bind its target sequences in DNA","C. Fibroblasts destroyed it immediately","D. It was transcribed but not translated"],
  a:"B. The passage says the mutant was present in the nucleus at normal levels, which rules out A, C and D. Without its DNA binding region it can't find the genes it is supposed to control. Structure begets function."},
 {q:"Which conclusion is most directly supported by the two results together?",
  choices:["A. All cells in the body contain the same genome","B. Fibroblasts and muscle cells share a common ancestor cell","C. DNA binding is required for MyoD to change which genes a fibroblast expresses","D. Muscle cells fuse to form multinucleated fibers"],
  a:"C. Comparing normal and mutant MyoD isolates DNA binding as the required feature. A and B are true statements about biology, and D is true of muscle, but none of them is what this comparison tests. That's the true but doesn't answer the question trap."},
 {q:"Discrete question. A gene is active in liver but silent in kidney. Sequencing shows the gene and its promoter are identical in both tissues. Name two differences between the tissues that could explain this.",
  choices:[],
  a:"First, the transcription factors present: liver cells may make a factor that binds the gene's enhancer, while kidney cells don't. Second, chromatin packing: the gene could sit in open euchromatin in liver and in compact heterochromatin in kidney, where DNA methylation or histone changes keep it closed. Either difference controls reading without changing the sequence."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why cells with the same DNA can be so different.",
 a:"Nearly every cell in your body carries the same full set of genes, like every restaurant owning the same giant cookbook. What makes a neuron different from a liver cell is which pages it actually cooks from. Proteins called transcription factors find specific DNA sequences and switch nearby genes on or off, and tightly packed DNA stays silent. Each cell type turns on its own combination, and that pattern is passed down when the cell divides. Same instructions, different choices about which ones to read."},
{p:"<b>Notice what we did.</b> We turned \"cells are different\" into the sharper question \"what decides which genes are read?\" Once you separate having information from using it, much of development, cancer and gene therapy falls into place."}
]};
