window.LESSONS = window.LESSONS || {};
window.LESSONS.a8q01 = {
title: "Why is DNA a double helix?",
blocks: [
{p:"Everybody can draw the twisted ladder. It's on T shirts and logos. But ask why DNA twists, instead of lying flat like a real ladder, and most people go quiet. Here's the thing: nobody designed that shape. Water and chemistry forced it. If you can explain why, you'll understand how DNA is copied, how proteins read it, and how some cancer drugs work. So let's take the ladder apart."},

{h:"Fundamentals"},
{q:"Take it apart. What is one strand of DNA made of?",
 a:"Building blocks called nucleotides. Each one has three parts: a sugar called deoxyribose, a phosphate group, and a base (A, T, G or C). The sugar of one nucleotide links to the phosphate of the next, so the sugars and phosphates form the backbone, and the bases stick out to the side like teeth on a comb. The backbone is the same everywhere. The bases are the part that varies, and that's where the information is."},
{q:"Which parts of a nucleotide like water, and which would rather avoid it?",
 a:"The phosphates are charged and the sugars have OH groups, so the backbone is very polar and loves water. The bases are flat ring structures that are much less polar. Their flat faces are mostly carbon and hydrogen, so water would rather not touch them. Remember from Biology I: polar mixes with polar, and nonpolar surfaces get pushed together by water."},
{q:"So where should the bases end up when two strands come together?",
 a:"On the inside, tucked away from water, with the backbones on the outside facing the water. Water always wins. That's the same reason a membrane puts its fatty tails in the middle. The two strands wrap around each other so the bases are buried in the core."},
{q:"What holds the two strands together?",
 a:"Two kinds of non covalent interactions. Hydrogen bonds between paired bases, A with T and G with C, give the pairing its specificity. But the bigger contributor to stability is base stacking: the flat bases pile on top of each other like a stack of coins, held by weak attractions between their faces and by water pushing them together. The common wrong answer is that hydrogen bonds do all the work. They tell the strands which partner is correct. Stacking does much of the holding."},
{q:"Why does A pair with T and G with C, and not A with G?",
 a:"Shape and hydrogen bonding. A and G are purines, with two rings. T and C are pyrimidines, with one ring. A purine paired with a pyrimidine always spans the same width, so the ladder's rungs are all the same length. Two purines would bulge, two pyrimidines would pinch. And the hydrogen bond donors and acceptors only line up for A with T (two hydrogen bonds) and G with C (three). Structure begets function: equal rungs mean any sequence fits the same helix."},

{h:"Connecting the courses"},
{p:"Okay, now the twist itself. This is the part almost nobody explains."},
{q:"If the bases are stacked like coins, why doesn't the ladder stay flat?",
 a:"Because of a mismatch in spacing. The bases stack best when they're close together, about the thickness of one flat ring. But the sugar phosphate backbone between rungs is longer than that. A flat ladder would leave gaps between the rungs, and water would get into those gaps and touch the bases. Twisting the ladder lets the rungs slide closer while the backbone keeps its length, like twisting a rope ladder to squeeze the rungs together. The twist closes the gaps. In the common B form, the helix is right handed and makes a full turn about every ten base pairs."},
{q:"Where did you learn the chemistry that makes the backbone negative, and why does that matter?",
 a:"General Chemistry I and II: acids and pKa. The phosphate groups in the backbone have a pKa well below 7, so at body pH they've lost their protons and carry a negative charge. Two negative backbones repel each other. In the cell, positive ions like magnesium and positively charged proteins shield that charge. That's why DNA in your nucleus wraps around histones, proteins rich in the positive amino acids lysine and arginine."},
{q:"The twist creates two grooves of different widths, the major and minor groove. Why should a biologist care?",
 a:"Because that's how proteins read DNA without opening it. In the major groove, the edges of the base pairs are exposed, and each pair (A:T, T:A, G:C, C:G) shows a different pattern of hydrogen bond donors, acceptors and methyl groups. A protein can slide a helix into the groove and recognize a sequence by touch. Transcription factors work this way. The helix isn't just storage. It's a readable surface."},
{q:"Rosalind Franklin's X ray photos showed a regular, repeating pattern. Why does a regular helix matter for how DNA works?",
 a:"Because the shape is the same no matter what the sequence is. That means one set of machines, polymerases and repair enzymes, can handle every gene. It also means the information is in the order of bases, not in the shape. A stable, uniform container with variable contents is exactly what you'd want for a molecule that stores information."},
{q:"Why is a double strand better for storing information than a single strand?",
 a:"Because each strand is a backup for the other. A pairs only with T and G only with C, so if one strand is damaged, the cell can read the partner strand to repair it. A single strand would have no template for repair. And two strands bury the bases, protecting them from chemical attack."},

{h:"Predicting new cases"},
{q:"Two DNA samples are the same length. One is 60 percent G and C, the other is 40 percent. Which one needs more heat to separate its strands?",
 a:"The 60 percent GC sample. G:C pairs have three hydrogen bonds compared with two for A:T, and G:C pairs also stack more strongly. So more heat is needed to pull the strands apart. The temperature where half the DNA has separated is called the melting temperature, and it rises with GC content. That's why PCR primers are designed with GC content in mind."},
{q:"You put DNA in pure water with no salt at all. Predict what happens to its stability, and why.",
 a:"It becomes less stable and separates more easily. Without positive ions to shield them, the negative phosphates on the two strands repel each other strongly. Add salt and the ions crowd around the phosphates, cancel some of the repulsion, and the double helix is more stable."},
{q:"Doxorubicin is a cancer drug with a flat ring structure that slides between stacked base pairs. Why would that interfere with a dividing cancer cell?",
 a:"Sliding between the base pairs is called intercalation. It pushes the stacked pairs apart and distorts the helix, which gets in the way of the enzymes that copy and untangle DNA. Cells dividing rapidly copy DNA constantly, so they're hit hard. The same flat shape that lets the drug stack also explains why it affects healthy dividing cells too, like those in bone marrow."},
{q:"Is a double helix true everywhere? Think about RNA in your cells.",
 a:"No. Most RNA in a cell is a single strand. But it folds back on itself wherever it finds complementary stretches, forming short double helical regions. The same rules apply: bases stack inside, backbone faces water. So the helix isn't special to DNA. It's what any paired nucleic acid does in water."},

{h:"MCAT level"},
{mcat:{passage:"Researchers measured the melting temperature of three synthetic double stranded DNA molecules of equal length. Molecule 1 contained only A:T pairs. Molecule 2 contained 50 percent G:C pairs. Molecule 3 contained only G:C pairs. Each was measured in a low salt buffer and a high salt buffer. Melting temperature rose from Molecule 1 to Molecule 3, and every molecule melted at a higher temperature in the high salt buffer. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which best explains why Molecule 3 had the highest melting temperature?",
  choices:["A. G:C pairs form three hydrogen bonds and stack more strongly than A:T pairs","B. G and C are purines, so they fill more space","C. G:C pairs form covalent bonds between strands","D. Molecule 3 contains more phosphate groups"],
  a:"A. More hydrogen bonds and stronger stacking both add stability. B is wrong because C is a pyrimidine; every pair is one purine and one pyrimidine. C is wrong because the strands are held by non covalent interactions only. D is wrong because the molecules are the same length, so they have the same number of phosphates."},
 {q:"Why did high salt raise the melting temperature of every molecule?",
  choices:["A. Positive ions shield the negative phosphates and reduce repulsion between strands","B. Salt adds hydrogen bonds between bases","C. Salt makes the bases more polar","D. Salt breaks base stacking"],
  a:"A. The backbones are negative, and positive ions reduce their repulsion. B and C have no basis. D would lower the melting temperature, the opposite of what was seen."},
 {q:"A student claims the results prove that base sequence determines the overall shape of DNA. Which response is best?",
  choices:["A. The data show stability changes with composition, not that the shape changes","B. Correct, because G:C pairs are wider than A:T pairs","C. DNA is a right handed helix in the B form","D. Correct, because melting temperature measures the helix's diameter"],
  a:"A. The experiment measured how easily strands separate, which is stability, not shape. C is the trap: it's true that B DNA is right handed, but it doesn't address whether these data support the claim. B is wrong because every purine and pyrimidine pair has the same width. D is wrong because melting temperature measures strand separation."},
 {q:"Discrete question. A double stranded DNA sample is 30 percent A. What percent is G?",
  choices:[],
  a:"20 percent. A pairs with T, so T is also 30 percent, and A plus T is 60 percent. The remaining 40 percent is split equally between G and C, because G pairs with C. So G is 20 percent. This pairing rule is called Chargaff's rule."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why DNA is a double helix.",
 a:"DNA has a water loving backbone of sugars and phosphates and flat bases that would rather avoid water. So two strands pair up with the bases tucked inside and the backbones outside. The flat bases stack like coins, but the backbone is longer than the stack is thick, so the ladder twists to squeeze the rungs together and keep water out. Hydrogen bonds make A pair with T and G with C, so each strand is a template for the other. The result is a stable, uniform shape that protects the information and lets proteins read it through the grooves."},
{p:"<b>Notice what we did.</b> We didn't memorize the shape. We asked which parts love water and which avoid it, and the helix fell out of that one question."}
]};
