window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q06 = {
title: "What is a gene?",
blocks: [
{p:"Ask ten students what a gene is and you'll hear \"a piece of DNA that codes for a protein.\" That's a good start, and it's also incomplete. Some genes never make a protein. Some make several. And the part that decides when a gene is used can sit far away from the part that gets copied. Mendel talked about genes long before anyone knew about DNA. So what's the question you should be asking? Not \"what's the definition,\" but \"what does a stretch of DNA need in order to do a job?\""},

{h:"Fundamentals"},
{q:"In plain words, what is a gene?",
 a:"A gene is a stretch of DNA that holds the instructions for one functional product, either a protein or an RNA that does a job of its own, along with the nearby DNA that controls when and how much that product is made. Mendel's \"factor\" for pea color turns out to be a gene in this sense."},
{q:"Where in a cell are your genes, and are they the same in every cell?",
 a:"In eukaryotes they're on the chromosomes in the nucleus, with a small number in the mitochondria. Nearly every cell in your body has the same set of genes. A neuron and a liver cell carry the same DNA. They're different because they use different genes. So having a gene and using a gene are two very different things."},
{q:"What's an allele, and how is it different from a gene?",
 a:"A gene is the location and the job, for example the gene for beta globin, a part of hemoglobin. An allele is a particular version of that gene. You inherit one copy from each parent, so you have two alleles of each gene on your non sex chromosomes. They can be identical or slightly different in sequence."},
{q:"Do all genes make proteins?",
 a:"No. Some genes make RNAs that are the final product. Ribosomal RNA forms the core of the ribosome. Transfer RNA carries amino acids. Small RNAs, like microRNAs, help turn down other genes. So \"a gene codes for a protein\" is the common wrong answer: true for many genes, not for all."},
{q:"How much of your DNA is made of protein coding sequence?",
 a:"Surprisingly little, roughly 1 to 2 percent. Humans have around 20,000 protein coding genes, a number that surprised scientists, who expected more. The rest of the genome includes control regions, introns, genes for functional RNAs, repeated sequences, and stretches whose roles are still being worked out. Be honest here: how much of the rest does an important job is an open question."},

{h:"Connecting the courses"},
{q:"Take a eukaryotic protein coding gene apart. What pieces does it have?",
 a:"A promoter near the start, where RNA polymerase and its helper proteins bind. A transcribed region, which includes exons, the parts kept in the final mRNA, and introns, the parts cut out. Untranslated regions at both ends that end up in the mRNA but don't code for amino acids. And enhancers, control sequences that can be thousands of base pairs away and still boost the gene, because DNA can loop to bring them close."},
{q:"How can one gene make more than one protein?",
 a:"Alternative splicing. After a gene is copied into RNA, the cell cuts out introns and joins exons. Different cell types can join different combinations of exons. So one gene can produce several related proteins. That's one reason humans can be complex with a modest number of genes."},
{q:"Bacteria have genes too. How are their genes organized differently?",
 a:"Bacterial genes usually have no introns, and several related genes are often lined up under one promoter so they're turned on together. That arrangement is called an operon. The classic example is the lac operon in E. coli, whose genes for using lactose are switched on together when lactose is present and glucose is low."},
{q:"Why do a neuron and a liver cell use different genes if they have the same DNA?",
 a:"Because of which transcription factors they have and how their DNA is packaged. Transcription factors are proteins that bind specific DNA sequences in promoters and enhancers and recruit or block RNA polymerase. DNA wrapped tightly around histones is harder to read, and chemical marks like DNA methylation help keep genes off. Different cells carry different combinations, so they read different parts of the same book."},
{q:"Structure begets function. Why does it matter that a protein coding gene's sequence is read in groups of three?",
 a:"Because each group of three bases, a codon, specifies one amino acid. The order of codons sets the order of amino acids, which decides how the protein folds and what it does. So a gene's sequence leads to the protein's shape, and the shape leads to its function."},

{h:"Predicting new cases"},
{q:"A mutation changes one base in the promoter of a gene, but nothing in its exons. Could that cause disease?",
 a:"Yes. The protein itself would be normal, but the amount made could change, because the promoter controls how often RNA polymerase starts. Too little of a needed protein, or too much, can both cause problems. The common wrong answer is that only mutations in coding sequence matter."},
{q:"Some cases of beta thalassemia come from mutations at the borders between exons and introns of the beta globin gene. Predict what goes wrong.",
 a:"Those borders are the signals the cell uses to cut out introns. Change them and the RNA is spliced incorrectly: an intron may be kept, or an exon skipped. The mRNA then makes little or no working beta globin. With too little beta globin, red blood cells can't make enough normal hemoglobin, causing anemia. The coding letters were fine, but the editing instructions were broken."},
{q:"The most common cystic fibrosis mutation deletes three bases from the CFTR gene, removing one amino acid. Why does losing just one amino acid cause disease?",
 a:"CFTR is a membrane channel that moves chloride. Losing that one amino acid, a phenylalanine, causes the protein to fold improperly, and the cell destroys most of it before it reaches the membrane. Structure begets function: one missing piece changes the fold, and the channel never gets where it's needed. Notice that deleting three bases keeps the rest of the code in frame, so the rest of the protein is unchanged."},
{q:"Is it true everywhere? Think about a red blood cell. Does it use its genes?",
 a:"A mature human red blood cell has no nucleus, so it has no nuclear genes left to use. It made its hemoglobin earlier, while it was still developing in the bone marrow, and then pushed out its nucleus. So it lives on the proteins it already has, which is one reason it lasts only about four months."},

{h:"MCAT level"},
{mcat:{passage:"A gene in a mouse is studied in liver and brain. Its mRNA is found in both tissues, but the liver mRNA is shorter. Sequencing shows the liver version lacks one exon that the brain version contains. The promoter sequence and the DNA of the gene are identical in both tissues. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains the shorter liver mRNA?",
  choices:["A. Alternative splicing removes an exon in the liver","B. The liver gene has a deletion","C. The liver uses a different promoter sequence","D. The liver mRNA was degraded"],
  a:"A. The DNA is the same, but the liver joins a different set of exons. B is ruled out because the gene's DNA is identical. C is ruled out because the promoter is identical. D would shorten the mRNA randomly, not by exactly one exon."},
 {q:"What would the liver protein most likely be?",
  choices:["A. A related protein missing the amino acids encoded by that exon","B. Exactly the same protein as in the brain","C. A protein with no amino acids in common with the brain version","D. No protein at all"],
  a:"A. Removing one exon removes the stretch of protein it encodes. B ignores the missing exon. C is wrong because the other exons are shared. D has no basis in the data."},
 {q:"A student says the result shows the liver and brain have different genes. Which response is best?",
  choices:["A. Both tissues have the same gene; they process its RNA differently","B. Introns are removed during RNA processing","C. Correct, because the mRNAs differ","D. Correct, because the liver is more active"],
  a:"A. Same DNA, different splicing. B is the trap: true, but it doesn't address whether the tissues have different genes. C confuses a gene with its RNA products. D has no basis."},
 {q:"Discrete question. A protein coding region, from start codon to stop codon, is 900 bases long. How many amino acids are in the protein?",
  choices:[],
  a:"299. 900 bases make 300 codons. The last codon is a stop codon, which codes for no amino acid. So the protein has 299 amino acids, counting the methionine from the start codon. The common wrong answer, 300, forgets that stop codons don't add an amino acid."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a gene is.",
 a:"A gene is a stretch of DNA with instructions for making one product, usually a protein but sometimes an RNA that does its own job. It includes the part that gets copied, plus control regions that decide when and how much of it is made. Almost every cell in your body has the same genes, but each cell type uses a different set, which is why a neuron isn't a liver cell. One gene can even make several versions of a protein by cutting and joining its pieces in different ways. A change anywhere in the gene, including its control regions, can cause disease."},
{p:"<b>Notice what we did.</b> Instead of memorizing a definition, we asked what a stretch of DNA needs in order to do a job. That question gave us the coding part, the control parts and the editing signals."}
]};
