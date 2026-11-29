window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q11 = {
title: "If burning sugar is downhill, why don't you burst into flames?",
blocks: [
{p:"You're full of sugar and fat. You're surrounded by oxygen. Burning sugar is about as downhill as reactions get. So by the logic of ΔG, you should be a fire waiting to happen. And yet you sit here at a comfortable 37 °C, burning fuel all day without a spark. What's holding the reaction back, and how do your cells let it go just a little at a time? This puzzle is really about the difference between whether something can happen and whether it does."},

{h:"Fundamentals"},
{q:"First, is burning sugar really downhill?",
 a:"Very. Burning one mole of glucose to carbon dioxide and water releases about 2,870 kJ of free energy. Electrons move from sugar's carbons and hydrogens onto oxygen, which wants them much more. Energy in biology is electrons falling toward something that wants them more, and this is a long fall."},
{q:"Then why does a bowl of sugar just sit there?",
 a:"Because there's a hill to climb before the slide down. To react, molecules have to be pushed into a strained, high energy arrangement called the transition state. The energy needed to reach it is the activation energy. Downhill overall doesn't mean fast. Picture a boulder resting in a dip at the top of a cliff. It could fall a long way, but first it has to be lifted over the lip."},
{q:"What does a match do, then?",
 a:"It supplies heat, which gives some sugar molecules enough energy to get over the hill. Once they react, they release far more heat than the match supplied, and that heat pushes neighboring molecules over the hill too. That's a chain reaction, and that's what a flame is. The match pays the entry fee once, and the reaction keeps paying it after that."},
{q:"Why doesn't body temperature work like a match?",
 a:"Because 37 °C is far too cool. At any temperature, molecules have a spread of energies, and only the fastest few have enough to clear the activation barrier. At body temperature, for sugar reacting directly with oxygen, that fraction is vanishingly small. So the uncatalyzed reaction is too slow to notice, and it certainly can't sustain itself the way a flame does."},

{q:"So is a bowl of sugar truly stable, or just slow?",
 a:"Just slow. Chemists call it kinetically stable but not thermodynamically stable. Because the products are far lower in free energy, the sugar would eventually oxidize, but the barrier makes the wait enormously long. Students often say the sugar is stable because it's happy where it is. It isn't. It's stuck."},

{p:"So a big ΔG says the fall is there. The activation energy says whether anyone can get to the edge. Let's bring in the chemistry behind that hill."},

{h:"Connecting the courses"},
{q:"From General Chemistry kinetics, how does temperature change the rate of a reaction?",
 a:"Steeply. Raising the temperature shifts the energy spread so many more molecules clear the barrier. A common rule of thumb is that many reactions roughly double in rate for every 10 °C rise, though the real amount depends on the activation energy. That's the Arrhenius idea: rate depends on the fraction of molecules with energy at least equal to the activation energy."},
{q:"There's something odd about oxygen itself that makes it slow to react. What is it?",
 a:"The oxygen you breathe has two unpaired electrons, in a state chemists call a triplet. Sugar's electrons are all paired. A direct reaction between them runs into a quantum rule about electron spin that makes it unfavorable to happen in one step. That's part of why oxygen, which is so hungry for electrons, is kinetically sluggish. Your cells handle oxygen with metal centers, like the iron and copper in complex IV, which can pass electrons one at a time and get around that restriction."},
{q:"How do enzymes let your cells burn sugar at 37 °C?",
 a:"Each enzyme lowers the activation energy for one step by holding its substrate in a way that stabilizes the transition state. The cell doesn't lower one huge hill. It breaks the burn into dozens of small steps, and each one has an enzyme that gets it over its own small hill. That way, nothing has to be hot."},
{q:"Why does the enzyme approach give control that a flame doesn't?",
 a:"Because every step depends on an enzyme, and enzymes can be turned up or down. Key enzymes like phosphofructokinase in glycolysis respond to signals of how much energy the cell has. Plenty of ATP slows it, low energy speeds it. A flame can't ask whether you need more energy. Your cells ask at nearly every step."},
{q:"Do enzymes change how much energy burning sugar releases?",
 a:"No. Enzymes don't change ΔG. They only change how fast the reaction gets to the same end point. The total is still about 2,870 kJ per mole. What changes is that the energy comes out in small packets, so about a third can be captured as ATP and the rest leaves gently as heat, instead of all at once as fire."},

{h:"Predicting new cases"},
{q:"Sugar refineries and grain silos have had violent dust explosions. A sugar cube barely burns. Why the difference?",
 a:"Surface area. A cube exposes only its outside to oxygen, so heat builds slowly and escapes. Fine dust suspended in air puts every tiny particle in contact with oxygen. One spark heats a few particles over the hill, they ignite their neighbors almost instantly, and the reaction races through the cloud. Same ΔG, same activation energy per molecule. The difference is how fast heat can spread the reaction."},
{q:"Malignant hyperthermia is an inherited condition in which certain anesthetics trigger uncontrolled calcium release in muscle. Predict what happens to metabolism and body temperature.",
 a:"Calcium floods the muscle cells, so the muscles contract and the cells burn through ATP trying to pump the calcium back. Fuel burning races to keep up, oxygen use and carbon dioxide production shoot up, and the heat released drives body temperature dangerously high. It's a medical emergency. It shows what happens when the controls on burning fail. The drug dantrolene, which reduces calcium release, is the specific treatment."},
{q:"Someone with an overactive thyroid often feels hot all the time. Why?",
 a:"Thyroid hormone raises the overall metabolic rate, so cells burn more fuel and release more heat, even at rest. The burning is still controlled step by step by enzymes, just set higher. It's like turning up a thermostat, not lighting a fire."},
{q:"During hard exercise you might burn fuel many times faster than at rest. Why don't you overheat and ignite?",
 a:"Because the burn is still enzyme limited and stepwise, and your body gets rid of the extra heat by sending more blood to the skin and by sweating. Evaporating sweat carries heat away. Ignition needs a self sustaining chain of uncatalyzed reaction, and that never happens at body temperature. The real danger in extreme heat is heat stroke, when heat loss can't keep up, not flames."},

{h:"MCAT level"},
{mcat:{passage:"Hydrogen peroxide breaks down by the reaction 2 H<sub>2</sub>O<sub>2</sub> → 2 H<sub>2</sub>O + O<sub>2</sub>, which is strongly downhill. In this reaction, some oxygen atoms are oxidized to O<sub>2</sub> while others are reduced to water. Three tubes of dilute hydrogen peroxide are kept at 37 °C. Tube 1 has nothing added, and bubbles form very slowly. Tube 2 has a small amount of dissolved iron added, and bubbles form faster. Tube 3 has the enzyme catalase added, and bubbles form vigorously within seconds. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why is breakdown slow in Tube 1 even though the reaction is strongly downhill?",
  choices:["A. The reaction has a high activation energy","B. The reaction is at equilibrium","C. The reaction is endergonic","D. There is not enough hydrogen peroxide"],
  a:"A. A large negative ΔG doesn't make a reaction fast. The activation energy sets the speed. B is wrong because a reaction at equilibrium wouldn't make any net bubbles. C contradicts the passage."},
 {q:"How does catalase compare with the iron in Tube 2?",
  choices:["A. Catalase makes ΔG more negative","B. Catalase lowers the activation energy much more than iron does","C. Catalase shifts the equilibrium toward oxygen","D. Catalase is consumed in the reaction"],
  a:"B. Both are catalysts, but the enzyme holds the substrate in a way that lowers the barrier far more. In fact, catalase uses an iron atom in its active site, held in exactly the right protein surroundings. A and C are wrong because catalysts never change ΔG or equilibrium. D is wrong because catalysts come out unchanged."},
 {q:"Which statement best explains why Tube 3 bubbles so much faster than Tube 1?",
  choices:["A. The reaction is exergonic","B. Oxygen gas is produced","C. Catalase provides a lower energy path to the products","D. Hydrogen peroxide is a reactive form of oxygen"],
  a:"C. Only the catalyst differs between the tubes, and its job is a lower energy path. A is the trap: it's true that the reaction is exergonic, but that's true in all three tubes, so it can't explain the difference. B and D are true facts that don't answer the question either."},
 {q:"Discrete question. Suppose a reaction's rate doubles for every 10 °C rise. How much faster does it go at 57 °C than at 37 °C?",
  choices:[],
  a:"That's two 10 degree steps, so 2 times 2, or four times faster. Rates rise multiplicatively, not by adding the same amount each step. That's why even a modest temperature rise matters, and why the doubling rule is only a rough guide, since the real factor depends on each reaction's activation energy."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why you don't burst into flames even though burning sugar is downhill.",
 a:"Burning sugar releases a lot of energy, but first the molecules have to be pushed over an energy hill, and at body temperature almost none can get over it on their own. A match works by heating molecules over that hill, and then the heat they release lights the next ones. Your cells skip the fire by using enzymes, which lower the hill for one small step at a time. That lets them burn sugar slowly, catch part of the energy as ATP, and turn the burning up or down as needed. Downhill tells you something can happen, but the hill decides whether it does."},
{p:"<b>Notice what we did.</b> We separated two questions that sound like one: can it happen, and will it happen quickly? Thermodynamics answers the first and kinetics answers the second."}
]};
