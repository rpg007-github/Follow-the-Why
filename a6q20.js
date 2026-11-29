window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q20 = {
title: "Why keep DNA in a nucleus at all?",
blocks: [
{p:"Bacteria have done fine for billions of years with their DNA floating loose in the cytoplasm. They're the most successful living things on Earth by sheer numbers. So why do our cells go to the trouble of wrapping DNA in a double membrane, with thousands of guarded gates, and then shipping every message out through those gates? It costs energy and slows things down. There has to be a payoff. Let's figure out what the nucleus buys a cell."},

{h:"Fundamentals"},
{q:"What is the nucleus, in plain words?",
 a:"A compartment that holds the cell's chromosomes, wrapped in the nuclear envelope, which is two membranes. The outer membrane is continuous with the endoplasmic reticulum. Inside, a meshwork of proteins called lamins supports the envelope and gives the nucleus its shape. The nucleolus, a dense region inside, is where ribosome parts are assembled. A common mistake is to think the nucleolus is a membrane bound organelle. It isn't, it's a region."},
{q:"How do molecules get in and out?",
 a:"Through nuclear pores, large protein complexes that span both membranes. Water, ions and small molecules pass freely. Larger molecules, like most proteins and RNAs, need to be recognized and carried through. A protein meant for the nucleus carries a short amino acid address called a nuclear localization signal, which import receptors bind. So the pore is less like an open hole and more like a guarded gate."},
{q:"Where are DNA copied, RNA made and protein made in a human cell?",
 a:"DNA replication and transcription, making RNA, happen in the nucleus. Translation, making protein, happens on ribosomes in the cytoplasm. Ribosomes are assembled partly in the nucleolus but finished and used outside. So in our cells, making RNA and making protein are separated by a membrane."},
{q:"In bacteria, can a ribosome start translating an mRNA before transcription is even finished?",
 a:"Yes. With no nucleus, ribosomes can latch on to the start of an mRNA while RNA polymerase is still making the rest of it. Transcription and translation are coupled. That's fast, which suits a cell that may need to respond to a new food source in minutes. Keep that in mind, because it's exactly what a nucleus prevents."},

{p:"So that's the first clue. A nucleus separates making RNA from making protein. Why would a cell want that separation?"},

{q:"Is all of a human cell's DNA in the nucleus?",
 a:"No. Mitochondria carry their own small circular DNA, a sign of their bacterial ancestry. It encodes a few proteins of the electron transport chain plus some RNAs. Most mitochondrial proteins, though, are encoded in the nucleus and imported. In plants, chloroplasts have their own DNA too."},

{h:"Connecting the courses"},
{q:"In Biology II you learned that our genes contain introns that must be cut out of the RNA. Why does that make a nucleus useful?",
 a:"If a ribosome started reading an RNA before introns were removed, it would translate nonsense, often hitting a stop codon or shifting the reading frame. In the nucleus, the RNA is capped at one end, given a poly A tail at the other and spliced to remove introns, all before it's allowed out. So the nucleus is a processing room that keeps unfinished messages away from the ribosomes. Splicing also lets one gene make different proteins by joining exons in different combinations."},
{q:"Does the cell check messages before exporting them?",
 a:"Yes. Properly processed mRNAs are bound by proteins that mark them as ready for export. Many faulty RNAs are held back and broken down. Even after export, a surveillance system called nonsense mediated decay destroys many mRNAs with premature stop codons. The nucleus is the first and biggest checkpoint in that system."},
{q:"How does the nucleus help control which genes are on?",
 a:"By controlling which proteins get in. Many transcription factors wait in the cytoplasm until a signal lets them enter. Steroid hormone receptors are an example: when a steroid, which is fat soluble and crosses the membrane, binds its receptor, the receptor moves into the nucleus and turns genes on or off. Another factor, NF kappa B, is held in the cytoplasm by an inhibitor protein until an inflammatory signal destroys the inhibitor. Keeping the factor out of the room where DNA lives is a simple off switch."},
{q:"What drives transport through the pore in the right direction?",
 a:"A small protein called Ran. Ran bound to GTP is concentrated in the nucleus, and Ran bound to GDP is concentrated in the cytoplasm. Import receptors drop their cargo when they meet Ran GTP inside, and export receptors pick up cargo only when bound to Ran GTP. That difference across the envelope sets the direction, and the cell spends energy to maintain it. Is it downhill? Only because the cell keeps paying to keep the Ran gradient in place."},

{q:"How does an mRNA get out of the nucleus, since it's large and very negatively charged?",
 a:"It can't slip through on its own. Its phosphate backbone is heavily charged, and it's large. Export proteins bind the finished mRNA and carry it through the pore. So export, like import, depends on receptors recognizing a molecule as ready to leave."},

{h:"Predicting new cases"},
{q:"A mutation destroys the nuclear localization signal of a transcription factor. Predict where it ends up and what happens to its target genes.",
 a:"It's made in the cytoplasm and stays there, because import receptors can't recognize it. Its target genes aren't turned on, even though the protein itself may be perfectly able to bind DNA. The tempting wrong answer is that it can't bind DNA. It could, it just never reaches the DNA."},
{q:"In Hutchinson Gilford progeria, a faulty form of lamin A builds up at the nuclear envelope. Predict what problems this might cause.",
 a:"The nucleus loses its normal shape and support, chromatin organization and gene regulation are disturbed, and cells are more easily damaged by mechanical stress. Children with progeria show features of rapid aging, including early heart disease. Exactly how the faulty lamin leads to each symptom is still being studied. This shows the envelope does more than separate. It also organizes the genome."},
{q:"Mature red blood cells in mammals throw out their nucleus. What can't they do anymore?",
 a:"They can't make new RNA, so they can't make new proteins to replace damaged ones. That's part of why they live only about 120 days. It's a fair trade for a cell whose job is just to carry hemoglobin. Mitochondria also have their own small DNA outside the nucleus, but red blood cells lose those too."},
{q:"In animal cells the nuclear envelope breaks down during mitosis. Why?",
 a:"So spindle microtubules in the cytoplasm can reach and attach to the chromosomes. After the chromosomes are separated, new envelopes form around each set. Not every organism does this. Some fungi, such as yeast, divide with the envelope intact and build the spindle inside the nucleus. Is it true everywhere? No, but both solutions solve the same problem: the spindle has to reach the chromosomes."},

{h:"MCAT level"},
{mcat:{passage:"Researchers make two versions of a nuclear transcription factor. Version 1 has a working nuclear localization signal. Version 2 has the signal deleted. Both versions bind DNA normally in a test tube. In cells, Version 1 is found in the nucleus and turns on its target genes. Version 2 is found only in the cytoplasm, and its target genes stay off. When Version 2 is attached to a different, unrelated nuclear localization signal, it enters the nucleus and turns on the target genes. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why are the target genes off in cells with Version 2?",
  choices:["A. Version 2 can't bind DNA","B. Version 2 can't enter the nucleus","C. Version 2 is degraded immediately","D. The target genes are deleted"],
  a:"B. It's found only in the cytoplasm. A is the trap: the passage shows it binds DNA normally in a test tube, so DNA binding isn't the problem. C would mean it wasn't found at all."},
 {q:"What does the rescue with an unrelated nuclear localization signal show?",
  choices:["A. Any nuclear localization signal can direct the protein to the nucleus","B. The original signal also bound DNA","C. Nuclear pores are open holes","D. The signal must match the gene's sequence"],
  a:"A. The signal is an address read by import receptors, not part of the DNA binding job, so swapping in a different address still works. C is wrong: if pores were open holes, the protein wouldn't need a signal at all."},
 {q:"Which statement is true but doesn't explain why Version 2 stays in the cytoplasm?",
  choices:["A. Large proteins need receptors to pass through nuclear pores","B. Version 2 lacks the signal those receptors bind","C. Proteins are made on ribosomes in the cytoplasm","D. Without the signal, import receptors don't carry it in"],
  a:"C. Proteins are made in the cytoplasm, but so is Version 1, which reaches the nucleus. That true fact doesn't explain the difference. A, B and D are the explanation."},
 {q:"Discrete question. A gene has three exons and two introns. If the cell can either include or skip the middle exon, how many different mRNAs can it make from this gene, and why does this need RNA processing?",
  choices:[],
  a:"Two: exons 1, 2 and 3 joined, or exons 1 and 3 with exon 2 skipped. This is alternative splicing, and it happens on RNA in the nucleus before export. If ribosomes could read the RNA before splicing, this kind of choice wouldn't be possible."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why our cells keep DNA in a nucleus.",
 a:"In our cells, genes are copied into RNA messages that have extra pieces in them, and those pieces must be cut out before the message is read. The nucleus keeps ribosomes away until the message is finished and checked, so the cell doesn't make broken proteins. It also lets the cell control genes by deciding which proteins get through its guarded pores. Bacteria skip all this and read messages as they're made, which is fast but gives less control. So the nucleus trades speed for editing and control."},
{p:"<b>Notice what we did.</b> We compared a cell that has a nucleus with one that doesn't and asked what the difference buys. When you want to know why a structure exists, find a living thing that lacks it and see what it can't do."}
]};
