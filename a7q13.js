window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q13 = {
title: "What does glucagon do?",
blocks: [
{p:"It's 3 in the morning. You haven't eaten in eight hours. Your brain is still burning glucose, and your red blood cells can use nothing else. So why doesn't your blood sugar crash while you sleep? Something is releasing glucose into your blood on a steady drip. The hormone that turns that drip on is glucagon. If insulin says food is here, store it, glucagon says food is gone, release it. But release it from where, and to whom? That's the real question."},

{h:"Fundamentals"},
{q:"Where is glucagon made, and what tells it to be released?",
 a:"Glucagon is a peptide hormone made by the alpha cells of the pancreatic islets, right next to the beta cells that make insulin. Falling blood glucose triggers its release, and insulin from neighboring beta cells holds it back. So after a meal, insulin is high and glucagon is low. During a fast, the balance tips the other way."},
{q:"Which organ does glucagon mainly act on?",
 a:"The liver. That's the key fact students miss. Skeletal muscle has essentially no glucagon receptors. So glucagon is a message aimed at the one organ that can actually release glucose into the blood for everyone else."},
{q:"What does glucagon tell the liver to do?",
 a:"Two things to raise blood glucose. First, break down glycogen, the stored chains of glucose, and send the glucose out. That's glycogenolysis, which just means glycogen splitting. Second, build new glucose from smaller pieces like lactate, amino acids and glycerol. That's gluconeogenesis, which means making new glucose. Glycogen is the fast reserve. Gluconeogenesis is the slow, steady one that takes over as a fast goes on."},
{q:"Muscle stores a lot of glycogen too. Why can't muscle glycogen raise blood glucose?",
 a:"When glycogen breaks down, the glucose comes off with a phosphate on it, as glucose 6 phosphate. The phosphate's negative charge traps it in the cell. To release free glucose, the cell needs glucose 6 phosphatase to remove the phosphate. The liver has it. Muscle doesn't. So muscle glycogen is selfish: it fuels the muscle itself and nothing else."},

{q:"Is glucagon released only when blood sugar is low?",
 a:"Low glucose is the main trigger, but not the only one. A meal rich in protein also raises glucagon, along with insulin. That makes sense: amino acids trigger insulin, and if insulin rose alone after a protein meal with little carbohydrate, blood glucose could fall too far. Glucagon balances it by keeping the liver releasing glucose."},
{p:"So glucagon is a signal to the liver. Now let's follow the signal from the outside of the liver cell to the enzymes."},

{h:"Connecting the courses"},
{q:"Glucagon binds a receptor on the liver cell surface. What kind of receptor, and what's the second messenger? Where did you learn this?",
 a:"Biology I cell signaling. The glucagon receptor is a G protein coupled receptor. It activates a G protein called Gs, which turns on adenylyl cyclase, which makes cAMP from ATP. cAMP activates protein kinase A, PKA. One hormone molecule leads to many cAMP molecules, and each PKA phosphorylates many targets, so the signal is amplified at every step."},
{q:"PKA phosphorylates enzymes. How can one kinase turn glycogen breakdown on and glycogen building off at the same time?",
 a:"Because phosphorylation has opposite effects on the two enzymes. Through a kinase cascade, phosphorylation turns glycogen phosphorylase on. Phosphorylation turns glycogen synthase off. One switch, opposite effects, so the liver isn't building and breaking glycogen at the same time. That would be a futile cycle that wastes ATP."},
{q:"How does glucagon slow glycolysis in the liver so the new glucose isn't burned right away?",
 a:"PKA phosphorylates a two headed enzyme that makes and breaks down fructose 2,6 bisphosphate. Phosphorylation switches it toward breaking it down, so fructose 2,6 bisphosphate falls. That molecule normally activates PFK1, a key glycolysis enzyme, and inhibits the gluconeogenesis enzyme that runs the reverse step. So when it falls, glycolysis slows and gluconeogenesis speeds up. PKA also phosphorylates and slows liver pyruvate kinase. The liver stops eating its own glucose and starts exporting it."},
{q:"Gluconeogenesis costs energy. Is it downhill, and if not, what pays for it?",
 a:"Building glucose from two pyruvates is uphill, so the cell pays with ATP and GTP, six high energy phosphates per glucose. It also needs NADH for one reduction step. During a fast, the liver gets that energy by burning fatty acids. So the liver burns fat to make sugar for the brain. That's a beautiful division of labor: fat can't become glucose in humans, but it can pay for making glucose."},

{h:"Predicting new cases"},
{q:"Glucagon raises cAMP. A drug blocks the enzyme that breaks cAMP down. Predict what happens to glycogen breakdown in the liver.",
 a:"It goes up and lasts longer. cAMP stays high, PKA stays active, and phosphorylase stays on. Caffeine does this weakly, which is one reason it can nudge blood sugar up a little. The general rule: anything that keeps cAMP high mimics glucagon in the liver."},
{q:"Emergency glucagon kits are used for a person with diabetes who is unconscious from very low blood sugar. Why does it work, and when might it fail?",
 a:"Glucagon makes the liver release its stored glycogen as glucose within minutes. But it only works if there's glycogen to release. In someone whose liver glycogen is already gone, after a long fast or heavy alcohol use, for example, glucagon has little to work with. The tempting wrong answer is that glucagon is glucose. It isn't. It's a signal to release glucose that's already stored."},
{q:"During a long fast, glucagon also pushes the liver toward making ketone bodies. Why does that make sense?",
 a:"Glucagon, together with low insulin, lowers malonyl CoA in the liver. Malonyl CoA normally blocks CPT1, the door that lets fatty acids into the mitochondria. With the door open, fatty acids flood in and get broken into acetyl CoA by beta oxidation. Meanwhile oxaloacetate is being pulled away for gluconeogenesis, so acetyl CoA can't all enter the Krebs cycle. The liver packs the extra into ketone bodies and exports them. The brain can use ketones, which spares glucose and spares muscle protein."},
{q:"Glucagon also acts on the heart, where it raises cAMP through its own receptor. Some poison centers use it for an overdose of beta blockers, drugs that block the heart's adrenaline receptors. Why would that make sense?",
 a:"Beta blockers prevent epinephrine from raising cAMP in heart cells, which slows and weakens the heartbeat. Glucagon's receptor is different, so it goes around the block and raises cAMP anyway. Same second messenger, different door. It's a nice example of why knowing the signaling pathway lets you predict a treatment."},
{q:"A person with type 1 diabetes has no insulin. Predict what happens to the glucagon signal, and why it makes blood glucose even worse.",
 a:"Glucagon tends to run high. Insulin from beta cells normally holds back the neighboring alpha cells, so without insulin, that brake is weaker. High glucagon keeps the liver making and releasing glucose even when blood glucose is already high. So the blood sugar problem has two parts: too little glucose taken up, and too much glucose released."},

{h:"MCAT level"},
{mcat:{passage:"Isolated liver cells and isolated muscle cells are each treated with glucagon or epinephrine. Glucose release into the medium is measured. Liver cells released glucose in response to both hormones. Muscle cells released no measurable glucose in response to either hormone, but muscle cells treated with epinephrine showed increased glycogen breakdown and increased lactate production. Muscle cells treated with glucagon showed no change. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why did muscle cells respond to epinephrine but not to glucagon?",
  choices:["A. Muscle cells lack glucose 6 phosphatase","B. Muscle cells have receptors for epinephrine but essentially none for glucagon","C. Glucagon cannot raise cAMP in any cell","D. Epinephrine enters muscle cells directly"],
  a:"B. A response needs a receptor. Muscle has beta adrenergic receptors for epinephrine but essentially no glucagon receptors. A is true but doesn't answer this question: missing glucose 6 phosphatase explains why muscle released no glucose, not why glucagon had no effect on glycogen breakdown. C is false, glucagon raises cAMP in liver. D is false, epinephrine works through a surface receptor."},
 {q:"Why did epinephrine treated muscle cells break down glycogen yet release no glucose?",
  choices:["A. The glucose 6 phosphate stays trapped and enters glycolysis","B. Epinephrine blocks glucose transporters","C. Muscle converts the glucose back into glycogen immediately","D. Muscle glycogen contains no glucose"],
  a:"A. Without glucose 6 phosphatase, the phosphorylated glucose can't leave, so the muscle burns it, which is why lactate rose. C is tempting, but rebuilding glycogen while breaking it down would be a futile cycle, and epinephrine turns glycogen synthase off."},
 {q:"A drug blocks the glucagon receptor. In a fasting person, which change is most likely?",
  choices:["A. Blood glucose rises","B. Liver glycogen breakdown falls and blood glucose tends to fall","C. Muscle releases more glucose to compensate","D. Insulin release increases"],
  a:"B. Without glucagon signaling, the liver releases less glucose. C is the trap: muscle can't release glucose into the blood. Other hormones like epinephrine and cortisol would partly compensate, which is why blood glucose falls less than you might expect."},
 {q:"Discrete question. Glycogen phosphorylase removes glucose units using phosphate rather than water. Why is that an advantage for a working muscle?",
  choices:[],
  a:"The glucose comes off already phosphorylated, as glucose 1 phosphate, which is converted to glucose 6 phosphate. That skips the hexokinase step, which would cost one ATP. So each glucose from glycogen gives the muscle one more net ATP in glycolysis than free glucose from the blood. It also traps the glucose inside the muscle, which is exactly what the muscle wants."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what glucagon does.",
 a:"Glucagon is a hormone your pancreas releases when blood sugar starts to drop, like overnight. It mainly talks to your liver, telling it to break down stored sugar and to build new sugar from scraps like lactate and amino acids. It also tells the liver to stop burning that sugar itself, so it goes into the blood for your brain. During a long fast, it helps the liver make ketones as a backup fuel. It's the opposite of insulin: insulin says store, glucagon says release."},
{p:"<b>Notice what we did.</b> We asked which tissue has the receptor. A hormone only acts where its receptor is, and asking where the receptor is explained why glucagon is a liver hormone and why muscle glycogen can't help your blood sugar."}
]};
