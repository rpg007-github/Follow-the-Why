window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q06 = {
title: "How does fat get burned?",
blocks: [
{p:"\"Burn fat\" is on every gym wall and every supplement label. But think about it for a second. When you lose a pound of fat, where does it physically go? It doesn't melt, and you don't sweat it out. Most of it leaves through your lungs as carbon dioxide. That's a surprising answer, and it only makes sense once you know what \"burning\" fat really means inside a cell. So let's follow a fat molecule from your belly to your breath."},

{h:"Fundamentals"},
{q:"What is a stored fat molecule made of?",
 a:"A triglyceride: one glycerol, a small three carbon molecule, with three fatty acids attached by ester bonds. A fatty acid is a long chain of carbons, usually 16 or 18, covered in hydrogens, with a carboxylic acid group at one end. So fat is mostly carbon and hydrogen, with very little oxygen."},
{q:"Why does fat hold more energy per gram than sugar?",
 a:"Because its carbons are more reduced. Sugar's carbons already carry oxygens, so they're partly oxidized. Fat's carbons are bonded mostly to hydrogens and other carbons, so they still hold loosely shared electrons that can fall all the way to oxygen. Fat gives about 9 kcal per gram versus about 4 for carbohydrate. Fat is also stored without water, while glycogen is stored with a lot of water, which makes the difference even bigger in practice."},
{q:"What starts fat breakdown in a fat cell?",
 a:"Hormones. During fasting or exercise, epinephrine and glucagon signal fat cells to activate lipases, the enzymes that cut fatty acids off glycerol. Insulin does the opposite and turns them off. So fat is released when fuel is needed and stored when it's plentiful."},
{q:"How do fatty acids travel in the blood?",
 a:"Bound to albumin, the main protein in blood plasma. A long fatty acid is mostly nonpolar and doesn't dissolve well in water, so it rides on a carrier protein. Water always wins: oily molecules either cluster together or get hidden on a protein. The glycerol is water soluble and travels freely to the liver."},
{q:"Where in the cell is a fatty acid burned?",
 a:"In the mitochondrial matrix, by a process called beta oxidation. That makes sense, because the matrix is where the Krebs cycle and the electron transport chain are. The products of beta oxidation feed straight into both."},

{p:"Okay, so the fatty acid has reached a muscle cell. Now it has a problem. It has to get inside the mitochondrion, and the inner membrane is very picky."},

{h:"Connecting the courses"},
{q:"Before it can enter the mitochondrion, a fatty acid is attached to coenzyme A in the cytosol. From Organic Chemistry, why?",
 a:"It activates the acid. A carboxylic acid is unreactive, but attached to CoA it becomes a thioester, which is much more reactive. That costs ATP, which is split to AMP and pyrophosphate, so it counts as two high energy bonds. It's the same idea as glycolysis's first step: spend a little to commit the molecule and prepare it."},
{q:"Fatty acyl CoA can't cross the inner membrane. How does it get in?",
 a:"The carnitine shuttle. On the outer membrane, an enzyme called CPT1 swaps the CoA for carnitine. A transporter carries acyl carnitine across the inner membrane, and CPT2 inside swaps carnitine back for CoA. Carnitine returns to the outside to pick up another. Think of carnitine as a boarding pass that's swapped at the gate and returned."},
{q:"Beta oxidation repeats four steps. What are they, and what does each round produce?",
 a:"Oxidation, hydration, oxidation and cleavage. The first oxidation makes a double bond and hands two electrons to FAD, making FADH2. Water adds across that double bond. The second oxidation turns the new alcohol into a ketone and hands electrons to NAD+, making NADH. Finally CoA cuts off a two carbon acetyl CoA. Each round yields one FADH2, one NADH and one acetyl CoA, and leaves a fatty acid two carbons shorter."},
{q:"Follow the electrons through one round. Who loses them, who catches them, and where do they end up?",
 a:"The fatty acid's carbons lose electrons at the two oxidation steps. FAD and NAD+ catch them. Then FADH2 and NADH carry them to the electron transport chain, where they end up on oxygen as water. The acetyl CoA goes to the Krebs cycle and gives up more electrons there. Energy in biology is electrons falling toward something that wants them more, and fat has a lot of electrons to give."},
{q:"How many acetyl CoA come from a 16 carbon fatty acid, and how many rounds of beta oxidation?",
 a:"Eight acetyl CoA and seven rounds. Sixteen carbons divided by two gives eight pieces. But the last round splits a four carbon piece into two acetyl CoA, so you need only seven cuts. The common mistake is to say eight rounds. Think of cutting a rope into eight pieces: seven cuts."},

{h:"Predicting new cases"},
{q:"Malonyl CoA, the first molecule made when the cell builds fat, inhibits CPT1. Why does that make sense?",
 a:"So the cell doesn't build and burn fat at the same time. When fat synthesis is on, malonyl CoA rises and blocks fatty acids from entering mitochondria. Running both would waste ATP in a pointless loop. It's the same logic you see throughout metabolism: opposing pathways are controlled so only one runs at a time."},
{q:"Can a red blood cell burn fat? Can the brain?",
 a:"A red blood cell can't. Beta oxidation happens in mitochondria, and red cells have none. The brain burns very little fat directly. Fatty acids carried on albumin cross the blood brain barrier poorly, though the full explanation for why the brain relies so little on fat is still being worked out. That's why, during a long fast, the liver turns fat into ketone bodies, a water soluble fuel the brain can use."},
{q:"Children with MCAD deficiency lack the enzyme for the first oxidation step on medium chain fatty acids. Predict what happens if such a child goes a long time without eating.",
 a:"Low blood sugar, without the expected rise in ketones. During a fast, the body depends on fat for energy and on ketones made from fat. With beta oxidation stuck partway, the liver can't make enough acetyl CoA for ketones or enough energy to support making glucose. The child can become very sick quickly. MCAD deficiency is among the conditions tested on newborn screening, and avoiding long fasts is central to managing it."},
{q:"A person loses 10 pounds of fat. Where did the atoms go?",
 a:"Most of the mass left as carbon dioxide breathed out, with the rest leaving as water. The carbons of fat end up in CO<sub>2</sub> from the Krebs cycle, and the hydrogens end up in water, joined to oxygen at complex IV. The common wrong answer is \"it was converted to energy.\" Energy was released, but the atoms didn't disappear. They left by your lungs and kidneys."},

{h:"MCAT level"},
{mcat:{passage:"A child is brought in after vomiting and not eating for a day. Blood glucose is low. Blood ketone levels are lower than expected for the length of the fast. Blood tests show elevated medium chain acylcarnitines, fatty acids of about 6 to 10 carbons attached to carnitine. Long chain fatty acids are released normally from fat tissue. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Where is the block most likely located?",
  choices:["A. Release of fatty acids from fat tissue","B. Transport of long chain fatty acids into mitochondria","C. Beta oxidation of medium chain fatty acids","D. The Krebs cycle"],
  a:"C. Long chains are released and are being shortened, so the problem appears once they reach medium length. Medium chain acylcarnitines pile up because they can't be oxidized further. A contradicts the passage. B would cause long chains, not medium chains, to build up."},
 {q:"Why are ketones low?",
  choices:["A. The liver isn't making enough acetyl CoA from fat","B. Ketones are made in the brain","C. Ketones are being converted to glucose","D. Ketones are made in the mitochondria"],
  a:"A. Ketones are built from acetyl CoA produced by beta oxidation in the liver. With beta oxidation stuck, acetyl CoA supply falls, and ketone production falls with it. D is the trap: true, but location doesn't explain why the level is low. C is wrong because humans can't make net glucose from ketones."},
 {q:"Why is glucose low?",
  choices:["A. Fatty acids are converted to glucose in a healthy person, and that conversion is blocked","B. The liver lacks the ATP and NADH from fat oxidation that support making glucose, and tissues use more glucose without fat as fuel","C. Insulin is high","D. Glycogen synthesis is blocked"],
  a:"B. During a fast, fat oxidation powers the liver's glucose production and spares glucose by fueling other tissues. Without it, glucose is used faster and made more slowly. A is the tempting error: humans can't make net glucose from even carbon fatty acids. C has no support in the passage."},
 {q:"Discrete question. Count the FADH2, NADH and acetyl CoA from complete beta oxidation of one 12 carbon fatty acid.",
  choices:[],
  a:"5 FADH2, 5 NADH and 6 acetyl CoA. Twelve carbons give six acetyl CoA, which needs five rounds, five cuts. Each round makes one FADH2 and one NADH."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how fat gets burned.",
 a:"When you need fuel, hormones tell fat cells to cut fatty acids loose and send them through the blood to muscles and other tissues. Inside a cell, each fatty acid is taken into the mitochondria and chopped into two carbon pieces, and each cut strips off electrons onto carrier molecules. Those electrons go to the electron transport chain and end up on oxygen, which makes ATP, and the two carbon pieces are burned in the Krebs cycle. The carbons leave your body as carbon dioxide that you breathe out, and the hydrogens leave as water. Fat holds a lot of energy because its carbons are packed with electrons that haven't been given away yet."},
{p:"<b>Notice what we did.</b> We asked where the atoms go and followed both the carbons and the electrons. That one move turns \"burning fat\" from a slogan into a map you can trace from your belly to your breath."}
]};
