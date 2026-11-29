window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q15 = {
title: "What is PCR, and why does it work?",
blocks: [
{p:"A crime lab can take a few cells from a coffee cup and identify who drank from it. A clinic can tell from a swab whether a virus is in your nose. In both cases, the starting amount of DNA is far too small to see or measure. So how do you make billions of copies of one gene, in a small tube, in about an hour? The trick is called the polymerase chain reaction, PCR, and every step of it is something you already learned. Let's put the pieces together."},

{h:"Fundamentals"},
{q:"In plain words, what does PCR do?",
 a:"It copies one chosen stretch of DNA over and over, doubling the amount each round. Start with one copy, and after one round you have two, then four, then eight. After 30 rounds you have about a billion copies of just that stretch, enough to see, measure or sequence."},
{q:"What do you need in the tube?",
 a:"Five things: the template DNA you want to copy; two short primers, single stranded pieces of DNA that match the two ends of your target; a DNA polymerase; the four nucleotide building blocks, dATP, dCTP, dGTP and dTTP; and a buffer with magnesium ions, which the polymerase needs to work. Then a machine that changes the temperature on a schedule."},
{q:"What are the three temperature steps in each cycle?",
 a:"First, heat to about 94 to 98 degrees Celsius to separate the two DNA strands. That's denaturing. Second, cool to roughly 50 to 65 degrees so the primers can stick to their matching sequences. That's annealing. Third, warm to about 72 degrees so the polymerase can extend each primer, building a new strand. That's extension. Repeat 25 to 35 times."},
{q:"Remind yourself from Biology I: why does DNA polymerase need a primer at all?",
 a:"DNA polymerase can't start a strand from nothing. It can only add a nucleotide to an existing 3' end that has a free hydroxyl group. In your cells, a short RNA primer made by primase gives it that starting point. In PCR, you supply short DNA primers instead. That limitation is exactly what lets you choose which stretch gets copied: polymerase starts only where you put a primer."},
{q:"Why use two primers, one for each strand?",
 a:"DNA strands run in opposite directions, and polymerase builds only in the 5' to 3' direction. One primer sits on the top strand at one end of the target, pointing inward. The other sits on the bottom strand at the other end, also pointing inward. Each new strand made from one primer contains the binding site for the other primer, so the region between them gets copied again and again."},

{h:"Connecting the courses"},
{p:"So, why does heat separate DNA strands without destroying them? Go back to bond types from General Chemistry."},
{q:"Heating to 95 degrees separates the strands. Why doesn't it break the DNA into pieces?",
 a:"Because two different kinds of bonds hold DNA together. The two strands are held to each other by noncovalent forces: hydrogen bonds between base pairs and stacking between neighboring bases. Those are weak individually and come apart with heat. Each strand's backbone is held together by covalent phosphodiester bonds, which are much stronger and survive the heat. So heat unzips the ladder without snapping the rails."},
{q:"A stretch of DNA rich in G and C needs a higher temperature to separate than one rich in A and T. Why?",
 a:"A G to C pair makes three hydrogen bonds, while an A to T pair makes two. G to C pairs also stack more strongly with their neighbors. More noncovalent attraction means more heat is needed to pull the strands apart. The same logic tells you to design primers with a balanced mix of bases, so they stick at a sensible temperature."},
{q:"Your own DNA polymerase would be destroyed at 95 degrees. What polymerase does PCR use, and where did it come from?",
 a:"Taq polymerase, from a bacterium called Thermus aquaticus that lives in hot springs. Its proteins evolved to stay folded at high temperatures, so the enzyme survives the heating step every cycle and works best near 72 degrees. Before it was used, researchers had to add fresh enzyme after every heating step. Structure begets function: a protein built for a hot spring is built for PCR."},
{q:"At the annealing step, why do primers stick to the template instead of the two long template strands just zipping back together?",
 a:"Because primers are in huge excess. There are vastly more primer molecules than template strands, and short primers find their matching sequence quickly. Long strands take longer to line up along their whole length. So nearly every template strand gets a primer before it can rejoin its partner. It's a race, and you rig it by adding far more primer."},

{q:"Why is magnesium in the buffer?",
 a:"DNA polymerase uses magnesium ions in its active site. The positive magnesium helps position the negatively charged phosphates of the incoming nucleotide and makes the 3' OH a better attacker. Leave magnesium out and the polymerase barely works, even with everything else present."},

{h:"Predicting new cases"},
{q:"If PCR doubles DNA every cycle, how many copies of a target do you get from one starting molecule after 30 cycles?",
 a:"Two raised to the 30th power, about 1.07 billion. That's the power of doubling. In practice efficiency drops in later cycles, as primers and nucleotides get used up and the polymerase can't keep up, so the curve levels off. The common wrong answer is 60, from adding two each cycle instead of doubling."},
{q:"You want to test for an RNA virus. PCR copies DNA. What step do you add?",
 a:"First copy the viral RNA into DNA using reverse transcriptase, an enzyme that makes DNA from an RNA template. Then run PCR on that DNA. Many viral tests also measure the DNA as it builds up, cycle by cycle, using fluorescence. The fewer cycles it takes to cross a set level, the more virus was in the sample."},
{q:"A primer is designed with its last base mismatched to the template. Predict what happens.",
 a:"Polymerase extends only from a 3' end that pairs properly with the template. A mismatch at the 3' end makes extension inefficient, so little or no product forms. A mismatch near the 5' end matters much less, since the polymerase never needs to start there. Labs use this to detect a single base difference, with primers whose 3' ends match only one version of a gene."},
{q:"Taq polymerase lacks proofreading. When would that matter?",
 a:"When you need the copy to be exactly right, like cloning a gene to make a protein. Without proofreading, Taq leaves an occasional wrong base, and errors made early get copied in every later cycle. For detecting whether a sequence is present, that's fine. For accurate copies, labs use heat stable polymerases from other microbes that do proofread."},

{h:"MCAT level"},
{mcat:{passage:"Two PCR reactions target the same 500 base pair region of a gene. Reaction 1 uses an annealing temperature of 55 degrees Celsius. Reaction 2 uses 40 degrees. After 30 cycles, products are separated by gel electrophoresis. Reaction 1 shows a single band at 500 base pairs. Reaction 2 shows the 500 base pair band plus several extra bands of other sizes. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does Reaction 2 produce extra bands?",
  choices:["A. Taq polymerase denatures at 40 degrees","B. At low temperature, primers stick to partly matching sequences elsewhere in the DNA","C. Lower temperature increases the number of cycles","D. The template DNA breaks into fragments at 40 degrees"],
  a:"B. At a lower temperature, even a primer bound with some mismatches stays put long enough to be extended, so other sites get copied. At 55 degrees, only well matched binding holds. A is wrong, since Taq survives far hotter conditions. C and D are not how temperature works here."},
 {q:"Which change to Reaction 1 would raise the temperature needed for the primers to anneal?",
  choices:["A. Making the primers shorter","B. Replacing several A and T bases in the primers with G and C","C. Adding more template DNA","D. Using fewer cycles"],
  a:"B. More G to C pairs mean more hydrogen bonds and stronger stacking, so the primers stay bound at higher temperatures. A does the opposite. C and D change how much product forms, not how tightly primers bind."},
 {q:"A student explains the single band in Reaction 1 this way. Which explanation is correct and actually accounts for it?",
  choices:["A. DNA polymerase builds new strands in the 5' to 3' direction","B. Hydrogen bonds between strands break at high temperature","C. At 55 degrees, primers remain bound only where they match the target closely","D. PCR doubles the amount of target DNA each cycle"],
  a:"C. Specific binding at the higher temperature explains why only one product formed. A, B and D are all true facts about PCR, but none explains the single band versus multiple bands. That's the true but doesn't answer the question trap."},
 {q:"Discrete question. A sample starts with 10 copies of a target. Assuming perfect doubling, how many copies are present after 20 cycles?",
  choices:[],
  a:"10 times 2 to the 20th. Two to the 20th is 1,048,576, so the answer is about 10.5 million copies. A quick check: two to the 10th is about a thousand, so two to the 20th is about a million, times 10 is about 10 million."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what PCR is and why it works.",
 a:"PCR is a way to make billions of copies of one chosen piece of DNA in a tube. You heat the DNA so its two strands come apart, then cool it so short matching pieces called primers stick to each end of the region you want. A heat tolerant enzyme from a hot spring bacterium then builds a new strand starting from each primer. Each round doubles the amount, so 30 rounds turns one copy into about a billion. That's how labs detect viruses or identify people from tiny samples."},
{p:"<b>Notice what we did.</b> We didn't learn anything new. We took facts you already had, that heat breaks weak bonds but not strong ones and that polymerase needs a primer, and asked what you could build from them."}
]};
