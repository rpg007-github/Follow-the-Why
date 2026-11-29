window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q04 = {
title: "Why does every polymer have a direction?",
blocks: [
{p:"Proteins have an N terminus and a C terminus. DNA has a 5 prime end and a 3 prime end. Starch and glycogen have a reducing end and nonreducing ends. Three courses, three sets of vocabulary, and students usually learn them as three separate facts. But they're one fact. So what's the question you should be asking? Not \"what are the ends called,\" but \"why does a chain built from these pieces have ends that are different at all?\""},

{h:"Fundamentals"},
{q:"What is a polymer, in plain words?",
 a:"A long molecule made by linking many smaller units, called monomers, in a row. Proteins are polymers of amino acids. DNA and RNA are polymers of nucleotides. Starch, glycogen and cellulose are polymers of sugars. Fats are not polymers; they're built from a few pieces, not a long repeating chain."},
{q:"How are monomers joined? Name the reaction from Biology I.",
 a:"By condensation, also called dehydration synthesis. An OH from one monomer and an H from another leave as water, and a new covalent bond forms between them. Breaking the bond by adding water back is hydrolysis."},
{q:"Take an amino acid apart. Which two groups react to make a peptide bond?",
 a:"Every amino acid has an amino group on one side and a carboxyl group on the other. A peptide bond forms when the carboxyl of one amino acid joins the amino group of the next. That leaves one end of the chain with a free amino group, the N terminus, and the other end with a free carboxyl, the C terminus."},
{q:"Here's the key question. If each link joins a carboxyl to an amino group, what kind of end is always left over?",
 a:"Each monomer has two different reactive ends, call them head and tail, and each bond always joins a head to a tail. So no matter how long the chain grows, there's one unused head at one end and one unused tail at the other. The two ends are chemically different. That's direction. It's like a line of train cars with a hook on the front and a loop on the back: the whole train has a front and a back."},
{q:"Could you build a polymer with no direction?",
 a:"Yes, if every monomer were the same at both ends, like a chain of identical links with no front or back. Some synthetic plastics come close. Biological polymers don't, because their monomers have two different functional groups. That's not a flaw. It's what makes them readable in one direction."},

{h:"Connecting the courses"},
{q:"In DNA, which two groups make the link, and what ends do they leave?",
 a:"The phosphate attached to the 5 prime carbon of one nucleotide's sugar bonds to the OH on the 3 prime carbon of the next sugar. So one end of the strand has a free 5 prime phosphate and the other a free 3 prime OH. Same logic as proteins, different functional groups."},
{q:"In a sugar polymer like glycogen, what's different about the two ends?",
 a:"The links are glycosidic bonds, usually from carbon 1 of one glucose to carbon 4 of the next. Carbon 1 is the special carbon, the one that was the aldehyde in the open chain form from Organic Chemistry. At one end, carbon 1 is free and can still open up and act as a reducing sugar. That's the reducing end. The other end has a free carbon 4 OH and is the nonreducing end. Glycogen is branched, so it has one reducing end and many nonreducing ends."},
{q:"Water always wins. If hydrolysis is downhill, how does the cell ever build polymers?",
 a:"It couples the uphill step to something downhill. The cell first activates each monomer. Amino acids are attached to tRNAs using ATP. Nucleotides arrive as triphosphates. Glucose is attached to UDP to make UDP glucose before it's added to glycogen. In each case the activated monomer carries the energy that pays for the new bond. And notice: the activated group sits at one specific end, so the chain can only grow at one end. Direction and energy are linked."},
{q:"Why does it matter for information that a polymer has a direction?",
 a:"Because a message has to be read in order. The sequence GAT read one way is not the same as TAG. Enzymes that copy DNA, make RNA or make protein all bind the chain in one orientation and move one way. Direction turns a string of letters into a sentence."},
{q:"Two DNA strands pair with their directions opposite each other. Why antiparallel and not parallel?",
 a:"Because of geometry. For the bases to line up with their hydrogen bond donors and acceptors facing each other, and for the backbones to fit the helix, one strand has to run 5 prime to 3 prime while its partner runs 3 prime to 5 prime. Parallel strands wouldn't put the bases in the right positions. Structure begets function."},

{h:"Predicting new cases"},
{q:"Glycogen phosphorylase removes glucose units only from nonreducing ends. Why does a highly branched molecule make sense for a fuel you need fast?",
 a:"More branches mean more nonreducing ends, and every end is a place an enzyme can work at the same time. So a branched molecule releases glucose much faster than one long chain could. That's why muscle and liver store glycogen as a tree, not a rope. Plant starch is also partly branched, but less so."},
{q:"In Cori disease, a type of glycogen storage disease, the debranching enzyme doesn't work. Predict what glycogen looks like.",
 a:"Phosphorylase trims the outer chains back toward the branch points, then stalls, because the branches can't be removed. So glycogen builds up with abnormally short outer branches, and less glucose can be released. Patients can have low blood sugar between meals and an enlarged liver. The direction of the chain decides where the enzyme can and can't go."},
{q:"Many proteins that are sent out of the cell carry a short signal at the N terminus. Why would the N terminus be a good place for it?",
 a:"Because proteins are built starting at the N terminus. The signal appears first, while the rest of the protein is still being made, so the cell can recognize it early and steer the growing chain toward the right membrane. Direction of synthesis decides which end shows up first."},
{q:"Is it true everywhere? Cytoskeleton filaments like actin and microtubules have plus and minus ends. Is that the same idea?",
 a:"Same idea, bigger scale. These filaments are built from protein subunits that are shaped differently front and back, and they all stack facing the same way. So the filament has two different ends, which grow at different rates. Motor proteins walk toward one end, which lets cells move cargo in a set direction. The analogy stops working here: these subunits are held by non covalent contacts, not covalent bonds, so the filament can grow and shrink quickly."},

{h:"MCAT level"},
{mcat:{passage:"A tripeptide was made from glycine, alanine and serine. Treatment with a reagent that labels only free amino groups at the end of a chain labeled glycine. Treatment with an enzyme that removes amino acids one at a time from the carboxyl end released serine first. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the sequence of the tripeptide, written from N terminus to C terminus?",
  choices:["A. Gly Ala Ser","B. Ser Ala Gly","C. Ala Gly Ser","D. Gly Ser Ala"],
  a:"A. The free amino end is glycine, so glycine is at the N terminus. Serine is removed first from the carboxyl end, so it's at the C terminus. Alanine is in the middle. B is the same peptide written backward, which would place the free amino group on serine. C and D contradict one of the two results."},
 {q:"Why does the chain have two chemically different ends?",
  choices:["A. Each peptide bond joins a carboxyl group to an amino group, leaving one of each unpaired","B. Glycine has no side chain","C. Peptide bonds are planar","D. Serine has a polar side chain"],
  a:"A. Head to tail linking always leaves one free head and one free tail. B is the trap: true, glycine's side chain is just a hydrogen, but it doesn't explain why the chain has direction. C is true but explains bond shape, not direction. D is also true but irrelevant."},
 {q:"If the tripeptide is completely hydrolyzed, how many water molecules are used?",
  choices:["A. Two","B. Three","C. One","D. Four"],
  a:"A. Three amino acids are joined by two peptide bonds, and each hydrolysis uses one water. B is the common error of counting monomers instead of bonds."},
 {q:"Discrete question. Write the DNA strand 5 prime ATGC 3 prime as its partner strand, also written 5 prime to 3 prime.",
  choices:[],
  a:"5 prime GCAT 3 prime. Pair each base first: A with T, T with A, G with C, C with G, giving TACG running 3 prime to 5 prime, because partner strands are antiparallel. Then flip it so it reads 5 prime to 3 prime: GCAT. The common wrong answer is TACG, which has the right pairs but the wrong direction."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why every biological polymer has a direction.",
 a:"Biological polymers are built from monomers that have two different reactive ends, like a head and a tail. Each bond joins the head of one monomer to the tail of the next. So the finished chain always has an unused head at one end and an unused tail at the other, and those ends are chemically different. In proteins they're the N and C termini, in DNA the 5 prime and 3 prime ends, and in glycogen the reducing and nonreducing ends. Enzymes use that direction to read, build and break chains in order."},
{p:"<b>Notice what we did.</b> Three courses gave us three sets of names for the same thing. We took the monomer apart, found its two different ends, and the rule for all three fell out."}
]};
