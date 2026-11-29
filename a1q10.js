window.LESSONS = window.LESSONS || {};
window.LESSONS.a1q10 = {
title: "If weak bonds are so weak, how do they hold anything together?",
blocks: [
{p:"Your cell membranes have no covalent bonds holding one lipid to the next. A folded protein keeps its shape mostly through weak attractions. The two strands of your DNA are held together by bonds that break apart with a bit of heat. An antibody grabs a virus without a single covalent link. If these bonds are so weak, why doesn't everything fall apart? And here's the better question: why would life build so much out of weak bonds on purpose? Let's reason it out."},

{h:"Fundamentals"},
{q:"What are the main kinds of weak interactions in biology?",
 a:"Four. Hydrogen bonds, between a hydrogen on oxygen or nitrogen and a lone pair nearby. Ionic interactions, between opposite charges, like a positive and a negative side chain. Van der Waals interactions, brief attractions between atoms that are very close together, caused by momentary uneven spreads of electrons. And the hydrophobic effect, where water pushes nonpolar groups together. Together they're called noncovalent interactions, because no electrons are shared between the partners."},
{q:"How weak is weak?",
 a:"Each one is roughly 1 to 5 kilocalories per mole, compared with around 80 to 110 for a typical covalent bond. At body temperature, the random jostling energy of molecules is about 0.6 kilocalories per mole. So a single weak bond is only a few times stronger than ordinary heat jiggling. That's why weak bonds are always breaking and reforming."},
{q:"So how can weak bonds hold anything together?",
 a:"By numbers. One weak bond breaks easily, but a protein or DNA strand forms hundreds of them at once. To separate the parts, many of them would have to break at the same moment, which almost never happens by chance. Think of Velcro. One hook pulls free with no effort, but a whole strip holds. Where the analogy helps even more: you peel Velcro from the edge, one row at a time, and that's exactly how enzymes like helicase open DNA, a few base pairs at a time."},
{q:"If one bond breaks, why doesn't the whole structure come apart?",
 a:"Because its neighbors still hold the parts in place, so the broken bond is right next to its partner and quickly reforms. A structure held by many weak bonds is constantly flickering, with a few bonds open at any moment, but it stays together overall. A common wrong answer is that weak bonds must make a structure unstable. They make it flexible, not fragile."},

{p:"So many weak bonds add up to a strong hold. Now let's connect that to free energy, because the reason weak bonds work is really about Gibbs free energy."},

{h:"Connecting the courses"},
{q:"In General Chemistry II you learned that delta G equals delta H minus T times delta S. How does the hydrophobic effect fit that equation?",
 a:"Water molecules next to a nonpolar surface can't hydrogen bond in every direction, so they're forced into more ordered arrangements. That's low entropy. When nonpolar groups cluster together, less surface touches water, and those water molecules are freed to move around. Entropy goes up, so the minus T times delta S term makes delta G negative. The oily parts aren't strongly attracted to each other. Water is pushing them together. Water always wins."},
{q:"How stable is a folded protein compared with its unfolded form?",
 a:"Surprisingly little. A folded protein typically forms hundreds of weak interactions, but the unfolded chain also makes many weak interactions with water and has much more freedom of movement. The difference between folded and unfolded is often only around 5 to 15 kilocalories per mole, about the size of a few hydrogen bonds. Proteins are only barely stable, which is why a fever, a change in pH or a single mutation can unfold them."},
{q:"Why would cells build so much from weak bonds on purpose?",
 a:"Because weak bonds are reversible. A cell needs to copy DNA, so the strands have to come apart. An enzyme has to let go of its product. A hormone has to leave its receptor so the signal can end. A membrane has to bend, fuse and reseal. All of that requires connections that can break without an enzyme cutting covalent bonds. Covalent bonds make the permanent skeleton, and weak bonds make the parts that move."},
{q:"An enzyme or antibody binds its partner tightly and specifically. How do weak bonds give specificity?",
 a:"Each weak bond only works at short range and in the right orientation. A hydrogen bond needs a donor lined up with an acceptor. Van der Waals contacts need surfaces that touch closely. So a partner binds tightly only if many contacts line up at once, which happens only when the shapes fit. Hand and glove: the right hand slips in and touches the glove everywhere. A wrong molecule might make a few contacts, but not enough to stay."},

{q:"Do weak interactions need water around them to work?",
 a:"It depends on the kind. Hydrogen bonds, ionic interactions and van der Waals contacts work with or without water, though water competes with the first two. The hydrophobic effect only exists because of water. No water, no push."},

{h:"Predicting new cases"},
{q:"In sickle cell disease, one amino acid in hemoglobin changes from glutamate, which is charged, to valine, which is nonpolar. Using weak bonds, why does that cause hemoglobin to clump?",
 a:"The new valine puts a nonpolar patch on the outside of the protein, where water surrounds it. When hemoglobin has released its oxygen, that patch fits into a nonpolar pocket on a neighboring hemoglobin. The hydrophobic effect pushes them together, and the molecules stack into long fibers. The fibers bend red blood cells into a sickle shape, which can block small blood vessels. One amino acid, one new weak contact, multiplied across millions of molecules."},
{q:"Geckos can walk up glass. Their toes have millions of tiny hairs that branch into even tinier tips. Predict how weak bonds explain this.",
 a:"Each tiny tip gets close enough to the glass for van der Waals attractions, which only work when surfaces are extremely close. Each attraction is tiny, but millions of tips add up to enough force to hold the gecko's weight. And because they're weak, the gecko can peel its toe off by changing the angle, like Velcro from the edge. Researchers think van der Waals forces do most of the work, though moisture may contribute too."},
{q:"A drug binds its target with three hydrogen bonds. A chemist removes one OH group so only two can form. Predict what happens to binding.",
 a:"Binding gets weaker, and by more than you might expect. Binding strength depends exponentially on the free energy, so a change of about 1.4 kilocalories per mole at room temperature changes binding about tenfold. Losing one well placed hydrogen bond can make a drug many times weaker. This is why medicinal chemists test small changes one at a time. But be careful: removing a group also changes how the drug interacts with water, so the actual effect has to be measured."},
{q:"Is it true everywhere that weak bonds hold cells together? Test it on a bacterium, a plant and a neuron.",
 a:"Yes. A bacterium's membrane is held by the hydrophobic effect, just like yours. A plant's cellulose fibers are held side by side by hydrogen bonds between the chains, which is part of why wood is strong. A neuron releases neurotransmitters that bind their receptors with weak bonds and then let go, so the signal can stop. The same four interactions run every cell, from the membrane to the message."},

{q:"Why does heating an egg white turn it solid and white?",
 a:"Heat breaks the weak bonds that hold the egg's proteins folded. The unfolded proteins expose their nonpolar insides, which stick to each other, and the proteins tangle into a solid network that scatters light. You can't unboil an egg, because the proteins have found new, tangled partners."},

{h:"MCAT level"},
{mcat:{passage:"A drug was designed to bind the active site of an enzyme. In the crystal structure, the drug forms three hydrogen bonds with the enzyme and places a ring of carbons into a nonpolar pocket. Researchers made two altered drugs. Analog 1 lacked one OH group that formed a hydrogen bond. Analog 2 had a charged group added to the carbon ring. Both analogs bound the enzyme more weakly than the original drug, and analog 2 bound most weakly. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does analog 1 bind more weakly?",
  choices:["A. It has lost one hydrogen bond, so the binding free energy is less favorable","B. It has fewer carbon atoms","C. Hydrogen bonds repel the enzyme","D. It forms a covalent bond with the enzyme"],
  a:"A. Each weak interaction contributes to binding, and losing one makes binding less favorable. B isn't the change described. C is backward. D isn't described and would make binding stronger, not weaker."},
 {q:"Why does adding a charged group to the carbon ring weaken binding so much?",
  choices:["A. The charged group is too heavy","B. A charged group prefers water, so burying it in a nonpolar pocket costs a lot of energy","C. Charged groups can't form any interactions","D. The ring becomes too small"],
  a:"B. A charged group is surrounded by water when the drug is free. Moving it into a nonpolar pocket strips away that water with nothing to replace it. That's a big energy cost. C is false, since charged groups form strong ionic interactions when a partner is present. A and D aren't supported."},
 {q:"A student argues that analog 2 binds weakly because the original drug's ring is made of carbon. Why is this not a good explanation?",
  choices:["A. The ring isn't made of carbon","B. It's true, but both drugs have that carbon ring; the difference is the added charge","C. Carbon is polar","D. Carbon rings can't bind proteins"],
  a:"B. This is the true but doesn't answer the question trap. The ring is carbon in both molecules, so the carbon can't explain why one binds more weakly. Look for what changed between the two. A, C and D are false."},
 {q:"Discrete question. At room temperature, a change in binding free energy of about 1.4 kilocalories per mole changes binding strength about tenfold. If analog 1 binds 2.8 kilocalories per mole less favorably than the original drug, how much more weakly does it bind?",
  choices:[],
  a:"About 100 fold. 2.8 divided by 1.4 is 2, so the change is two steps of tenfold: 10 times 10 gives 100. This is why a single missing hydrogen bond, or a single misplaced charge, can turn a good drug into a poor one."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how weak bonds can hold anything together.",
 a:"A single weak bond, like a hydrogen bond, is barely stronger than the random jiggling of molecules, so it breaks and reforms all the time. But a protein, a DNA molecule or a membrane forms hundreds of them at once, and they'd all have to break together for the structure to fall apart, which almost never happens. It's like Velcro: one hook is nothing, but a whole strip holds, and you can still peel it from the edge. Because weak bonds only form when shapes fit, they also make binding specific. And because they're reversible, cells can unzip DNA, release signals and reshape proteins without cutting anything."},
{p:"<b>Notice what we did.</b> We turned a weakness into a reason. When a fact seems like a flaw, ask what job it makes possible."}
]};
