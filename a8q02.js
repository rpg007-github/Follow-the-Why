window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q02 = {
title: "Why does DNA use T instead of U?",
blocks: [
{p:"RNA uses uracil. DNA uses thymine. Most students learn that as a fact to repeat and move on. But here's the odd part: thymine is just uracil with one extra methyl group stuck on it, and the cell spends real energy and a vitamin to add that methyl. Cells don't waste effort. So what's the question you should be asking? Not \"which base goes where,\" but \"what problem does that one methyl group solve?\""},

{h:"Fundamentals"},
{q:"Take it apart. How are thymine and uracil different?",
 a:"Only by one methyl group, a CH<sub>3</sub>, on one carbon of the ring. Thymine is sometimes called 5 methyluracil for exactly that reason. Both pair with A using the same two hydrogen bonds, because the methyl sits on the edge of the ring that doesn't take part in pairing. So for pairing, they're interchangeable."},
{q:"If they pair the same way, why not just use the cheaper one everywhere?",
 a:"That's the right question. Uracil is cheaper to make, and RNA uses it happily. So DNA must be paying for thymine because of something other than pairing. The answer has to do with damage and repair, and with how long each molecule needs to last."},
{q:"What happens to cytosine, slowly, all by itself in water?",
 a:"It can lose its amino group in a reaction called deamination. Water attacks, the NH<sub>2</sub> leaves, and an oxygen takes its place. The product is uracil. This happens spontaneously in every cell, many times a day. Water always wins, eventually. And here's the danger: cytosine pairs with G, but uracil pairs with A."},
{q:"So what would happen if a deaminated C were never fixed?",
 a:"At the next round of copying, the polymerase would read the U as if it were T and put an A across from it. One daughter DNA would now carry an A:T pair where a G:C pair used to be. That's a permanent point mutation."},
{q:"Now put it together. Why is it useful that DNA never normally contains U?",
 a:"Because then any U found in DNA must be damage. The cell has an enzyme, uracil DNA glycosylase, that scans DNA, finds U, and cuts it out. Repair enzymes then fill in the correct C using the G on the other strand as a guide. If DNA used U as a normal base, the repair system couldn't tell a real U from a damaged C. Thymine marks the real ones. The methyl is a label that says \"I belong here.\""},

{h:"Connecting the courses"},
{q:"Where does the cell get the methyl group for thymine, and what vitamin is involved?",
 a:"The enzyme thymidylate synthase adds it, converting dUMP (the uracil nucleotide) into dTMP (the thymine nucleotide). The carbon comes from a folate carrier, a form of tetrahydrofolate. Folate is a B vitamin. In the process, the folate is oxidized and has to be recycled by another enzyme, dihydrofolate reductase, using NADPH. So making thymine costs carbon, electrons and a vitamin."},
{q:"Follow the electrons. In that recycling step, who loses electrons and who catches them?",
 a:"NADPH loses electrons. It hands over a hydride, a hydrogen carrying two electrons, and becomes NADP+. The oxidized folate catches the hydride and is reduced back to the usable form. When hydrogen moves, count the electrons: the hydride carries two, and a separate H+ carries none."},
{q:"Why can RNA get away with using U?",
 a:"Because RNA is a working copy, not the master file. Most messenger RNAs last minutes to hours, then get broken down. If a C in an RNA deaminates, a few faulty proteins get made, and then that RNA is gone. Nothing is passed to daughter cells. DNA has to last a lifetime and be copied faithfully, so it's worth paying for thymine. Cheap and disposable for RNA, labeled and repairable for DNA."},
{q:"Does the methyl group do anything else for DNA?",
 a:"It's on the outside edge of the base, facing the major groove, so it's one of the features proteins can feel when reading sequence. It's nonpolar, which also helps it fit among the stacked bases. But the repair argument is the main textbook explanation for why DNA uses T. Be honest: biologists still discuss how much each factor contributed in evolution."},
{q:"Cells also methylate some cytosines in DNA to turn genes off. What happens when a methylated cytosine deaminates?",
 a:"It becomes thymine, not uracil, because the methyl was already there. Now the repair system sees a G across from a T. Both are normal DNA bases, so the cell can't instantly tell which one is wrong. This is harder to repair, and in humans the sites where C sits next to G, which are often methylated, are known hot spots for C to T mutations. That's the exception that proves the rule: the U label works only when it's unambiguous."},

{h:"Predicting new cases"},
{q:"The cancer drug 5 fluorouracil blocks thymidylate synthase. Why would that hurt a rapidly dividing cancer cell?",
 a:"Without thymidylate synthase, the cell can't make enough thymine nucleotides, so it can't copy its DNA. Cancer cells copy DNA constantly, so they're especially sensitive. The cost is that healthy cells that divide rapidly, like those lining the gut and in bone marrow, are also affected, which helps explain common side effects."},
{q:"Methotrexate blocks dihydrofolate reductase. Predict the effect on thymine production.",
 a:"It drops. Each time thymidylate synthase makes thymine, folate is left in its oxidized form. Without dihydrofolate reductase, that folate can't be recycled, so the supply of usable folate runs out and thymine synthesis stalls. Two different drugs, two different enzymes, same bottleneck."},
{q:"Severe folate deficiency causes a kind of anemia with large, immature red blood cell precursors. Why would red blood cells be hit?",
 a:"Red blood cells are made in enormous numbers in the bone marrow, so their precursors divide constantly and need a steady supply of thymine to copy DNA. Without enough folate, DNA synthesis slows while the cells keep growing, so they end up large and immature. Thymine shortage is also thought to let more uracil slip into DNA. This is called megaloblastic anemia."},
{q:"Is it true everywhere? Is uracil ever deliberately put into DNA?",
 a:"Rarely, yes. Some viruses that infect bacteria use uracil in place of thymine in their DNA, and they carry ways to protect it from repair enzymes. And in your own immune cells, an enzyme deliberately converts C to U in antibody genes to create useful variation. So U in DNA is a damage signal by default, which is exactly why cells can use it on purpose in a controlled place."},

{h:"MCAT level"},
{mcat:{passage:"Researchers studied bacterial cells lacking uracil DNA glycosylase. Compared with normal cells, the mutant cells showed a higher rate of G:C to A:T mutations. A second strain, lacking the enzyme that removes uracil nucleotides from the cell's nucleotide pool, showed more uracil in its DNA but a smaller increase in mutations. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why do cells lacking uracil DNA glycosylase show more G:C to A:T mutations?",
  choices:["A. Uracil from cytosine deamination is not removed, so A is placed across from it during replication","B. Uracil forms three hydrogen bonds with G","C. Thymine is converted to uracil more often","D. DNA polymerase cannot copy uracil"],
  a:"A. Deaminated C becomes U, which pairs with A at the next replication. B is wrong: U pairs with A, not G. C is wrong: thymine doesn't turn into uracil. D is wrong: the polymerase copies U readily, which is exactly the problem."},
 {q:"In the second strain, why might extra uracil in DNA cause fewer mutations?",
  choices:["A. Uracil put in from the nucleotide pool is placed across from A, so the pairing is already correct","B. Uracil is removed faster in this strain","C. Uracil is more stable than thymine","D. The second strain has no DNA polymerase"],
  a:"A. If U is placed opposite A, the information is unchanged, since U and T pair the same way. B is not supported by the passage. C is wrong and irrelevant. D would mean no DNA could be copied at all."},
 {q:"Which statement best explains why DNA uses thymine rather than uracil?",
  choices:["A. It lets repair enzymes tell damaged cytosine apart from a normal base","B. Thymine pairs with adenine","C. Thymine is made from uracil nucleotides","D. Thymine forms more hydrogen bonds than uracil"],
  a:"A. The methyl label makes any U in DNA recognizable as damage. B is the trap: it's true, but uracil pairs with adenine too, so it doesn't explain the choice. C is true but describes how thymine is made, not why it's used. D is false; both form two hydrogen bonds with A."},
 {q:"Discrete question. A cytosine on the template strand deaminates and is not repaired. After two rounds of replication, how many of the four resulting DNA molecules still have a normal G:C pair at that site?",
  choices:[],
  a:"Two. In round one, the strand with U gets an A across from it, making a U:A molecule, while the partner G strand gets a normal C, making a G:C molecule. In round two, the G:C molecule makes two normal G:C molecules. The U:A molecule makes one U:A and one T:A. So two of four are normal, one still carries the U, and one carries a permanent T:A pair, which is now a true mutation that repair can no longer recognize."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why DNA uses T instead of U.",
 a:"Thymine is just uracil with a methyl group added, and both pair with A the same way. The problem is that cytosine slowly breaks down into uracil on its own, and uracil pairs with the wrong partner. Because DNA never normally contains U, any U the cell finds there must be damage, and an enzyme cuts it out. If DNA used U as a normal base, the cell couldn't tell real from damaged. RNA is temporary, so it can use cheaper uracil, but DNA has to last a lifetime."},
{p:"<b>Notice what we did.</b> When the cell pays extra for something, ask what problem the payment solves. Here a single methyl group turned out to be a label for repair."}
]};
