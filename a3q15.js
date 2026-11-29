window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q15 = {
title: "Why does ATP release energy when it's split?",
blocks: [
{p:"Somewhere along the way you probably heard that ATP has \"high energy bonds,\" and when you break one, energy comes out. Okay, but in General Chemistry you learned the opposite: breaking a bond always costs energy. You have to put energy in to pull two atoms apart. So both can't be true. Which one is wrong? This is one of those spots where two facts seem to fight, and that's where the real lesson is."},

{h:"Fundamentals"},
{q:"What is ATP made of?",
 a:"Three parts. Adenine, a nitrogen base you met with DNA and RNA. Ribose, a five carbon sugar. And a chain of three phosphate groups. Splitting off the last phosphate with water gives ADP, adenosine diphosphate, plus inorganic phosphate. That's called hydrolysis: breaking a bond by adding water."},
{q:"Does breaking the bond between two phosphates release energy?",
 a:"No. Breaking any bond costs energy. The energy comes out because of what happens next: new bonds and new interactions form in the products, and the products end up much more stable than ATP was. The phrase \"high energy bond\" is shorthand for \"this reaction releases a lot of free energy overall.\" The energy belongs to the whole reaction, not to one bond."},
{q:"How much free energy does splitting ATP release?",
 a:"About 30.5 kJ/mol, or 7.3 kcal/mol, under standard conditions. Inside a cell, where ATP is kept high and ADP and phosphate are kept low, the actual value is larger, often around 50 kJ/mol. Remember ΔG depends on concentrations, so the cell makes ATP more useful by holding it far from equilibrium."},
{q:"Where does ATP sit compared to other phosphate compounds?",
 a:"In the middle. Molecules like phosphoenolpyruvate and phosphocreatine release more energy when they lose their phosphate, so they can make ATP from ADP. Molecules like glucose 6 phosphate release less, so ATP can phosphorylate them. Being in the middle lets ATP act like a currency that is accepted by both givers and takers. Think of a coin that's worth enough to buy small things, and easy to earn back."},

{p:"So the question you should be asking is: what makes ADP plus phosphate so much more stable than ATP? Take ATP apart and look at it like a chemist."},

{h:"Connecting the courses"},
{q:"At the pH of a cell, the phosphate chain of ATP carries about four negative charges, packed close together. Why does that matter?",
 a:"Like charges repel, from Physics and General Chemistry. Four negative charges crammed onto a short chain are under strain. Splitting off the last phosphate separates some of those charges, which relieves the repulsion. That's one part of why the products are lower in energy."},
{q:"From Organic Chemistry, what is resonance, and how does it help here?",
 a:"Resonance means electrons are spread over several atoms rather than stuck in one place. Spreading electrons out lowers energy. A free phosphate ion can spread its negative charge over all four oxygens equally. When that phosphate is still attached in ATP, it shares oxygens with its neighbor and has fewer ways to spread out. So the free phosphate is more resonance stabilized than it was in ATP."},
{q:"What does water do for the products that it can't do as well for ATP?",
 a:"Water surrounds charged groups and stabilizes them through hydration, forming many weak interactions. ADP and free phosphate, now separate, can each be surrounded by water more completely than the crowded chain of ATP. Water always wins: products that water can wrap around more fully are more stable."},
{q:"Is there anything else that pushes the reaction forward at a cell's pH?",
 a:"Yes. When ATP is split at about pH 7, the newly formed ADP releases a proton into solution. Releasing that proton into a solution that isn't already acidic is favorable too. Put it together: less charge repulsion, more resonance, better hydration, and proton release. No single high energy bond, just products that are much happier than the reactant."},

{q:"Why does the cell use ATP rather than, say, glucose directly, to pay for most jobs?",
 a:"Size of the payment. Burning a glucose releases far more energy than any single job needs, and it takes dozens of steps. ATP delivers a moderate, standard packet in one step, through a phosphate transfer that many enzymes can recognize. A big bill is hard to spend at a vending machine; coins fit."},

{h:"Predicting new cases"},
{q:"Inside cells, ATP is almost always bound to a magnesium ion, Mg<sup>2+</sup>. What would you predict magnesium does?",
 a:"It sits between the negative phosphates and partly neutralizes them. That reduces repulsion a little and, more importantly, holds the phosphates in a shape enzymes recognize. Most enzymes that use ATP actually use the magnesium ATP complex. It's a good reminder that structure begets function, even for a small molecule."},
{q:"A sprinter's muscle can burn through its ATP in seconds. Yet ATP levels drop surprisingly little in the first few seconds of a sprint. Why?",
 a:"Phosphocreatine. Muscle stores phosphocreatine, which has a higher phosphate transfer energy than ATP. The enzyme creatine kinase moves a phosphate from phosphocreatine onto ADP, rebuilding ATP almost instantly. It's a buffer for ATP, like a backup battery, until glycolysis and the mitochondria speed up."},
{q:"After death, muscles become stiff. Predict why, using what ATP does in muscle.",
 a:"Myosin heads grab actin and pull. To let go, each myosin head needs a new ATP to bind. After death, ATP runs out, so myosin stays stuck to actin and the muscle locks. That's rigor mortis. The common wrong answer is that ATP is needed to contract. It is, but here the key point is that ATP is needed to release."},
{q:"Why doesn't ATP in your cells break down on its own all the time, if splitting it is so downhill?",
 a:"Because the reaction has a high activation energy. ATP is fairly stable in water without an enzyme. That's exactly what makes it a good currency: it doesn't spend itself. The cell controls when ATP is split by controlling which enzymes are active. Downhill doesn't mean fast."},

{q:"Most ATP is made in mitochondria, but it's used all over the cell. How does it get out?",
 a:"A transporter in the inner membrane swaps ATP out of the matrix for ADP coming in. It doesn't make energy, it moves the product to where it's needed. The membrane voltage helps, because ATP carries one more negative charge than ADP, and the matrix is negative, so pushing ATP out and ADP in is favored."},

{h:"MCAT level"},
{mcat:{passage:"Several phosphate compounds are compared by the standard free energy released when their phosphate group is removed by hydrolysis. Phosphoenolpyruvate releases about 62 kJ/mol. Phosphocreatine releases about 43 kJ/mol. ATP to ADP releases about 30.5 kJ/mol. Glucose 6 phosphate releases about 14 kJ/mol. Phosphate transfer between compounds is catalyzed by specific enzymes.",
 qs:[
 {q:"Which phosphate transfer would be favorable under standard conditions?",
  choices:["A. Glucose 6 phosphate giving its phosphate to ADP","B. ATP giving its phosphate to creatine","C. Phosphoenolpyruvate giving its phosphate to ADP","D. Glucose 6 phosphate giving its phosphate to creatine"],
  a:"C. A compound higher on the list can give its phosphate to one lower on the list. Phosphoenolpyruvate is above ATP, so it can make ATP, which is what pyruvate kinase does in glycolysis. A, B and D all move a phosphate from a lower compound to a higher one, which runs uphill. B is tempting because muscle does make phosphocreatine from ATP when resting, but that only happens when ATP is high and the reaction is pushed by concentrations, not under standard conditions."},
 {q:"What is the main reason ATP hydrolysis releases free energy?",
  choices:["A. Breaking the phosphate bond releases energy","B. The products are more stable because of reduced charge repulsion, greater resonance and better hydration","C. ATP contains adenine, which is aromatic","D. ATP is made in the mitochondria"],
  a:"B. Breaking a bond always costs energy, so A is the classic misconception. C is the trap: adenine is aromatic, which is true, but it isn't what drives the release. D is true for most ATP, but it doesn't answer the question."},
 {q:"Which role best fits ATP's middle position on the list?",
  choices:["A. It can only accept phosphate","B. It can accept phosphate from higher compounds and donate to lower ones","C. It stores more energy than any other compound","D. It cannot participate in coupling"],
  a:"B. A middle position lets ATP act as a shared currency between high energy donors and lower energy acceptors. C is wrong; phosphoenolpyruvate and phosphocreatine both release more."},
 {q:"Discrete question. Using the passage values, estimate the standard free energy change when phosphocreatine gives its phosphate to ADP to make ATP.",
  choices:[],
  a:"About minus 12.5 kJ/mol. Phosphocreatine hydrolysis gives minus 43, and making ATP from ADP costs plus 30.5. Add them: minus 43 plus 30.5 equals minus 12.5. Negative, so creatine kinase can rebuild ATP from phosphocreatine."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why splitting ATP releases energy.",
 a:"ATP has three phosphate groups packed tightly together, and they're all negatively charged, so they push against each other. When a cell splits off one phosphate with water, the pieces separate and each one can spread its charge out and be surrounded by water. That leaves the products much more stable than ATP was. Breaking the bond itself actually costs a little energy, but the products settle into such a comfortable state that the overall reaction releases a lot. That's what people mean by a high energy bond, even though the name is a bit misleading."},
{p:"<b>Notice what we did.</b> We had two facts that seemed to contradict each other. Instead of picking one, we compared the reactants and products like a chemist and found the energy lives in the whole reaction, not in one bond."}
]};
