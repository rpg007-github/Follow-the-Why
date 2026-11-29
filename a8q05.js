window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q05 = {
title: "What does 5 prime to 3 prime mean?",
blocks: [
{p:"You've seen it a hundred times: \"DNA polymerase works 5 prime to 3 prime.\" Most students can repeat it. Far fewer can tell you what a 5 prime actually is, or why it's 5 and 3 and not some other pair of numbers. And this phrase is behind leading and lagging strands, primer design, reading genes and reading mRNA. So let's take the phrase apart, one word at a time, until it means something you can picture."},

{h:"Fundamentals"},
{q:"What does the word prime mean here?",
 a:"It's the little tick mark after a number, written 5′ and said \"five prime.\" A nucleotide has two ring structures: the base and the sugar. Chemists number the atoms in both rings. To keep the two sets of numbers apart, the sugar's carbons get a prime mark. So 5 prime means carbon number 5 of the sugar, not of the base."},
{q:"The sugar in DNA has five carbons. What's attached to carbon 5 prime and to carbon 3 prime?",
 a:"Carbon 1 prime holds the base. Carbon 5 prime sticks out from the ring and carries the phosphate. Carbon 3 prime, on the ring, carries an OH group. Carbon 2 prime in DNA has only hydrogens, which is why it's deoxyribose: missing an oxygen at 2 prime."},
{q:"When nucleotides link into a strand, which carbons are connected?",
 a:"The phosphate on the 5 prime carbon of one nucleotide bonds to the 3 prime OH of the previous nucleotide. So the backbone runs sugar, phosphate, sugar, phosphate, and every link goes from a 3 prime carbon to a 5 prime carbon. One end of the strand has a free 5 prime phosphate. The other end has a free 3 prime OH."},
{q:"So what does \"5 prime to 3 prime\" mean when you read a sequence?",
 a:"It means you start at the end with the free 5 prime phosphate and read toward the end with the free 3 prime OH. By convention, sequences are always written that way, left to right, unless labeled otherwise. If someone writes ATGC with no labels, they mean 5 prime ATGC 3 prime."},
{q:"When a polymerase builds \"5 prime to 3 prime,\" which end of the new strand gets longer?",
 a:"The 3 prime end. Each new nucleotide is added to the free 3 prime OH. So the strand starts at its 5 prime end and grows toward its 3 prime end. The common confusion is thinking the polymerase adds to the 5 prime end. It never does. Growth is always at the 3 prime OH."},

{h:"Connecting the courses"},
{q:"From Organic Chemistry, what kind of reaction joins a new nucleotide to the strand?",
 a:"A nucleophilic attack. The 3 prime OH oxygen has lone pairs, so it acts as a nucleophile and attacks the phosphorus of the incoming nucleotide's innermost phosphate. The outer two phosphates leave as pyrophosphate. The new bond is a phosphodiester bond, an ester on each side of one phosphate."},
{q:"Here's the deep why. Suppose a polymerase grew strands the other way, adding to the 5 prime end. What would go wrong when it proofreads?",
 a:"In real 5 prime to 3 prime growth, the energy is carried by the incoming nucleotide's triphosphate. If the polymerase removes a wrong nucleotide, the strand is left with a normal 3 prime OH, ready for the next correct one. Now imagine 3 prime to 5 prime growth. The triphosphate would have to sit on the end of the growing chain. Remove a wrong nucleotide, and you'd cut off that triphosphate, leaving an end with no energy to make the next bond. The chain would be stuck. So 5 prime to 3 prime growth makes proofreading possible. This is the textbook explanation, and it's a good example of structure begets function."},
{q:"The two strands of DNA are antiparallel. If one strand reads 5 prime to 3 prime from left to right, how does the other run?",
 a:"3 prime to 5 prime from left to right. Their directions are opposite, like two lanes of traffic on a highway. So the 5 prime end of one strand sits across from the 3 prime end of the other."},
{q:"During transcription, RNA polymerase reads the template strand in which direction, and builds RNA in which direction?",
 a:"It reads the template 3 prime to 5 prime and builds the RNA 5 prime to 3 prime. Both statements describe the same event, because the new RNA is antiparallel to its template. The RNA ends up with the same sequence as the other DNA strand, the coding strand, except with U where DNA has T."},
{q:"Does mRNA have a direction that matters for translation?",
 a:"Yes. Ribosomes read mRNA from 5 prime to 3 prime, codon by codon, and build the protein from N terminus to C terminus. The 5 prime end of a eukaryotic mRNA carries a cap and the 3 prime end carries a poly A tail. So the 5 prime end of the message encodes the N terminal end of the protein."},

{h:"Predicting new cases"},
{q:"You want a PCR primer that binds to the 3 prime end of the template 5 prime AAGCTTGGA 3 prime. The primer must pair with the last four bases. What do you write?",
 a:"The last four bases of the template are TGGA. The primer pairs with them antiparallel: pairing gives ACCT running 3 prime to 5 prime. Written the standard way, 5 prime to 3 prime, the primer is 5 prime TCCA 3 prime. That's the reverse complement. Its 3 prime end points into the template, so polymerase can extend it. A primer pointing the wrong way would never be extended."},
{q:"Why does the lagging strand have to be made in pieces?",
 a:"Because both template strands are exposed at the fork, but they run in opposite directions. The polymerase can only extend 3 prime ends. On one template, the new strand's 3 prime end points toward the fork, so it can follow along continuously. On the other, the new strand's 3 prime end points away from the fork. So it has to keep starting new pieces as more template opens up."},
{q:"An exonuclease cuts nucleotides off one end at a time. A \"3 prime to 5 prime exonuclease\" starts from which end?",
 a:"The 3 prime end, and chews toward the 5 prime end. That's exactly the activity a polymerase uses to proofread: it backs up and removes the most recently added nucleotide at the 3 prime end. The naming tells you the direction of travel."},
{q:"In Sanger sequencing, chains end when a nucleotide with no 3 prime OH is added. Why does removing the 3 prime OH stop the chain, but removing the 2 prime OH (making DNA instead of RNA) does not?",
 a:"Because growth happens only at the 3 prime OH. The 2 prime position isn't part of the backbone link at all. Remove the 3 prime OH and the next nucleotide has nothing to attack, so the chain stops. Antiviral chain terminators such as AZT, used against HIV, work the same way."},

{h:"MCAT level"},
{mcat:{passage:"A mutant DNA polymerase is tested with a primer annealed to a template. Version 1 is a normal polymerase. Version 2 has lost its 3 prime to 5 prime exonuclease activity. Both are given a primer whose last base at the 3 prime end is mismatched. Version 1 removes the mismatched base and extends the primer. Version 2 extends the primer slowly, keeping the mismatch. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which end of the primer does Version 1 act on to remove the mismatch?",
  choices:["A. The 3 prime end","B. The 5 prime end","C. Both ends at once","D. The middle of the primer"],
  a:"A. The mismatch is at the 3 prime end, where nucleotides are added, and the exonuclease removes nucleotides from that end. B is wrong because a 3 prime to 5 prime exonuclease starts at the 3 prime end. C and D don't fit the activity."},
 {q:"Why does Version 2 extend the primer more slowly than when its primer is matched?",
  choices:["A. A mismatched 3 prime end fits the active site poorly, so the next attack is less efficient","B. Version 2 lacks the ability to make phosphodiester bonds","C. The template is read 5 prime to 3 prime","D. DNA polymerase needs a primer"],
  a:"A. The polymerase needs a properly paired 3 prime end positioned in its active site. B is wrong because Version 2 does extend the primer. C is wrong: the template is read 3 prime to 5 prime. D is the trap: true, but it doesn't explain why a mismatched primer extends slowly."},
 {q:"What would Version 2 most likely cause in a living cell?",
  choices:["A. A higher mutation rate","B. No replication at all","C. Replication in the 3 prime to 5 prime direction","D. Longer telomeres"],
  a:"A. Without proofreading, mismatches stay in the new strand and become mutations after the next round. B is the common wrong guess; building still works. C and D don't follow from the data."},
 {q:"Discrete question. The coding strand of a gene reads 5 prime ATGGCA 3 prime. What is the mRNA sequence, and what is the template strand, both written 5 prime to 3 prime?",
  choices:[],
  a:"The mRNA matches the coding strand with U in place of T: 5 prime AUGGCA 3 prime. The template is the reverse complement of the coding strand: pairing ATGGCA gives TACCGT running 3 prime to 5 prime, so written 5 prime to 3 prime it's TGCCAT."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what 5 prime to 3 prime means.",
 a:"The numbers refer to carbons in the sugar of each nucleotide, with a prime mark to tell them apart from the base's atoms. Carbon 5 prime carries the phosphate and carbon 3 prime carries an OH, and each link in the chain joins a 3 prime OH to the next 5 prime phosphate. So every strand has a 5 prime end and a 3 prime end, and sequences are written starting from the 5 prime end. Polymerases always add new nucleotides to the free 3 prime OH, so chains grow 5 prime to 3 prime. The two strands of DNA run in opposite directions, which is why one is copied smoothly and the other in pieces."},
{p:"<b>Notice what we did.</b> We turned a phrase people repeat into atoms you can point to. Once you can picture the 3 prime OH, every rule about direction follows from where that OH is."}
]};
