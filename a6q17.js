window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q17 = {
title: "How does insulin get glucose into a muscle cell?",
blocks: [
{p:"After a big meal, the sugar in your blood rises, and within an hour or two it's back down. Much of that glucose went into your muscles. But here's the puzzle: insulin never enters the muscle cell, and insulin doesn't carry glucose anywhere. So how does a hormone sitting outside a cell make sugar pour in? The answer is one of the neatest tricks in cell biology: the cell keeps its doors in storage and brings them out on demand."},

{h:"Fundamentals"},
{q:"Can glucose just diffuse across a cell membrane?",
 a:"Hardly at all. Glucose is covered in OH groups, so it's very polar and surrounded by water. The membrane's core is hydrophobic. Water always wins: pulling glucose away from water into that oily core costs too much energy. So glucose needs a protein door, a transporter."},
{q:"What kind of transport moves glucose into muscle?",
 a:"Facilitated diffusion through a transporter called GLUT4. Glucose moves from high concentration outside to lower concentration inside, so it's downhill and needs no ATP. The transporter just gives it a path. The common wrong answer is active transport. Muscle doesn't pump glucose in. It opens more doors and lets the gradient do the work."},
{q:"Insulin is a protein. Can it get into the cell to give instructions?",
 a:"No. Insulin is a peptide hormone, large and polar, so it can't cross the membrane either. It binds a receptor on the outside of the cell, and the receptor carries the message across. This is the general rule for protein hormones: they work through surface receptors, while small fat soluble hormones like steroids can pass through and act inside."},
{q:"Where is GLUT4 when insulin is low?",
 a:"Mostly inside the cell, in the membranes of small storage vesicles. Only a few GLUT4 transporters sit in the plasma membrane. So when insulin is low, muscle takes up relatively little glucose, even if the blood has plenty. The doors exist, they're just in the closet."},

{p:"So the message has to travel from a receptor on the outside to vesicles on the inside. How does a cell pass a message like that?"},

{q:"Besides muscle, which tissue has GLUT4 that responds to insulin?",
 a:"Fat tissue. Adipose cells also store GLUT4 in vesicles and bring it to the surface when insulin rises, so after a meal they take up glucose too. Muscle takes up more in total because there's so much of it. Heart muscle also uses GLUT4."},

{h:"Connecting the courses"},
{q:"The insulin receptor is a receptor tyrosine kinase. Take the name apart. What does it do when insulin binds?",
 a:"A kinase adds phosphate groups, and a tyrosine kinase adds them to tyrosine side chains. When insulin binds, the receptor changes shape, and its inside portions phosphorylate each other on tyrosines. Those phosphates become docking spots for other proteins, starting a chain of signals inside the cell. Structure begets function: adding a bulky, negatively charged phosphate changes what a protein can bind."},
{q:"What happens after the receptor turns on?",
 a:"It phosphorylates adapter proteins called insulin receptor substrates. These recruit an enzyme, PI3 kinase, which adds a phosphate to a membrane lipid. That lipid recruits and helps activate a kinase called Akt. Akt and related signals cause the GLUT4 vesicles to move to the plasma membrane and fuse with it. You don't need every protein name to understand it. The idea is a relay: each step turns on the next."},
{q:"How does a vesicle delivering GLUT4 actually get the transporter into the surface?",
 a:"The vesicle fuses with the plasma membrane, using the same SNARE machinery that cells use for secretion. When it fuses, its membrane becomes part of the plasma membrane, and the GLUT4 proteins in it now face outward. It's like adding new panels to a wall, each with a door already built in. When insulin falls, GLUT4 is pulled back in by endocytosis and returned to storage."},
{q:"Once glucose is inside the muscle cell, why doesn't it just leak back out through the same doors?",
 a:"Hexokinase immediately adds a phosphate, making glucose 6 phosphate. The phosphate gives it a negative charge, and GLUT4 doesn't transport the phosphorylated form, so it's trapped. That also keeps free glucose inside low, which keeps the gradient running downhill into the cell. Hexokinase has a low Km for glucose, so it works near full speed even at modest glucose levels. The muscle then burns that glucose or stores it as glycogen."},

{q:"Why bring stored transporters to the surface instead of making new ones when insulin rises?",
 a:"Speed. Making new protein means transcription, translation, folding and shipping, which takes hours. Moving vesicles that already exist takes minutes. After a meal, blood glucose rises quickly, so the cell needs a fast response. Keeping a ready supply in storage lets it act on the timescale of a meal."},

{h:"Predicting new cases"},
{q:"In type 1 diabetes, the pancreas makes little or no insulin. Predict what happens to GLUT4 and blood glucose after a meal.",
 a:"Without insulin, GLUT4 stays mostly in its storage vesicles. Muscle and fat take up much less glucose, so blood glucose stays high after a meal. The glucose is there, the transporters are there, they just never get moved to the surface. That's why people with type 1 diabetes need insulin from outside."},
{q:"In type 2 diabetes, insulin is often present, sometimes at high levels, but blood glucose is still high. What does that suggest?",
 a:"The cells respond poorly to insulin, which is called insulin resistance. The signal from the receptor to the GLUT4 vesicles is weakened, so fewer transporters reach the surface. The tempting wrong answer is that GLUT4 is missing. In most people with type 2 diabetes the transporter exists, but the signaling that moves it is impaired. Exactly where and why the signaling fails is still an area of active research."},
{q:"Exercising muscle takes up more glucose even when insulin is low. How could that be?",
 a:"Contraction can move GLUT4 to the surface through a separate pathway that doesn't depend on insulin. Signals linked to the muscle's energy state, such as a rise in AMP when ATP is being used fast, help drive this. That's one reason exercise helps control blood glucose in people with diabetes. Two different signals, one shared result: more doors in the wall."},
{q:"Would you expect liver cells and brain neurons to need insulin to take up glucose?",
 a:"No. The liver mainly uses GLUT2, which sits in the membrane all the time and lets glucose move in or out depending on the gradient. The brain uses GLUT1 and GLUT3, which are also always at the surface. That makes sense: the brain needs a steady supply no matter what insulin is doing. Is it true everywhere? No. Insulin controlled glucose uptake is mainly a feature of muscle and fat."},

{h:"MCAT level"},
{mcat:{passage:"Muscle cells are treated with insulin, and GLUT4 location is tracked using a tagged version of the protein. Without insulin, most GLUT4 is in internal vesicles. Within minutes of adding insulin, much more GLUT4 is found in the plasma membrane, and glucose uptake rises several fold. A drug that blocks PI3 kinase prevents both effects. Total GLUT4 protein in the cell does not change during the experiment. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains the rise in glucose uptake?",
  choices:["A. Insulin causes more GLUT4 to be made","B. Insulin moves existing GLUT4 to the plasma membrane","C. Insulin carries glucose into the cell","D. Insulin turns GLUT4 into an active transporter"],
  a:"B. Total GLUT4 doesn't change, so the transporters weren't newly made. They moved. A is tempting, but it contradicts the data, and making new protein would take longer than minutes. C and D misunderstand both insulin and GLUT4."},
 {q:"Why does blocking PI3 kinase prevent the effect?",
  choices:["A. PI3 kinase is the glucose transporter","B. PI3 kinase is part of the signaling chain from the receptor to the GLUT4 vesicles","C. PI3 kinase breaks down insulin","D. PI3 kinase phosphorylates glucose"],
  a:"B. The receptor's signal passes through PI3 kinase on the way to moving GLUT4. Block one link and the message never arrives. D is the trap: phosphorylating glucose is real, but that's hexokinase, and it happens after glucose enters, so it doesn't explain why uptake failed."},
 {q:"Which statement is true but doesn't explain the results?",
  choices:["A. Glucose is polar and needs a transporter to cross the membrane","B. GLUT4 moved to the surface after insulin","C. Blocking a signaling enzyme stopped GLUT4 movement","D. Glucose uptake tracked the amount of GLUT4 at the surface"],
  a:"A. It's true glucose needs a transporter, but that's true with or without insulin, so it can't explain why insulin changed uptake. B, C and D directly explain the results."},
 {q:"Discrete question. GLUT4 carries out facilitated diffusion. If the glucose concentration inside a cell somehow became higher than outside, which way would glucose move through GLUT4, and why doesn't that normally happen?",
  choices:[],
  a:"Out of the cell, because facilitated diffusion always runs down the gradient. It doesn't normally happen because hexokinase phosphorylates incoming glucose right away, keeping free glucose inside very low and trapping glucose 6 phosphate, which GLUT4 can't carry."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how insulin gets glucose into muscle.",
 a:"Glucose can't cross a cell membrane on its own, so it needs protein doors called GLUT4. When insulin is low, muscle keeps most of those doors stored inside the cell in little bubbles. Insulin binds a receptor on the outside, which sets off a chain of signals inside that moves the bubbles to the surface, where they merge with the membrane and put the doors in place. Glucose then flows in downhill, and the cell traps it by adding a phosphate. In type 2 diabetes, that signal is weakened, so fewer doors open and sugar stays in the blood."},
{p:"<b>Notice what we did.</b> We asked whether insulin could actually reach the glucose, saw that it couldn't, and so went looking for a messenger. When a signal outside a cell changes something inside, follow the relay from receptor to target."}
]};
