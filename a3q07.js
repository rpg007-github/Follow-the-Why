window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q07 = {
title: "What does it mean to burn food?",
blocks: [
{p:"We say we \"burn\" calories, and it sounds like a figure of speech. It isn't, quite. The chemistry that happens when a log burns in a campfire and the chemistry that happens when your cells use sugar end in exactly the same place. Same starting materials, same products, same total energy. And yet one gives you flames and the other gives you a heartbeat. So what's the same, and what's different? Let's take it apart."},

{h:"Fundamentals"},
{q:"What actually happens when sugar burns in a flame?",
 a:"It reacts with oxygen and becomes carbon dioxide and water, releasing a lot of energy as heat and light. Chemists call that combustion. The key event is that electrons move from the sugar's carbons and hydrogens onto oxygen, which wants them much more. That's oxidation."},
{q:"Write the overall equation for burning glucose. Is it the same in your cells?",
 a:"C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> → 6 CO<sub>2</sub> + 6 H<sub>2</sub>O. Yes, your cells run the same overall reaction, and the total free energy released is the same, about 2,870 kJ per mole. Students often assume the body must release less because it's gentler. It doesn't. The total is set by where you start and where you end."},
{q:"Then what's different between a flame and a cell?",
 a:"The path. A flame releases the energy in one rush, almost all as heat. A cell breaks the job into dozens of small steps, each run by an enzyme at body temperature, and catches a good share of the energy, roughly a third, as ATP. The rest still comes out as heat, which keeps you at 37 °C."},
{q:"When you lose fat, where does the mass actually go?",
 a:"Mostly out through your lungs. The carbons in the fat leave as carbon dioxide that you breathe out, and the hydrogens leave as water. The common wrong answer is that fat is turned into energy or into heat, as if the mass vanished. Energy is released, but the atoms are all still there. They just leave in a different form."},

{q:"The oxygen you breathe in: does it leave as the carbon dioxide you breathe out?",
 a:"No, and this is a very common mistake. The oxygen you breathe catches the electrons at the end of the chain and becomes water. The oxygen atoms in the carbon dioxide you exhale come from the food molecules and from water used in the Krebs cycle. Follow the atoms and the electrons separately, and the bookkeeping works."},

{h:"Connecting the courses"},
{q:"From General Chemistry, why is the total energy the same in a flame and in a cell?",
 a:"Because free energy and enthalpy are state functions. They depend only on the starting state and the final state, not on the route between. That's Hess's law. It's also why food Calories can be estimated by burning food in a calorimeter. The numbers on food labels are adjusted for how much of each food your body actually digests, but the starting idea is that burning in a box and burning in a body release the same energy."},
{q:"In the flame, electrons jump straight from sugar to oxygen. In the cell, who catches them first, and where do they end up?",
 a:"Sugar's carbons and hydrogens lose electrons. NAD+ catches most of them as a hydride, one proton with two electrons, becoming NADH, and the extra proton leaves as H+. FAD catches some as two hydrogen atoms, becoming FADH<sub>2</sub>. Those carriers hand the electrons to the electron transport chain, and the electrons end on oxygen at complex IV, which picks up protons and becomes water. When hydrogen moves, count the electrons."},
{q:"Where in the cell does each part of burning glucose happen, and why there?",
 a:"Glycolysis happens in the cytosol. Pyruvate is then carried into the mitochondrial matrix, where it's oxidized and fed into the Krebs cycle, which releases the carbon dioxide. The electron transport chain sits in the inner mitochondrial membrane. That location makes sense, because the chain stores energy by pumping protons across a membrane, and you can't build a gradient without a barrier. The inner membrane is folded into cristae, giving lots of surface for the chain. Structure begets function."},
{q:"Why does breaking the burn into many small steps let the cell capture energy?",
 a:"Think of a staircase instead of a cliff. Each step releases a modest amount of energy, close to the size the cell can use, such as making one ATP or pumping a few protons. Drop everything at once, and there's no machine that can catch that much energy in a single packet, so it all becomes heat. The analogy stops working in one place: real steps aren't all the same height. Some release a lot and some almost nothing."},
{q:"Your cells burn sugar at 37 °C. A flame needs to be lit. Why don't your cells need a match?",
 a:"Enzymes. A match supplies enough heat to push some sugar molecules over the activation energy barrier, and the heat from that reaction lights the next molecules. Enzymes lower the barrier for each step instead, so the reaction goes at body temperature. And because each enzyme can be turned up or down, the cell controls how fast it burns fuel."},

{p:"So the end points are fixed by chemistry, and the path is controlled by biology. Now let's see what happens when the path gets broken."},

{h:"Predicting new cases"},
{q:"Dinitrophenol (DNP) makes the inner mitochondrial membrane leaky to protons. Predict what happens to fuel burning, ATP and body temperature.",
 a:"Protons leak back into the matrix without going through ATP synthase. With no gradient pushing back, the chain runs faster, so fuel burns faster and oxygen use rises. But ATP production falls, because the gradient is wasted. All that energy comes out as heat. DNP was once sold as a weight loss drug in the 1930s, and it caused deaths from overheating. It's a burn with the capture step cut out."},
{q:"Newborns have brown fat, which contains a protein that lets protons leak back on purpose. Why would that be useful?",
 a:"It's a built in heater. Brown fat burns fuel and lets the proton gradient run down through this uncoupling protein, so the energy becomes heat instead of ATP. A newborn loses heat quickly and can't shiver well, so brown fat helps keep it warm. It's the same idea as DNP, but controlled by the body and limited to one tissue."},
{q:"Yeast making bread dough has little oxygen. Do they still burn sugar?",
 a:"Only partway. Without oxygen at the end, they run glycolysis and turn pyruvate into ethanol and carbon dioxide, which is fermentation. The carbon dioxide makes the bread rise. Ethanol still holds plenty of electrons, which is why alcohol burns in a flame. Fermentation is a partial burn: the yeast gets a little ATP and leaves most of the energy in the ethanol."},
{q:"Cyanide blocks complex IV, the step where electrons are handed to oxygen. Is that like putting out the fire?",
 a:"Yes, and quickly. Electrons can't reach oxygen, so the whole chain backs up, NADH piles up, and the Krebs cycle slows because it runs short of NAD+. ATP production crashes. Cells fall back on glycolysis and make lactate, but that can't supply the heart and brain for long. The fuel is still there. The end of the staircase is blocked."},

{h:"MCAT level"},
{mcat:{passage:"Isolated mitochondria are supplied with a fuel, ADP, phosphate and oxygen. Researchers measure oxygen use, ATP production and the temperature of the chamber. Then they add a chemical that makes the inner membrane permeable to protons. After it's added, oxygen use increases, ATP production drops to near zero, and the chamber warms slightly. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does oxygen use increase after the chemical is added?",
  choices:["A. The proton gradient no longer resists pumping, so electrons flow faster","B. The chemical supplies extra fuel","C. ATP synthase uses oxygen directly","D. The chemical blocks complex IV"],
  a:"A. Normally a large proton gradient pushes back against the pumps and slows electron flow. Dissipate it and the chain speeds up, so oxygen is used faster. D would make oxygen use fall, not rise. C is wrong because ATP synthase uses protons, not oxygen."},
 {q:"Why does ATP production drop to near zero?",
  choices:["A. Fuel runs out","B. Protons return to the matrix without passing through ATP synthase","C. Electrons stop flowing","D. ADP is destroyed"],
  a:"B. ATP synthase is driven by protons flowing through it. If they can leak back another way, there's no driving force. C is the opposite of what happens: electrons are flowing faster than before."},
 {q:"Which statement best explains why the chamber warms?",
  choices:["A. Oxygen is the final electron acceptor","B. Energy from electron flow is released as heat instead of being captured in ATP","C. Mitochondria are found in all animal cells","D. ATP hydrolysis is exergonic"],
  a:"B. The energy from electrons falling to oxygen still has to go somewhere, and with no ATP being made, it becomes heat. A is the trap: it's true that oxygen is the final electron acceptor, but that doesn't explain the warming. D is also true but irrelevant, since ATP isn't being made here."},
 {q:"Discrete question. How many molecules of O<sub>2</sub> are needed to burn one glucose completely, and how many electrons are moved onto oxygen in total?",
  choices:[],
  a:"Six O<sub>2</sub>. Each O<sub>2</sub> needs four electrons to become two waters, so 6 times 4 is 24 electrons. You can check it from the carbons: the average glucose carbon has an oxidation number of 0, and carbon dioxide's is plus 4, so each of the six carbons gives up 4 electrons, which is 24."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what it means for your body to burn food.",
 a:"Burning means moving electrons from food onto oxygen, making carbon dioxide and water. Your cells do exactly the same overall reaction as a campfire and release the same total energy. The difference is that cells do it in many small, enzyme controlled steps at body temperature. That lets them catch about a third of the energy as ATP instead of losing it all as heat. The carbon leaves as the carbon dioxide you breathe out."},
{p:"<b>Notice what we did.</b> We separated where a reaction starts and ends from the path it takes. Chemistry fixes the end points, and biology controls the path."}
]};
