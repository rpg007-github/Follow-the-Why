window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q03 = {
title: "How does DNA copy itself?",
blocks: [
{p:"Every time one of your skin cells divides, it copies about six billion base pairs, and it does it in hours with remarkably few mistakes. When Watson and Crick published the double helix, they pointed out that the pairing rules suggested how copying might work. That's the clue. Before you learn the names of a dozen enzymes, ask the plain question: if each strand already tells you what its partner must be, what does a cell actually need to do to make a copy?"},

{h:"Fundamentals"},
{q:"If A always pairs with T and G with C, what information does one strand carry about the other?",
 a:"All of it. If one strand reads A, the partner must read T. So each strand is a template, a pattern you can use to rebuild the other. To copy DNA, the cell separates the strands and builds a new partner for each one."},
{q:"After copying, each new double helix has one old strand and one new strand. What is that called, and how was it shown?",
 a:"Semiconservative replication: half of each old molecule is kept. Meselson and Stahl showed it by growing bacteria on heavy nitrogen, then moving them to normal nitrogen. After one round of copying, all the DNA had a density halfway between heavy and light. That's exactly what you'd expect if every new molecule had one heavy old strand and one light new strand."},
{q:"What has to happen before a new strand can be built?",
 a:"The two strands have to come apart, at least locally. An enzyme called helicase walks along the DNA and pries the strands apart by breaking the hydrogen bonds between bases, using ATP to pay for it. Proteins then coat the single strands to keep them from snapping back together. The point where the strands open is called the replication fork."},
{q:"Which enzyme builds the new strand, and what does it add?",
 a:"DNA polymerase. It reads the template and adds the matching nucleotide, one at a time, to the end of the growing strand. The incoming nucleotides arrive as triphosphates, dATP, dTTP, dGTP and dCTP, carrying three phosphates each."},
{q:"Why can't DNA polymerase start a brand new strand from nothing?",
 a:"Because it can only add a nucleotide to an existing 3 prime OH group, the free OH at the end of a strand. It needs something to build on. So another enzyme, primase, lays down a short stretch of RNA called a primer. RNA polymerases can start from scratch. DNA polymerase then extends the primer, and later the RNA is removed and replaced with DNA."},

{h:"Connecting the courses"},
{q:"Is adding a nucleotide downhill? Where does the energy come from?",
 a:"Think Gibbs free energy. The 3 prime OH of the strand attacks the innermost phosphate of the incoming triphosphate. The bond forms and the outer two phosphates leave as pyrophosphate. Breaking off pyrophosphate releases energy, like ATP losing phosphates. Then another enzyme cuts the pyrophosphate into two separate phosphates, which is also downhill, and that pulls the whole reaction firmly forward. The fuel is carried by each building block itself."},
{q:"DNA polymerase only builds in the 5 prime to 3 prime direction. But the two template strands run in opposite directions. What problem does that create?",
 a:"At the fork, one new strand can be built continuously, following the fork as it opens. That's the leading strand. The other has to be built in the opposite direction, away from the fork. So it's made in short pieces, each starting from its own primer, as more template is exposed. These short pieces are Okazaki fragments, and the strand made this way is the lagging strand. DNA ligase seals the pieces together into one continuous strand."},
{q:"Unwinding a twisted helix in one spot does what to the DNA ahead of the fork?",
 a:"It overwinds it. Picture pulling apart the two strands of a twisted rope: the part ahead twists tighter. Enzymes called topoisomerases relieve that strain by cutting DNA, letting it untwist, and resealing it. Without them, the fork would jam."},
{q:"How does the polymerase keep errors so low?",
 a:"Three layers. First, correct base pairs fit the active site's shape, so wrong nucleotides are usually rejected. Structure begets function. Second, many DNA polymerases proofread: if a wrong nucleotide is added, the polymerase backs up and cuts it off with a separate 3 prime to 5 prime exonuclease activity. Third, after copying, mismatch repair proteins scan for mistakes the polymerase missed. Each layer catches errors the one before it let through."},
{q:"A bacterium has one circular chromosome with one starting point. Your chromosomes are much longer. How do your cells finish in time?",
 a:"By starting at many places at once. Each human chromosome has many origins of replication, each opening two forks that move in opposite directions. The bubbles grow until they meet. One fork at a time would take far too long for DNA this size."},

{h:"Predicting new cases"},
{q:"The very end of a linear chromosome can't be fully copied on the lagging strand. Why not, and how do some cells fix it?",
 a:"The last primer at the very tip gets removed, and there's no upstream 3 prime OH for polymerase to extend into that gap. So each round, the chromosome can get a little shorter. The ends, called telomeres, are repeated sequences that act as a buffer. An enzyme called telomerase carries its own RNA template and extends those repeats. Stem cells and many cancer cells keep telomerase active, while most body cells have little of it."},
{q:"Ciprofloxacin is an antibiotic that blocks bacterial topoisomerases. Predict what happens to a bacterium.",
 a:"Its replication forks stall because twisting strain builds up ahead of them, and the drug also traps the enzyme on cut DNA, leaving broken strands. The bacterium can't copy its chromosome and dies. It works as an antibiotic because bacterial topoisomerases differ enough from ours."},
{q:"Acyclovir, used against herpes viruses, is a nucleoside analog that lacks a 3 prime OH. What happens when a polymerase adds it?",
 a:"The chain stops. The next nucleotide needs a 3 prime OH to attack, and there isn't one. So acyclovir is a chain terminator. It's activated mostly inside infected cells, by a viral enzyme, which helps it target the virus. The same idea, a missing 3 prime OH, is used in Sanger sequencing to stop chains at known letters."},
{q:"A mutation knocks out the proofreading activity of a DNA polymerase, but leaves its building activity intact. Predict the effect.",
 a:"Copying still works at about the same speed, but the error rate rises because mistakes aren't removed. The common wrong answer is that replication stops. It doesn't. Proofreading is a quality control step, not the engine. In humans, inherited defects in proofreading or in mismatch repair raise the risk of certain cancers, including some colon cancers."},

{h:"MCAT level"},
{mcat:{passage:"A researcher adds purified DNA polymerase, a single stranded DNA template, and all four deoxynucleotide triphosphates to a test tube. In Tube 1 no primer is added, and no new DNA forms. In Tube 2 a short complementary primer is added, and new DNA forms. In Tube 3 the primer is added, but the triphosphates are replaced with monophosphates, and no new DNA forms. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why did no DNA form in Tube 1?",
  choices:["A. DNA polymerase needs an existing 3 prime OH to extend","B. The template was single stranded","C. DNA polymerase needs ATP","D. Without helicase, nucleotides cannot pair"],
  a:"A. Polymerase extends, it doesn't start. B is wrong because a single strand is exactly what a template should be. C is wrong because the energy comes from the nucleotide triphosphates. D is wrong because the template is already single stranded, so there's nothing to unwind."},
 {q:"Why did no DNA form in Tube 3?",
  choices:["A. Monophosphates lack the high energy phosphate bonds that pay for adding each nucleotide","B. Monophosphates cannot base pair","C. The primer was destroyed","D. Monophosphates lack a sugar"],
  a:"A. The energy for each new bond comes from releasing pyrophosphate. A monophosphate has nothing to release. B is wrong because the base is unchanged, so pairing is fine. C and D have no basis."},
 {q:"A student concludes from Tube 2 that replication in cells also needs no RNA. Which response is best?",
  choices:["A. In cells, primase makes the primer from RNA, so the test tube primer replaced that step","B. DNA polymerase builds in the 5 prime to 3 prime direction","C. Correct, because DNA polymerase uses deoxynucleotides","D. Correct, because ligase removes RNA"],
  a:"A. The researcher supplied the primer, so the experiment skipped the step where cells use RNA. B is the trap: true, but it doesn't address whether RNA is needed. C is wrong because the nucleotides used don't tell you how primers are made. D is wrong; ligase seals nicks, it doesn't remove RNA."},
 {q:"Discrete question. DNA from bacteria grown many generations on heavy nitrogen is moved to light nitrogen. After two rounds of replication, what fraction of the DNA molecules are hybrid density, and what fraction are light?",
  choices:[],
  a:"Half hybrid and half light. After round one, every molecule is one heavy strand and one light strand. In round two, each hybrid separates. The heavy strand pairs with a new light strand, giving a hybrid molecule. The light strand pairs with a new light strand, giving a light molecule. So two molecules become four: two hybrid, two light."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how DNA copies itself.",
 a:"Because A pairs with T and G with C, each strand of DNA spells out its partner. To copy it, the cell unzips the strands with helicase and builds a new partner for each, so every copy has one old strand and one new one. DNA polymerase adds matching nucleotides, but it can only extend an existing strand in one direction, so one new strand grows smoothly and the other is made in short pieces that get stitched together. Each nucleotide arrives carrying its own energy, as extra phosphates. Proofreading and repair catch most of the rare mistakes."},
{p:"<b>Notice what we did.</b> We started from the pairing rule and asked what a cell would need to do. Every enzyme in replication solves one specific problem that the pairing rule and the chemistry create."}
]};
