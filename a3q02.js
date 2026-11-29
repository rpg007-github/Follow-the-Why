window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q02 = {
title: "What is energy in a cell?",
blocks: [
{p:"You hear the word all day. Energy drinks. Low energy. Burn off some energy. But ask what energy actually is inside a cell and most students go quiet. It isn't a fluid sloshing around. You can't put it in a test tube by itself. So what is it, physically, and where does a cell keep it? Let's pin it down, because every pathway you'll ever study is really an answer to this question."},

{h:"Fundamentals"},
{q:"When a biologist says a molecule \"has energy,\" what does that actually mean?",
 a:"Energy is the capacity to do work, to move something or build something. In a cell it's mostly potential energy, stored in arrangements: which atoms are holding which electrons, and how far things are from where they'd rather be. The common wrong answer is that energy sits inside a bond like a coiled spring and pops out when the bond breaks. Breaking any bond actually costs energy. Energy is released when new, stronger bonds form in the products."},
{q:"What kinds of work does a cell need energy for?",
 a:"Three kinds. Chemical work: building proteins, DNA and membranes, which are uphill reactions. Transport work: pumping ions and molecules against their gradients, like the sodium potassium pump. Mechanical work: muscle contraction, cilia beating, chromosomes being pulled apart. All three need a supply, and all three leave some heat behind."},
{q:"Where does the energy in your food come from in the first place?",
 a:"The sun. In photosynthesis, light energy pulls electrons off water and pushes them, through many steps, onto carbon dioxide, making sugar. That's like carrying a ball up a hill. When you eat the sugar, your cells let those electrons fall back down to oxygen and catch the energy on the way. Energy in biology is electrons falling toward something that wants them more."},
{q:"Why does a cell use ATP as a go between instead of using sugar directly for every job?",
 a:"Because the fuel is burned in one place and the work happens everywhere. ATP is small, it moves around the cell easily, and breaking it to ADP and phosphate releases a convenient packet of energy that matches the size of a single step of work. Think of it as a currency, cash you can spend anywhere. The analogy stops working in one way: you save money, but a cell doesn't stockpile much ATP. It spends and remakes it constantly."},
{q:"Is a molecule of ATP itself the energy?",
 a:"Not quite. The energy is in the fact that the cell keeps ATP far more concentrated relative to ADP and phosphate than equilibrium would allow. A pile of ATP at equilibrium with its breakdown products would do no work. What the cell really stores is a chemical imbalance, and ATP is the form that imbalance takes."},

{p:"So notice a theme already. Energy in a cell keeps turning out to be a difference: electrons that could be somewhere lower, molecules held away from equilibrium. Hold on to that."},

{h:"Connecting the courses"},
{q:"From General Chemistry and Physics, energy is never created or destroyed. So when your cells \"use up\" energy, where does it go?",
 a:"It's converted, and much of it ends up as heat. That's why you sit at about 37 °C in a cooler room. The energy isn't gone. It's just spread out in a form the cell can't use for work anymore. That's the first law of thermodynamics showing up in your own body temperature."},
{q:"Then why can't the cell recapture that heat and use it again?",
 a:"Second law. To get work out of heat you need a temperature difference, like a hot side and a cold side of an engine. A cell is basically the same temperature everywhere, so heat can't drive anything. The energy that can still do work at constant temperature is called free energy, G. That's why biochemists care about ΔG, not just heat."},
{q:"A cell keeps far more sodium outside than inside, and the inside is negative. Is that difference a form of energy?",
 a:"Yes. Ions on one side of a membrane, held there against their tendency to spread out, are like water piled up behind a dam. There's a concentration difference and a charge difference, together called an electrochemical gradient. In your intestine, sodium rushing back into the cell drags glucose in with it through a transporter. Mitochondria use the same idea with protons to make ATP. A gradient is stored energy."},
{q:"From Biology I, which macromolecules can a cell tap for energy, and what do they have in common?",
 a:"Carbohydrates and fats mostly, and proteins when needed. What they share is lots of carbon bonded to hydrogen. Those electrons are shared fairly evenly and held loosely compared with how oxygen would hold them, so they have a long way to fall. Nucleic acids aren't a fuel for you. The cell breaks them down and recycles the parts."},
{q:"So list the forms energy takes in a cell. How many did we find?",
 a:"At least three, and they convert into each other. Electrons held loosely in food molecules. Chemical imbalance, like a high ratio of ATP to ADP. And gradients across membranes, like the proton gradient in mitochondria or the sodium gradient across every cell. Metabolism is largely the business of turning one of these into another."},

{h:"Predicting new cases"},
{q:"Digoxin, a heart medicine, partly blocks the sodium potassium pump in heart muscle. Predict what happens to sodium inside the cell, and why that might make the heart squeeze harder.",
 a:"With the pump slowed, sodium builds up inside. That shrinks the sodium gradient. Heart cells use that gradient to push calcium out through a sodium calcium exchanger, so with less gradient, more calcium stays inside. More calcium means stronger contraction. One weakened gradient changes another. That's why the drug has been used in heart failure, and why its dose has to be watched so carefully."},
{q:"A red blood cell has no mitochondria. Does it still need energy, and where does it get it?",
 a:"It still needs ATP, mainly to run its ion pumps and keep its flexible shape so it can squeeze through capillaries. It makes ATP from glycolysis alone, turning glucose into lactate. That's a real weak point. In pyruvate kinase deficiency, an enzyme near the end of glycolysis doesn't work well, ATP runs low, and red cells break down early, causing a hemolytic anemia."},
{q:"A bacterium has no mitochondria either, but many bacteria make ATP with a proton gradient. Where could that gradient be?",
 a:"Across the bacterium's own plasma membrane. The electron carriers sit in that membrane and pump protons out of the cell, and ATP synthase lets them back in. Same idea, different address. This is also part of the evidence that mitochondria came from bacteria that once lived inside another cell."},
{q:"Is a plant leaf only making energy, never spending it?",
 a:"No, and this is a common misconception. Plants make sugar by photosynthesis, but every living plant cell also runs glycolysis and has mitochondria, and burns sugar for ATP, day and night. Roots, which never see light, depend entirely on sugar shipped down from the leaves."},

{h:"MCAT level"},
{mcat:{passage:"Cultured intestinal cells take up glucose through a transporter that moves one glucose into the cell together with sodium ions. Researchers treat the cells with a drug that blocks the sodium potassium pump. Over the next hour, sodium inside the cells rises steadily, and the rate of glucose uptake falls. ATP levels inside the cells stay normal or rise slightly. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does glucose uptake fall even though ATP levels stay normal?",
  choices:["A. The sodium gradient that powers the transporter runs down","B. The transporter hydrolyzes ATP directly to move glucose","C. The drug binds the glucose transporter","D. The cells burn glucose faster, so they need less"],
  a:"A. The transporter is powered by sodium moving down its gradient, which the pump builds. B is the tempting wrong answer, but if the transporter used ATP directly, normal ATP would keep it running. C isn't supported anywhere in the passage. D gets the logic backward."},
 {q:"Why might ATP rise slightly after the drug is added?",
  choices:["A. The drug makes mitochondria work faster","B. A major consumer of ATP has been switched off","C. Sodium is converted into ATP","D. Glucose uptake increases"],
  a:"B. The sodium potassium pump uses a large share of a cell's ATP. Block it and less ATP is spent, so the level can creep up. C is impossible, since sodium carries no usable electrons. D contradicts the passage."},
 {q:"Which statement best explains what directly drives glucose into these cells?",
  choices:["A. ATP hydrolysis releases free energy","B. Glucose is more concentrated outside the cell","C. Sodium moving down its electrochemical gradient","D. Glucose is oxidized as it enters"],
  a:"C. A is the trap: it's true that ATP hydrolysis releases free energy, but it doesn't answer what drives this transporter. ATP pays for the gradient, and the gradient pays for glucose. B can't be the driver, because these cells can pull glucose in even when it's more concentrated inside. D is wrong because glucose isn't oxidized during transport."},
 {q:"Discrete question. Burning one mole of glucose releases about 2,870 kJ of free energy. If a cell makes 30 ATP per glucose, and each ATP stores about 30.5 kJ per mole under standard conditions, roughly what fraction is captured?",
  choices:[],
  a:"30 times 30.5 is about 915 kJ. Divide by 2,870 and you get about 0.32, roughly a third. The rest becomes heat. Real cell conditions shift both numbers, so treat this as an estimate, but the lesson holds: a good share is captured, and the leftover is what keeps you warm."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what energy is in a cell.",
 a:"Energy in a cell isn't a substance, it's a difference that can do work. Food holds electrons that could fall to oxygen, and the cell catches the energy as they fall. It stores that energy briefly as ATP, kept out of balance with its breakdown products, and as ion gradients across membranes, like water behind a dam. The cell spends those to build molecules, pump ions and move muscles. Whatever isn't captured becomes heat, which is why you're warm."},
{p:"<b>Notice what we did.</b> We took a vague word and asked a physical question: where is the difference, and what flows down it? Ask that every time you meet energy in biology."}
]};
