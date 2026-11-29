window.LESSONS = window.LESSONS || {};
window.LESSONS.a1q16 = {
title: "What does a methyl group change about a molecule?",
blocks: [
{p:"A methyl group is about as dull as chemistry gets: one carbon and three hydrogens. It has no charge, it isn't polar, and it hardly reacts. Yet adding one to a spot on your DNA can silence a gene. The only difference between uracil in RNA and thymine in DNA is one methyl group. And codeine is just morphine with a methyl group added. So how does something so unreactive change so much?"},

{h:"Fundamentals"},
{q:"What is a methyl group?",
 a:"A carbon attached to three hydrogens and to the rest of the molecule, written CH3. Carbon and hydrogen have similar electronegativity, so the bonds are nearly nonpolar."},
{q:"If a methyl group barely reacts, how can it change anything?",
 a:"By being there. It takes up space, it's oily, and when it replaces a hydrogen on an oxygen or nitrogen, it removes a spot that could have made a hydrogen bond. So it changes shape, how much the spot likes water, and what can bind there."},
{q:"What happens to hydrogen bonding when a methyl replaces the H on a hydroxyl group?",
 a:"A hydroxyl, OH, can donate a hydrogen bond through its H and accept one through its oxygen. Swap the H for a methyl and you get a methoxy group, O and CH3, which can still accept a hydrogen bond but can no longer donate one."},
{q:"Compare glycine and alanine. Glycine's side chain is just a hydrogen. Alanine's is a methyl. What changes?",
 a:"Glycine is so small that the protein chain can bend sharply at it, so glycine often sits in tight turns. Alanine's methyl adds a little bulk and limits how the chain can twist, and it's comfortable in an alpha helix."},
{q:"Where does a cell get methyl groups to add?",
 a:"Mostly from a molecule called S adenosylmethionine, or SAM, made from the amino acid methionine and ATP. Enzymes called methyltransferases move the methyl from SAM onto DNA, proteins or small molecules."},

{h:"Connecting the courses"},
{q:"In Biology I you learned that RNA uses uracil and DNA uses thymine. Thymine is uracil with a methyl group. Why would DNA bother?",
 a:"Here's the reasoning. Cytosine can lose its amino group by reacting with water, and when it does, it becomes uracil. If DNA normally contained uracil, a repair enzyme couldn't tell a damaged cytosine from a real uracil. Because DNA uses thymine, any uracil in DNA must be damage, and repair enzymes remove it. The methyl is a label that says this base belongs here."},
{q:"In Biology II you heard about epigenetics. Cells add methyl groups to cytosines that are followed by guanine. How does that silence a gene without changing the sequence?",
 a:"The methyl sits in the major groove of the DNA, where proteins read it. Some proteins bind methylated DNA and recruit others that pack the DNA tightly, and the methyl also blocks some transcription factors from binding. Tightly packed DNA isn't read, so the gene goes quiet. The letters haven't changed. Methylation patterns can be copied when cells divide, which is how a liver cell stays a liver cell."},
{q:"Histones can be methylated on lysine side chains. Does that always turn genes off?",
 a:"No, and this surprises students. Lysine methylation doesn't change lysine's positive charge. What matters is which lysine and how many methyls. Some histone methyl marks recruit proteins that open chromatin, and others recruit proteins that close it. The methyl works as a docking signal, and what it means depends on who reads it. Honestly, the full code is still being worked out."},
{q:"Codeine is morphine with one hydroxyl turned into a methoxy group. Codeine relieves pain mostly after the liver removes that methyl. Why would a methyl block the drug's main effect?",
 a:"That hydroxyl on morphine helps it bind the opioid receptor, likely by donating a hydrogen bond. With a methyl in place, codeine binds the receptor much more weakly. A liver enzyme called CYP2D6 removes the methyl and makes morphine. People differ in how active that enzyme is, so some get little pain relief from codeine and some make morphine unusually fast, which can be dangerous."},

{h:"Predicting new cases"},
{q:"A methylated cytosine can lose its amino group the same way ordinary cytosine does. Predict what base it becomes, and why that's a problem.",
 a:"Remove the amino group from 5 methylcytosine and you get thymine, a normal DNA base. Repair enzymes can't spot it as easily as uracil. If it isn't fixed, the G and C pair becomes an A and T pair after replication. That's why sites where cytosine is followed by guanine are mutation hot spots in human DNA, including in some cancer genes."},
{q:"In many cancers, the control regions of tumor suppressor genes are heavily methylated. Predict the effect, and how a drug might help.",
 a:"Heavy methylation silences the tumor suppressor, so the cell loses a brake on growth even though the gene's sequence is fine. Drugs such as azacitidine and decitabine block the enzymes that copy methylation, so methyl marks fade as cells divide and some silenced genes can come back on. These drugs are used in certain blood cancers."},
{q:"Bacteria methylate their own DNA at specific sequences. They also make restriction enzymes that cut DNA at those same sequences. Why doesn't the bacterium cut itself?",
 a:"The methyl group on its own DNA blocks the restriction enzyme from binding or cutting there. Invading viral DNA usually lacks that pattern, so the enzyme cuts it. So methylation as a meaningful signal is true in bacteria too, but here it does a different job: defense instead of gene silencing."},
{q:"A drug is too water loving to cross membranes well. A chemist replaces two NH hydrogens with methyl groups. Predict the effect on membrane crossing.",
 a:"It should cross more easily. Each methyl removes a hydrogen bond donor and adds oily surface, so the molecule gives up less when it leaves water and enters the oily core of the membrane. The tempting wrong answer is that a methyl is too small to matter."},
{q:"Someone with a low intake of folate or B12 has high homocysteine in the blood. Using what you know about methyl donors, why?",
 a:"Homocysteine is what's left after SAM gives up its methyl. Recycling it to methionine takes a methyl from a folate carrier and an enzyme that needs vitamin B12. Short on either vitamin, homocysteine can't be recycled, so it builds up. High homocysteine is associated with heart disease, though whether lowering it with vitamins prevents heart disease is less clear."},

{h:"MCAT level"},
{mcat:{passage:"A researcher builds two copies of a reporter gene that makes a glowing protein. Both copies have the same promoter sequence. In one copy, the cytosines in the promoter are methylated before the DNA is put into cells. In the other, they are not. Cells with the methylated copy glow much less. When those cells are grown with a drug that blocks DNA methyltransferase for several divisions, their glow increases. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why do cells with the methylated promoter glow less?",
  choices:["A. Methylation changed the promoter's base sequence","B. Methyl marks recruit proteins that compact DNA and block transcription factors","C. Methyl groups destroy the glowing protein","D. Methylation stops DNA replication"],
  a:"B. The methyl groups change how proteins read the DNA, not the letters. A is the classic trap: methylcytosine still pairs with guanine and is read as cytosine."},
 {q:"Why does the drug take several cell divisions to work?",
  choices:["A. The drug is slow to enter cells","B. Existing methyl marks are lost as new unmethylated strands are made and not copied","C. The drug removes methyl groups directly in a single step","D. The reporter gene must mutate first"],
  a:"B. The drug blocks the enzyme that copies methylation onto new strands, so the marks dilute with each round of replication. C is wrong because this drug blocks copying rather than stripping marks. D is wrong because no mutation is involved."},
 {q:"Which statement is true but does not explain the drop in glow?",
  choices:["A. Methyl groups are donated by S adenosylmethionine","B. Methylated DNA binds proteins that close chromatin","C. Methylation can block transcription factor binding","D. Compacted DNA is transcribed less"],
  a:"A. SAM is the methyl donor, but where the methyl came from doesn't explain why the gene went quiet. B, C and D each describe part of the mechanism."},
 {q:"Discrete question. Thymine and uracil both pair with adenine. Explain in two or three sentences why DNA's use of thymine helps protect the genome.",
  choices:[],
  a:"Cytosine spontaneously loses its amino group and becomes uracil. Because normal DNA has thymine instead of uracil, any uracil found in DNA is recognized as damage and removed by repair enzymes. If uracil were a normal DNA base, the cell couldn't tell which uracils came from damaged cytosines, and those mutations would pile up."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a methyl group changes about a molecule.",
 a:"A methyl group is just one carbon and three hydrogens, and it hardly reacts. But it takes up space, it's oily, and it can block a spot that would have made a hydrogen bond. That's enough to change what fits where. On DNA, methyl groups act like labels that help turn genes off, and the extra methyl on thymine helps cells spot DNA damage. On drugs, one methyl can change binding or membrane crossing."},
{p:"<b>Notice what we did.</b> We asked how a group that doesn't react could matter, and the answer was that it changes what fits and what binds. Recognition is often about shape and hydrogen bonds, not chemistry happening."}
]};
