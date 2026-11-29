window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q04 = {
title: "What is a second messenger?",
blocks: [
{p:"When you get scared, your liver dumps glucose into your blood within seconds. The signal was epinephrine, which never entered a single liver cell. So who carried the order from the membrane to the enzymes deep in the cytoplasm that break down glycogen? A small molecule made on the spot, called a second messenger. The textbook names them: cyclic AMP, calcium, IP3, DAG. The real question is why a cell would bother making a second messenger at all, instead of having the receptor do the work itself."},

{h:"Fundamentals"},
{q:"If the hormone is the first messenger, what is the second messenger?",
 a:"A small molecule or ion inside the cell whose level changes quickly when a receptor is activated. The hormone delivers the message to the outside of the cell. The second messenger carries it through the inside."},
{q:"How is cyclic AMP made, and from what?",
 a:"The enzyme adenylyl cyclase takes ATP, cuts off two phosphates, and joins the remaining phosphate back to the sugar in a ring. That ring is why it's called cyclic. You know ATP from Biology I as the energy currency. Here it's also the raw material for a signal."},
{q:"How does the signal stop?",
 a:"Another enzyme, phosphodiesterase, opens the ring and turns cyclic AMP into plain AMP, which is inactive. So the level of cyclic AMP at any moment is a balance between how fast cyclase makes it and how fast phosphodiesterase destroys it. A signal you can't turn off isn't a signal. It's a stuck switch."},
{q:"What does cyclic AMP do once it's made?",
 a:"Its main target is protein kinase A. A kinase is an enzyme that moves a phosphate from ATP onto another protein. Protein kinase A is held inactive by regulatory subunits. Cyclic AMP binds those subunits, they let go, and the freed kinase starts adding phosphates to target proteins, switching them on or off."},
{q:"Why use a tiny molecule like cyclic AMP instead of having the receptor touch every target?",
 a:"Three reasons. It spreads: a small molecule diffuses through the cytoplasm quickly and reaches targets far from the membrane. It amplifies: one enzyme makes many copies. And it branches: one messenger can reach many different targets at once. A receptor stuck in the membrane can only touch what's next to it."},

{p:"So, a second messenger is how a cell turns one event at its surface into a wave of changes everywhere inside. Now let's see the other famous ones."},

{h:"Connecting the courses"},
{q:"Glucagon and epinephrine both raise cyclic AMP in the liver. Follow the chain to glucose.",
 a:"Cyclic AMP activates protein kinase A. Protein kinase A phosphorylates and activates phosphorylase kinase, which phosphorylates and activates glycogen phosphorylase, which breaks glycogen down to glucose. Each step is an enzyme activating many copies of the next, so amplification multiplies at every level. That's how a scare raises blood glucose in seconds."},
{q:"Some receptors activate phospholipase C, which cuts a membrane lipid called PIP2 into two pieces: IP3 and DAG. Using what you know about polarity, where does each piece go?",
 a:"IP3 is the head group: a sugar like ring loaded with phosphates, so it's very polar and leaves the membrane to diffuse through the cytoplasm. DAG is the two fatty tails on glycerol, so it's greasy and stays in the membrane. Structure begets function: one cut, two messengers, one for water and one for lipid."},
{q:"IP3 binds a channel on the endoplasmic reticulum. What comes out, and why does it rush out?",
 a:"Calcium ions. Cells pump calcium out of the cytoplasm, into the endoplasmic reticulum and out of the cell, using ATP powered pumps. So cytoplasmic calcium is kept roughly ten thousand times lower than outside the cell. When a channel opens, calcium falls down a steep concentration gradient, and the cytoplasmic level jumps fast. That's what makes calcium a good signal: low background, big change."},
{q:"What do DAG and calcium do together?",
 a:"They activate protein kinase C, another kinase. DAG holds it at the membrane, and calcium helps it bind there. Calcium alone also binds a protein called calmodulin, which then activates other enzymes. So one receptor can launch two kinase pathways at once."},
{q:"Is calcium a signal in muscle too? Where did you learn that?",
 a:"Yes. You met it in Biology II, with muscle contraction. In skeletal muscle, calcium released from the sarcoplasmic reticulum binds troponin, which moves tropomyosin off the binding sites on actin so myosin can pull. Same ion, same trick of being kept low and then released, different job."},

{h:"Predicting new cases"},
{q:"Forskolin is a plant compound that activates adenylyl cyclase directly. Will it raise cyclic AMP in a cell that has no hormone receptor at all?",
 a:"Yes. It skips the receptor and the G protein and goes straight to the enzyme. That's why researchers use it: if a response happens with forskolin, you know the step after cyclase works."},
{q:"Sildenafil blocks phosphodiesterase 5, which breaks down a related messenger, cyclic GMP, in smooth muscle of blood vessels. Predict the effect.",
 a:"Cyclic GMP builds up, because it's made normally but destroyed slowly. Cyclic GMP relaxes vascular smooth muscle, so blood vessels widen and blood flow increases in the tissues where that enzyme is common. Nitric oxide is what normally triggers cyclic GMP production, which is why taking sildenafil with nitrate drugs for angina can drop blood pressure dangerously."},
{q:"Caffeine can inhibit phosphodiesterases in a test tube. Is that the main reason coffee wakes you up?",
 a:"Probably not. At the amounts people drink, caffeine's main effect is blocking adenosine receptors in the brain, and adenosine normally promotes sleepiness. Phosphodiesterase inhibition takes higher concentrations. The tempting wrong answer is the one in older textbooks. Being honest about which effect matters at real doses is part of thinking like a pharmacologist."},
{q:"If a cell's calcium pumps fail because ATP runs out, what happens to calcium signaling?",
 a:"Calcium leaks in and stays high, so the low background is lost and the signal turns into noise. High calcium also turns on enzymes such as calcium activated proteases, which damage the cell. This is part of why brain cells are injured during a stroke: no blood flow, no ATP, calcium rises, and damage follows."},

{h:"MCAT level"},
{mcat:{passage:"Liver cells are treated with glucagon, and glucose release is measured. Adding a phosphodiesterase inhibitor along with glucagon increases glucose release compared with glucagon alone. Adding forskolin without glucagon also increases glucose release. In cells lacking functional protein kinase A, neither glucagon nor forskolin increases glucose release. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does the phosphodiesterase inhibitor increase the glucagon response?",
  choices:["A. It activates the glucagon receptor","B. It slows the breakdown of cyclic AMP, so levels stay higher","C. It activates glycogen synthase","D. It increases ATP"],
  a:"B. Cyclic AMP is made by the glucagon pathway and broken down by phosphodiesterase. Block the breakdown and more cyclic AMP accumulates. A is wrong because the inhibitor acts downstream of the receptor. C would store glucose, not release it."},
 {q:"What does the result in cells lacking protein kinase A show?",
  choices:["A. Forskolin acts on the glucagon receptor","B. Protein kinase A is required downstream of cyclic AMP for glucose release","C. Glucagon doesn't raise cyclic AMP","D. Cyclic AMP is not made in liver cells"],
  a:"B. Both treatments raise cyclic AMP by different routes, and both fail without protein kinase A, so the kinase sits after cyclic AMP in the pathway. C and D aren't tested here: these cells may make cyclic AMP just fine and still fail to respond."},
 {q:"A student says, \"Forskolin works because adenylyl cyclase is a membrane enzyme.\" Why is that a weak explanation of the forskolin result?",
  choices:["A. Adenylyl cyclase is not a membrane enzyme","B. It's true, but it doesn't explain why the response occurs without glucagon","C. Forskolin blocks adenylyl cyclase","D. Forskolin enters the nucleus"],
  a:"B. Adenylyl cyclase really does sit in the membrane, so the statement is true, but it doesn't answer the question. The point is that forskolin activates the enzyme directly, bypassing the receptor and G protein. A and C are false."},
 {q:"Discrete question. Cytoplasmic calcium rises from about 100 nanomolar to about 1 micromolar during a signal. By what factor did it change, and why can a cell make such a big change so fast?",
  choices:[],
  a:"One micromolar is 1,000 nanomolar, so that's a tenfold rise. The cell can do it fast because calcium outside the cell and inside the endoplasmic reticulum is far higher than in the cytoplasm, so opening channels lets calcium fall down a steep gradient without needing any energy at that moment. The energy was spent earlier, by the pumps that built the gradient."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a second messenger is.",
 a:"Many hormones can't get inside a cell, so they bind a receptor on the surface. The receptor then switches on an enzyme that makes a small molecule inside the cell, like cyclic AMP, or opens a channel that lets calcium flood in. That small molecule is the second messenger: it spreads through the cell, multiplies the signal and switches on many targets at once. The cell keeps it short lived by destroying it or pumping it away. Drugs like sildenafil work by keeping a second messenger around longer."},
{p:"<b>Notice what we did.</b> We asked why the cell would add a middle step, and the answer was spread, amplify and branch. Then every messenger made sense by asking what makes it and what removes it."}
]};
