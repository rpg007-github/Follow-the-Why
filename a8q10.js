window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q10 = {
title: "What is the genetic code?",
blocks: [
{p:"The same codon, GCU, means alanine in you, in a tomato, in yeast and in the bacteria in your gut. That's astonishing when you think about it. It means a human gene placed into a bacterium can be read correctly, which is how insulin for diabetes is made in microbes. Students usually see the genetic code as a big table to look things up in. But the table has a logic. So what's the question you should be asking? Why groups of three, why so many codons for some amino acids, and why does the pattern look the way it does?"},

{h:"Fundamentals"},
{q:"What is the genetic code, in plain words?",
 a:"The set of rules that tells the cell which amino acid each group of three mRNA bases stands for. Each group is a codon. The code is the dictionary. The gene is the sentence written with it."},
{q:"There are four bases and twenty amino acids. Why must codons be at least three bases long?",
 a:"Do the arithmetic. One base gives only 4 possibilities. Two bases give 4 times 4, or 16, still short of 20. Three bases give 4 times 4 times 4, or 64, which is enough. So three is the smallest group that works. Groups of three are called triplets."},
{q:"With 64 codons and 20 amino acids, what happens to the extra codons?",
 a:"61 codons code for amino acids, and 3, UAA, UAG and UGA, are stop codons. So most amino acids have more than one codon. That's called redundancy, or degeneracy. Leucine, serine and arginine each have six codons. Methionine and tryptophan each have only one."},
{q:"Is the code redundant or ambiguous? What's the difference?",
 a:"Redundant, not ambiguous. Redundant means several codons can mean the same amino acid. Ambiguous would mean one codon could mean two different amino acids, and the code almost never does that. Each codon has one meaning. The common wrong answer mixes up these two words."},
{q:"How does the ribosome know where to start reading, so it gets the right groups of three?",
 a:"It starts at the start codon, AUG, which also codes for methionine. From there it reads three bases at a time, with no gaps and no overlaps. The way the sequence is divided into triplets is called the reading frame. Start one base off and every codon after that is different."},

{h:"Connecting the courses"},
{q:"Look at the table. Codons for the same amino acid usually differ in which position, and why might that be useful?",
 a:"Most often in the third position. For example, GCU, GCC, GCA and GCG all mean alanine. So a mutation in the third base often changes nothing. Biologists call that a silent mutation. The code seems to be arranged to soften the effect of the most common small errors."},
{q:"Crick proposed the wobble hypothesis. What does it say?",
 a:"The first two bases of a codon pair strictly with the tRNA anticodon, but pairing at the third position is looser. One tRNA can therefore read more than one codon. For example, some tRNAs contain a modified base, inosine, at the wobble position, which can pair with U, C or A. So cells need fewer than 61 different tRNAs."},
{q:"Codons with U in the second position tend to code for nonpolar amino acids. Why might that matter?",
 a:"Because a mutation that changes the first or third base often swaps one nonpolar amino acid for another. The protein's chemistry changes less, so it's more likely to fold and work. Structure begets function, and a code that keeps similar amino acids close together protects structure. Be honest: why the code evolved this way is still studied, but the pattern is real."},
{q:"How was the code first cracked?",
 a:"In 1961, Marshall Nirenberg and Heinrich Matthaei added an artificial mRNA made only of U to a cell extract that could make protein. The extract made a chain of only phenylalanine. So UUU codes for phenylalanine. Further experiments worked out the rest of the table over the next few years."},
{q:"Is it true everywhere? Is the genetic code truly universal?",
 a:"Almost. The standard code is used by nearly all life, which is strong evidence for common ancestry. But there are a few exceptions. In human mitochondria, for example, UGA codes for tryptophan instead of stop. Some single celled organisms also reassign a codon or two. So \"nearly universal\" is the accurate phrase."},

{h:"Predicting new cases"},
{q:"In sickle cell disease, one base change turns the beta globin codon GAG into GTG in the DNA. What happens to the protein?",
 a:"In the mRNA, GAG becomes GUG. GAG codes for glutamate, which is charged and polar. GUG codes for valine, which is nonpolar. That one swap on the surface of hemoglobin creates a sticky, nonpolar patch. When oxygen is low, hemoglobin molecules stick together into long fibers that bend red blood cells into a sickle shape. One letter, one amino acid, one disease. This is a missense mutation."},
{q:"A mutation changes a codon for an amino acid into UAG. What kind of mutation is it, and what happens?",
 a:"A nonsense mutation. UAG is a stop codon, so translation ends early and the protein is cut short. Short proteins usually don't fold or work correctly. In eukaryotes, the cell often destroys mRNAs that carry a premature stop codon. Some cases of Duchenne muscular dystrophy and cystic fibrosis come from nonsense mutations."},
{q:"One base is inserted in the middle of a gene. Why is that usually worse than a single base change?",
 a:"Because it shifts the reading frame. Every codon after the insertion is read in the wrong groups of three, so all those amino acids change, and a stop codon usually turns up soon. That's a frameshift. Inserting or deleting three bases doesn't shift the frame, which is why the common cystic fibrosis deletion of three bases removes one amino acid but leaves the rest intact."},
{q:"Insulin for diabetes can be produced by bacteria carrying the human insulin gene. Why does that work, and what must scientists remove first?",
 a:"It works because bacteria read the human codons the same way, thanks to the nearly universal code. But bacteria can't remove introns. So scientists use a copy of the gene without introns, made from the mRNA. The code is shared, but the processing machinery isn't."},

{h:"MCAT level"},
{mcat:{passage:"Researchers added synthetic mRNAs to a cell extract that can make protein. An mRNA made only of repeating U made a chain of only phenylalanine. An mRNA made of repeating C made only proline. An mRNA with the repeating pattern UCUCUC made a chain alternating serine and leucine. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does the repeating UCUCUC mRNA produce a chain of two alternating amino acids?",
  choices:["A. In groups of three, the message reads UCU, CUC, UCU, CUC, giving two alternating codons","B. Each base codes for one amino acid","C. The code is ambiguous","D. The ribosome reads codons in overlapping groups"],
  a:"A. UCUCUC divided into triplets gives UCU then CUC, repeating. One codes serine and the other leucine. B would give only two amino acids per two bases, a different pattern. C is wrong; each codon has one meaning. D is wrong; codons don't overlap."},
 {q:"What does the result with repeating U show?",
  choices:["A. UUU codes for phenylalanine","B. Phenylalanine has only one codon","C. U is a stop codon","D. The code is universal"],
  a:"A. A message of only U contains only UUU codons, so phenylalanine must be its meaning. B doesn't follow; this experiment can't show other codons don't also code phenylalanine. C is wrong because a chain was made. D is the trap: the code is nearly universal, but this experiment in one extract doesn't test that."},
 {q:"If a single extra U is added at the start of the UCUCUC message, what chain results?",
  choices:["A. Phenylalanine first, then alternating serine and leucine","B. Only phenylalanine","C. No protein at all","D. Only serine"],
  a:"A. The reading frame shifts to UUC, UCU, CUC, UCU, and so on. The first codon, UUC, codes phenylalanine. After it, the pattern still alternates UCU and CUC, so the chain alternates serine and leucine. B, C and D don't follow from the new triplets."},
 {q:"Discrete question. If a genetic code used groups of two bases, how many amino acids plus a stop signal could it encode at most, and why isn't that enough?",
  choices:[],
  a:"Groups of two give 4 times 4, or 16, combinations. That's at most 15 amino acids plus one stop signal, or 16 amino acids with no stop. Life uses 20 standard amino acids, so a doublet code falls short. Triplets give 64 combinations, more than enough."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what the genetic code is.",
 a:"The genetic code is the dictionary cells use to turn a sequence of RNA bases into a sequence of amino acids. It reads bases in groups of three, called codons, because three is the smallest group that gives enough combinations for twenty amino acids. Of the 64 codons, 61 code for amino acids and 3 mean stop, so most amino acids have several codons. That redundancy means many single base changes do nothing, while others can swap an amino acid, end a protein early, or shift the reading frame. The same code is used by nearly all life, which is why bacteria can make human insulin."},
{p:"<b>Notice what we did.</b> We treated the code table as something with a logic, not a list. A little arithmetic and the question \"what happens if one letter changes\" explained its shape and its link to disease."}
]};
