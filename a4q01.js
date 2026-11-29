window.LESSONS = window.LESSONS || {};
window.LESSONS.a4q01 = {
title: "Why is glucose the fuel everyone talks about?",
blocks: [
{p:"Your doctor checks your blood glucose. Not your blood fructose, not your blood fat in the same way, glucose. Diabetes is defined by it. Sports drinks are built around it. Plants make it from sunlight. So here's the question you should be asking: out of all the molecules a cell could burn, why does this one six carbon sugar get top billing? Is it the most energy rich? Spoiler: no. So what makes it special? Let's reason it out."},

{h:"Fundamentals"},
{q:"What is glucose, in plain words, and what does burning it make?",
 a:"Glucose is a small sugar with six carbons, twelve hydrogens and six oxygens, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>. Burning it completely, whether in a flame or in your mitochondria, gives six carbon dioxide and six water. The difference is that your cells do it in many small steps and catch much of the energy as ATP instead of losing it all as heat."},
{q:"Is glucose the most energy rich fuel you have?",
 a:"No, and this is the common wrong answer. Fat holds about 9 kilocalories per gram, and carbohydrate holds about 4. Look at the structure: nearly every carbon in glucose already carries an oxygen, so it's partly oxidized. Its electrons have already fallen part of the way. Fat carbons are covered in hydrogens, with electrons that still have a long way to fall. Energy in biology is electrons falling toward something that wants them more, and fat has more distance left to fall."},
{q:"Then what does glucose have going for it? Think about where it has to travel.",
 a:"It dissolves in water. All those OH groups hydrogen bond with water, so glucose rides freely in the blood with no carrier protein. Fatty acids are mostly hydrocarbon and need albumin or lipoprotein particles to travel. A fuel that dissolves can reach every cell quickly, and that matters for a body made mostly of water."},
{q:"Where in the cell does glucose start to be broken down, and why does that matter?",
 a:"In the cytosol, by glycolysis. Glycolysis needs no oxygen and no mitochondria. So glucose can give some ATP to any cell, in any condition. Fat, by contrast, is burned by beta oxidation inside mitochondria and requires oxygen at the end of the chain. Glucose is the fuel that works even when things go wrong."},

{p:"So glucose isn't the richest fuel. It's the most available one. Keep that idea in mind, because it explains almost everything else."},

{h:"Connecting the courses"},
{q:"In Biology I you learned that photosynthesis makes glucose. Why does that put glucose at the center of the whole food web?",
 a:"Plants use light energy to push electrons from water up onto carbon dioxide, building sugar. Almost every food chain on land starts there. Starch, cellulose and sucrose are all made of glucose or contain it. So glucose isn't just one fuel among many. It's the main form in which captured sunlight enters living things, and animals evolved to use what was most common."},
{q:"From Organic Chemistry, glucose spends nearly all its time as a six membered ring. Why might its particular shape make it a good molecule to keep floating in your blood?",
 a:"In the most stable chair form of beta glucose, every bulky group sits in the roomy equatorial position. That makes the ring unusually stable, so very little glucose is in the open chain form at any moment. The open chain form has a reactive aldehyde that can stick to proteins without an enzyme. Glucose spends less time in that reactive form than many other sugars, which is one proposed reason evolution settled on it as the blood sugar. Structure begets function."},
{q:"Glucose enters a cell through a GLUT transporter, then hexokinase adds a phosphate. Why add the phosphate right away?",
 a:"Glucose 6 phosphate carries a negative charge, so it can't slip back out through the GLUT transporter. It's trapped. Adding the phosphate also keeps the free glucose concentration inside the cell low, so glucose keeps flowing in down its gradient. One step, two jobs."},
{q:"Your brain uses a large share of your resting energy and normally runs almost entirely on glucose. Why can't it just burn fat?",
 a:"Long chain fatty acids travel bound to albumin and cross the blood brain barrier poorly, so the brain gets little of its energy from them. Glucose crosses easily on GLUT transporters. During long fasting, the liver turns fat into ketone bodies, which are small and water soluble, and the brain shifts a good part of its fuel to them. So the brain can adapt, but glucose is its everyday fuel."},

{q:"Why does the body hold fasting blood glucose in a narrow range instead of letting it drift?",
 a:"Too low, and the brain is in trouble fast, because it stores very little fuel of its own and depends on a steady supply from the blood. Too high, and glucose starts doing damage: it sticks to proteins without an enzyme, and in the kidney it spills into the urine and pulls water with it, which is why untreated diabetes causes thirst and frequent urination. Water always wins. So insulin and glucagon keep glucose between those two dangers."},

{h:"Predicting new cases"},
{q:"A red blood cell has no mitochondria. Predict what fuel it uses and what it makes as an end product.",
 a:"Only glucose, by glycolysis. Without mitochondria there's no Krebs cycle, no electron transport chain and no beta oxidation. To keep glycolysis running, it must regenerate NAD+, so it hands the electrons from NADH onto pyruvate and makes lactate. Is glucose the fuel everywhere? For a red blood cell, it's the only option."},
{q:"Someone with type 1 diabetes skips insulin. Their blood glucose is very high, yet their muscle and fat cells act starved. How can both be true?",
 a:"In muscle and fat, insulin moves GLUT4 transporters to the cell surface. Without insulin, glucose piles up in the blood but can't get into those cells efficiently. The body reads that as starvation, breaks down fat, and the liver makes ketone bodies, which can build up dangerously. Plenty of fuel, no door. That's why insulin, not glucose, is the missing piece."},
{q:"A bacterium like E. coli is offered both glucose and lactose. Which does it use first, and why does that fit our story?",
 a:"Glucose. E. coli keeps the genes for lactose use mostly off while glucose is around, through the lac operon and catabolite repression. Glucose goes straight into glycolysis with no extra enzymes to build, so it's the cheapest sugar to use. Even a bacterium treats glucose as the default fuel."},
{q:"A marathon runner hits the wall around the point when muscle and liver glycogen run low, even though they still have plenty of body fat. Why?",
 a:"Fat burns more slowly, because getting fatty acids out of storage, into mitochondria and through beta oxidation takes time, and it needs more oxygen per ATP. Glucose from glycogen gives ATP faster. When glycogen runs out, the runner can only go as fast as fat burning allows, so the pace drops sharply. The richest fuel isn't the fastest fuel."},

{q:"A plant cell in the dark can't photosynthesize. What does it burn to stay alive?",
 a:"Glucose, released from its stored starch. Plant cells have mitochondria too, and they run glycolysis, the Krebs cycle and the electron transport chain just like your cells do. Students often think plants only make sugar and never burn it. They do both: they make glucose in the light and respire it day and night."},

{h:"MCAT level"},
{mcat:{passage:"Researchers incubate two cell types in a medium containing glucose and oxygen. Cell type 1 is red blood cells. Cell type 2 is cultured neurons. They measure ATP and lactate before and after adding cyanide, which blocks complex IV of the electron transport chain. In red blood cells, ATP stays nearly the same and lactate output is unchanged. In neurons, ATP falls sharply and lactate output rises. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why are red blood cells nearly unaffected by cyanide?",
  choices:["A. They lack mitochondria and make ATP only by glycolysis","B. Glucose blocks cyanide from entering the cell","C. Hemoglobin binds all of the cyanide","D. Red blood cells use fat instead of glucose"],
  a:"A. Cyanide acts on complex IV in mitochondria. A cell with no mitochondria never used that pathway, so blocking it changes nothing. C is tempting because cyanide can interact with iron containing proteins, but the passage gives no evidence for that, and it wouldn't explain why lactate output is unchanged. D is simply false: red blood cells can't burn fat."},
 {q:"Why does lactate output rise in neurons after cyanide?",
  choices:["A. Cyanide is converted into lactate","B. NADH can't unload into the chain, so cells convert pyruvate to lactate to regenerate NAD+","C. Neurons stop using glucose","D. Lactate is needed to carry oxygen"],
  a:"B. With complex IV blocked, the chain backs up and NADH piles up. Making lactate hands electrons from NADH to pyruvate, freeing NAD+ so glycolysis can continue. C is the opposite of what happens: glucose use by glycolysis goes up."},
 {q:"Which statement best explains why neuron ATP falls even though glycolysis speeds up?",
  choices:["A. Glucose is soluble in water","B. Glycolysis yields only 2 ATP per glucose, far less than complete oxidation","C. Neurons contain mitochondria","D. Cyanide is a poison"],
  a:"B. Glycolysis alone gives a net 2 ATP per glucose, compared with roughly 30 or more when glucose is fully oxidized with oxygen. Speeding up glycolysis can't make up the difference. A, C and D are all true statements, but none of them explains the size of the ATP drop. That's the trap: a true fact that doesn't answer the question asked."},
 {q:"Discrete question. Write the balanced equation for complete oxidation of glucose and say who loses electrons and who catches them.",
  choices:[],
  a:"C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> gives 6 CO<sub>2</sub> + 6 H<sub>2</sub>O. The carbons of glucose lose electrons and end up as carbon dioxide. Oxygen catches the electrons, through the electron transport chain, and ends up as water. Here's the twist: every oxygen atom you breathe in becomes water, at complex IV. The oxygen atoms in the carbon dioxide come from glucose itself and from water molecules added during the Krebs cycle. The simple equation hides that, because water appears on both sides and cancels out."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why glucose is the fuel everyone talks about.",
 a:"Glucose isn't the most energy packed fuel, since fat holds more than twice as much per gram. What makes glucose special is that it dissolves in blood, gets into almost every cell, and can be broken down for some energy even without oxygen or mitochondria. Plants make it from sunlight, so it's the most common fuel in food. Your brain and red blood cells depend on it, which is why the body keeps blood glucose in a tight range. When that control fails, as in diabetes, the whole body feels it."},
{p:"<b>Notice what we did.</b> We tested the obvious answer, that glucose must be the richest fuel, and it failed. Then we asked a better question: what does a fuel need besides energy? Availability, solubility and working without oxygen turned out to matter more."}
]};
