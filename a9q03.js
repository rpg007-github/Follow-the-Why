window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q03 = {
title: "What is a G protein coupled receptor?",
blocks: [
{p:"Your eyes detecting light, your nose detecting coffee, your heart speeding up when you're scared, and the pain relief from morphine all run through the same kind of machine. It's called a G protein coupled receptor, and a large share of the drugs in your pharmacy act on one. So what is it, and why would one design be good for so many jobs? Let's take it apart."},

{h:"Fundamentals"},
{q:"A hormone like epinephrine can't cross the membrane. So what's the problem a surface receptor has to solve?",
 a:"It has to carry information across the membrane without carrying the hormone. The receptor binds the hormone on the outside, changes shape, and that shape change is felt on the inside. Information crosses; the molecule doesn't."},
{q:"What does a G protein coupled receptor look like?",
 a:"It's one protein chain that weaves back and forth through the membrane seven times. So you'll hear it called a seven transmembrane receptor. The parts inside the membrane are helices with nonpolar side chains facing the lipids, because those must sit in the grease. The hormone binding pocket faces out, and loops facing the cytoplasm touch the G protein."},
{q:"What is the G protein, and why is it called that?",
 a:"It's a protein that binds guanine nucleotides: GDP or GTP. The kind that partners with these receptors has three parts, called alpha, beta and gamma. The alpha part holds the nucleotide. With GDP bound, it's off. With GTP bound, it's on."},
{q:"So what does the receptor actually do to the G protein when the hormone binds?",
 a:"It pries GDP out of the alpha subunit. GTP is much more plentiful in the cell than GDP, so GTP drops into the empty spot. Now alpha is on. It separates from beta and gamma and goes off to switch on a target, such as the enzyme adenylyl cyclase. The common wrong answer is that the receptor adds a phosphate to GDP. It doesn't. It swaps the whole nucleotide."},
{q:"How does the G protein turn itself off?",
 a:"The alpha subunit is a slow enzyme that cuts GTP to GDP and phosphate. Once GTP becomes GDP, alpha turns off and rejoins beta and gamma. That built in timer means the signal stops on its own unless the receptor keeps reloading GTP. Breaking that phosphate bond is downhill, so the off switch runs without any extra energy input."},

{p:"So the G protein is a switch with a timer. The receptor flips it on; the switch flips itself off. Hold that idea, because every disease example below breaks one half of that cycle."},

{h:"Connecting the courses"},
{q:"Why does one hormone molecule cause a big response in the cell?",
 a:"Amplification. While the hormone stays bound, one receptor can activate many G proteins, one after another. Each active alpha subunit switches on an enzyme, and each enzyme makes many messenger molecules. So a few hormone molecules outside can produce thousands of signaling molecules inside."},
{q:"There are different alpha subunits. What do the main ones do?",
 a:"Gs stimulates adenylyl cyclase, which makes cyclic AMP. Gi inhibits adenylyl cyclase, which lowers cyclic AMP. Gq activates phospholipase C, which leads to calcium release. Same receptor design, different G protein, different outcome. Which G protein a receptor couples to decides what the cell does."},
{q:"Epinephrine speeds up the heart through beta adrenergic receptors. Beta blockers like metoprolol sit in that receptor's binding site without activating it. What kind of drug is that, and what does it do?",
 a:"It's an antagonist, a molecule that binds the receptor but doesn't switch it on, so it blocks the real hormone. Hand and glove: the drug fills the glove but doesn't make the fingers move. Heart rate and force drop, which lowers blood pressure. That's why beta blockers are used for high blood pressure and some heart disease."},
{q:"Is this design true everywhere? Test it on the rod cells in your retina.",
 a:"Yes. In rods, the receptor is rhodopsin, a GPCR whose signal is light instead of a hormone. Light changes the shape of a small molecule called retinal bound inside it, which activates the receptor, which activates a G protein called transducin. Same machine, different trigger. Your smell receptors are also GPCRs, hundreds of different ones."},
{q:"If a cell is exposed to a hormone for a long time, why does its response fade?",
 a:"Desensitization. Kinases add phosphates to the active receptor's inside tail, and a protein called arrestin binds there. Arrestin blocks the G protein from coupling and helps pull the receptor into the cell. This is part of why some drugs lose effect over time, a pattern called tolerance."},

{h:"Predicting new cases"},
{q:"Cholera toxin chemically modifies the Gs alpha subunit in intestinal cells so it can't cut its GTP. Predict what happens.",
 a:"The switch can't turn off. Gs stays on, adenylyl cyclase keeps making cyclic AMP, and cyclic AMP opens chloride channels in the gut lining. Chloride pours into the gut, sodium follows, and water always wins: it follows the salt. The result is massive watery diarrhea and dehydration. Oral rehydration solution works because it replaces the water and salt."},
{q:"Pertussis toxin, from the whooping cough bacterium, modifies Gi so the receptor can't activate it. What happens to cyclic AMP in the affected cells?",
 a:"It rises. Gi normally holds adenylyl cyclase back. If Gi can't be switched on, that brake is gone, so cyclic AMP goes up. Notice it's the same end result as cholera toxin, reached by a different route: one jams the gas pedal, the other cuts the brake."},
{q:"Morphine acts on opioid receptors, which couple to Gi. Predict the effect on cyclic AMP in a neuron, and why that would quiet pain signals.",
 a:"Cyclic AMP falls. The freed beta and gamma subunits also open certain potassium channels and reduce calcium entry, which makes the neuron less excitable and lowers the release of its neurotransmitter. Less release means fewer pain signals passed along. The same receptors in the brainstem slow breathing, which is why opioid overdose is dangerous."},
{q:"A mutation makes a receptor active even with no hormone bound. Would adding a regular antagonist help?",
 a:"Maybe not much. An antagonist only blocks the hormone from binding. If the receptor is already on without hormone, there's nothing to block. You'd need a drug that pushes the receptor toward its off shape, called an inverse agonist. The tempting wrong answer assumes all blocking drugs work the same way."},

{h:"MCAT level"},
{mcat:{passage:"Membranes from liver cells are incubated with glucagon, which acts through a Gs coupled receptor. Cyclic AMP production is measured. In one condition, GTP is added. In another, a GTP analog that cannot be cut by the alpha subunit is added. With GTP, cyclic AMP production stops soon after glucagon is washed away. With the analog, cyclic AMP production continues after glucagon is washed away. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does cyclic AMP production continue with the analog after glucagon is removed?",
  choices:["A. The analog binds the glucagon receptor","B. The alpha subunit can't hydrolyze the analog, so it stays active","C. The analog activates phosphodiesterase","D. Glucagon stays bound to the receptor"],
  a:"B. The off switch is the alpha subunit cutting its own GTP. If it can't cut the analog, it stays on. D contradicts the passage, since glucagon was washed away. C would lower cyclic AMP, not keep it high."},
 {q:"Which natural toxin produces an effect most like the analog?",
  choices:["A. Pertussis toxin","B. Cholera toxin","C. A beta blocker","D. Arrestin"],
  a:"B. Cholera toxin also blocks GTP hydrolysis by Gs alpha, keeping it active. A also raises cyclic AMP, which is true but doesn't answer the question: it does so by blocking Gi, not by keeping Gs on. C is a drug, not a toxin, and blocks receptors."},
 {q:"What role does the glucagon receptor play in this system?",
  choices:["A. It cuts GTP to GDP","B. It makes cyclic AMP","C. It causes the alpha subunit to release GDP so GTP can bind","D. It phosphorylates the alpha subunit"],
  a:"C. The receptor acts as an exchange factor, swapping GDP for GTP. A is the alpha subunit's own job. B is adenylyl cyclase's job."},
 {q:"Discrete question. One active receptor activates 100 G proteins, and each active adenylyl cyclase makes 1,000 cyclic AMP molecules before shutting off. Assuming each G protein activates one cyclase, how many cyclic AMP molecules result from one receptor?",
  choices:[],
  a:"100 times 1,000 equals 100,000. That's amplification: one binding event outside becomes a hundred thousand messenger molecules inside. The numbers here are chosen for the arithmetic, but the idea of stepwise multiplication is real."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a G protein coupled receptor is.",
 a:"It's a protein that snakes through the cell membrane seven times and catches a signal, like a hormone or light, on the outside. When the signal binds, the receptor changes shape and flips on a partner inside the cell called a G protein, by getting it to swap GDP for GTP. The active G protein turns on an enzyme that makes a flood of messenger molecules, so a small signal gets amplified. The G protein then cuts its own GTP and shuts off, like a switch with a timer. Many drugs, like beta blockers and opioids, work on these receptors, and cholera works by jamming the switch on."},
{p:"<b>Notice what we did.</b> We treated the G protein as a switch with an on step and an off step, then predicted each disease by asking which step it breaks."}
]};
