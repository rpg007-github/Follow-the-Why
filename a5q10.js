window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q10 = {
title: "How does an enzyme lower the activation energy?",
blocks: [
{p:"Every textbook says an enzyme lowers the activation energy. Fine. But how? An enzyme doesn't have a motor or a battery. It can't push molecules with extra energy, and it comes out of the reaction unchanged. It's just a folded chain of amino acids. So what can a folded chain actually do to make a slow reaction a million times faster? Let's take the problem apart."},

{h:"Fundamentals"},
{q:"What is the activation energy, in plain words?",
 a:"It's the height of the energy hill a reaction has to climb before it can roll down to products. At the top of the hill is the transition state, an unstable arrangement where old bonds are partly broken and new ones partly formed. The higher the hill, the fewer molecules have enough energy to get over it each second, and the slower the reaction."},
{q:"Does an enzyme add energy to get molecules over the hill?",
 a:"No. That's the most common wrong answer. An enzyme doesn't supply energy. It provides a different path with a lower hill. It does that by making the transition state more stable, so it takes less energy to reach. The overall ΔG of the reaction stays the same."},
{q:"Name the main tricks an enzyme uses.",
 a:"Holding reactants close together and lined up correctly, which is proximity and orientation. Stabilizing the transition state with well placed charges and hydrogen bonds. Donating or accepting protons at the right moment, called acid base catalysis. Forming a temporary covalent bond with the substrate, called covalent catalysis. And using metal ions to hold charges or activate water. Most enzymes combine several of these."},
{q:"Why does simply holding two molecules together speed up a reaction?",
 a:"In solution, two reactants have to find each other, and then meet with exactly the right parts facing each other. Most collisions are wasted. An enzyme binds both and holds them in the right orientation, so the reaction no longer depends on a lucky collision. Think of it as the difference between two people trying to shake hands in a crowded room and two people already standing face to face."},

{p:"So an enzyme is a carefully arranged set of chemical groups that makes the transition state easier to reach. Now let's look at the chemistry behind each trick."},

{h:"Connecting the courses"},
{q:"From General Chemistry, how much faster does a reaction get if you lower the activation energy a little?",
 a:"A lot, because the rate depends exponentially on the activation energy, from the Arrhenius equation. At room temperature, lowering the barrier by about 5.7 kJ per mole speeds the reaction about tenfold. Lower it by about 34 kJ per mole and the reaction is about a million times faster. So an enzyme doesn't need to remove the hill, just shave it down. A few well placed hydrogen bonds can do that."},
{q:"Chymotrypsin, a digestive enzyme, uses a serine, a histidine and an aspartate in its active site. Using Organic Chemistry, how does that trio break a peptide bond?",
 a:"Serine's OH is normally a weak nucleophile. Histidine, with its pKa near 6, pulls the proton off serine's OH, which makes serine's oxygen far more reactive. Aspartate holds histidine in the right orientation and helps stabilize its positive charge. The activated serine attacks the carbonyl carbon of the peptide bond, forming a temporary covalent bond with the substrate. When hydrogen moves, count the electrons: histidine takes a bare H+, no electrons, while serine's oxygen keeps the electron pair it uses to attack."},
{q:"What is the oxyanion hole, and what does it stabilize?",
 a:"When serine attacks the carbonyl carbon, the C=O becomes a C to O single bond, and the oxygen picks up a negative charge. That's the high energy step. The oxyanion hole is a pocket where backbone N to H groups point at that oxygen and hydrogen bond to it, stabilizing the negative charge. That stabilization is transition state stabilization, right there in plain sight."},
{q:"Carbonic anhydrase turns carbon dioxide and water into bicarbonate very fast. It has a zinc ion in its active site. What does the zinc do?",
 a:"Zinc is a positive metal ion that holds a water molecule. The positive charge pulls electron density from the water's oxygen, which makes that water much easier to deprotonate. That leaves a hydroxide bound to zinc, right next to where carbon dioxide binds. Hydroxide is a far better nucleophile than water, so it attacks the carbon dioxide quickly. This matters for carrying carbon dioxide in the blood and for the pH of the blood."},

{q:"Where does the enzyme reaction happen, and why does the inside of an active site differ from bulk water?",
 a:"In a pocket or cleft, often partly sealed off from water. Inside, charges are not shielded by water as strongly, so an ionic interaction or a hydrogen bond can be much stronger than in solution. Side chain pKa values can shift too. An enzyme builds a small chemical environment that couldn't exist in open water, which is part of how it stabilizes the transition state."},

{h:"Predicting new cases"},
{q:"Researchers replace chymotrypsin's serine with alanine. Predict what happens.",
 a:"Activity drops dramatically, because alanine has no OH to attack the substrate. The enzyme may still bind its substrate, since binding uses the pocket, but catalysis fails. A tempting wrong answer is that the enzyme can't fold. Serine and alanine are about the same size, so the shape is usually fine. It's the chemistry that's gone."},
{q:"Nerve agents and some insecticides, called organophosphates, react with a serine in acetylcholinesterase, the enzyme that clears acetylcholine at synapses. Predict the effect.",
 a:"The organophosphate forms a stable covalent bond to the active site serine, so the enzyme is stuck and can't break down acetylcholine. Acetylcholine builds up at synapses and keeps stimulating muscles and glands, leading to twitching, excess secretions and, at high doses, failure of the breathing muscles. It's the covalent catalysis trick turned against the enzyme: the reaction starts but never finishes."},
{q:"Aspirin and penicillin also work by attaching to a serine in their target enzymes. What do they have in common with organophosphates?",
 a:"All three take advantage of an enzyme's reactive serine. Aspirin transfers an acetyl group to a serine in cyclooxygenase, blocking the enzyme that makes prostaglandins. Penicillin's strained ring reacts with a serine in the bacterial enzymes that build cell walls, blocking them. In each case, the very group the enzyme uses for catalysis becomes its weak point."},
{q:"Is transition state stabilization true everywhere, even in enzymes made of RNA?",
 a:"Yes. Ribozymes, like the RNA at the heart of the ribosome that forms peptide bonds, also speed reactions by positioning reactants and stabilizing transition states, though with fewer kinds of chemical groups than proteins have. The ribosome's power seems to come mostly from holding the two substrates in exactly the right place. The principle is chemical, not specific to proteins."},

{q:"Why does an enzyme work best at a particular pH?",
 a:"Because its catalytic groups have to be in the right protonation state. In chymotrypsin, histidine must be unprotonated to pull a proton from serine. Lower the pH well below histidine's pKa and histidine is already protonated, so it can't act as a base, and activity falls. Pepsin in the stomach uses aspartates and works best near pH 2. Each enzyme's best pH reflects the chemistry of its active site."},

{h:"MCAT level"},
{mcat:{passage:"Researchers make three mutants of a serine protease. In mutant 1, the active site serine is replaced with alanine. In mutant 2, the histidine is replaced with alanine. In mutant 3, a backbone group that forms part of the oxyanion hole is disrupted. All three bind the substrate about as well as the normal enzyme. All three show large drops in the rate of peptide bond cleavage. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What do the binding results tell you?",
  choices:["A. The mutations mainly affect catalysis rather than substrate binding","B. The mutants are unfolded","C. Binding requires serine and histidine","D. The substrate is a protein"],
  a:"A. Binding is normal, so the pocket that holds the substrate is intact, but the chemistry is broken. B is wrong because unfolded enzymes wouldn't bind normally. C is contradicted by the data. D is the trap: it's true that the substrate is a protein, but it doesn't answer what the binding results show."},
 {q:"Why does replacing histidine reduce activity?",
  choices:["A. Histidine forms the peptide bond","B. Histidine is needed to remove serine's proton, activating it as a nucleophile","C. Histidine provides the negative charge","D. Histidine binds the substrate"],
  a:"B. Histidine acts as a base, pulling a proton from serine so serine can attack. A is wrong because the enzyme breaks peptide bonds, it doesn't form them. C is wrong because histidine becomes positive, not negative. D is contradicted by the normal binding."},
 {q:"Why does disrupting the oxyanion hole slow the reaction?",
  choices:["A. It removes the stabilization of the negative charge that develops on the substrate oxygen in the transition state","B. It prevents the enzyme from binding water","C. It changes the reaction's ΔG","D. It makes the product bind more tightly"],
  a:"A. Without the hydrogen bonds that cradle the negative oxygen, the transition state is higher in energy, so the hill is taller. C is wrong because enzymes never change ΔG. B and D aren't supported by the passage."},
 {q:"Discrete question. An enzyme lowers a reaction's activation energy by 11.4 kJ per mole at about 298 K. Using the rule that 5.7 kJ per mole gives about a tenfold change at that temperature, how much faster is the reaction?",
  choices:[],
  a:"About a hundredfold. 11.4 is two times 5.7, and each 5.7 kJ per mole multiplies the rate by about 10, so the rate rises by 10 times 10. The rule comes from the Arrhenius equation, where 2.3 times RT is about 5.7 kJ per mole at room temperature. The exponential relationship is why small changes in an active site have huge effects on speed."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how an enzyme lowers activation energy.",
 a:"Before a reaction can happen, molecules have to pass through an awkward, unstable arrangement, and getting there takes energy. An enzyme doesn't add energy; it makes that awkward arrangement easier to reach. It holds the molecules close together in the right orientation, places charges and hydrogen bonds exactly where they help, and passes protons back and forth at the right moments. Because reaction speed depends exponentially on the height of the hill, shaving off even a little makes reactions thousands or millions of times faster. Nerve agents, aspirin and penicillin all work by jamming one of these chemical tricks."},
{p:"<b>Notice what we did.</b> We took a vague claim, \"lowers the activation energy,\" and asked what chemical groups could actually do it. When a textbook gives a result, ask what physical mechanism produces it."}
]};
