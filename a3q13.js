window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q13 = {
title: "What is equilibrium, and why are you never at it?",
blocks: [
{p:"In General Chemistry you spent weeks on equilibrium: K, ICE tables, arrows pointing both ways. Then you get to biology and nobody seems to care. Here's why. Equilibrium is the state where nothing more can happen. A reaction at equilibrium can't do any work. So a living cell, which is doing work every second, can't be sitting at equilibrium. In fact, for a cell, reaching full equilibrium is one way to describe death. Let's see what that means."},

{h:"Fundamentals"},
{q:"What is equilibrium, in plain words?",
 a:"It's the point where the forward reaction and the reverse reaction happen at the same rate, so the amounts of reactants and products stop changing. The common wrong answer is \"reactants and products are equal.\" They almost never are. At equilibrium the rates are equal, not the concentrations. Molecules are still reacting both ways; it's just a tie."},
{q:"What does the equilibrium constant, K, tell you?",
 a:"Where the reaction ends up. K is the ratio of products to reactants once equilibrium is reached. A big K means the reaction ends with mostly product. A small K means it ends with mostly reactant. K doesn't tell you how fast you get there. That's kinetics, and that's where enzymes come in."},
{q:"How is K connected to ΔG°', the standard free energy change?",
 a:"By ΔG°' equals minus RT ln K, from General Chemistry II. If K is bigger than 1, ln K is positive, so ΔG°' is negative: the reaction favors products. If K is 1, ΔG°' is zero. At body temperature, every tenfold change in K corresponds to about 5.9 kJ/mol. The two numbers are really the same information, written two ways."},
{q:"At equilibrium, what is ΔG, the actual free energy change?",
 a:"Zero. Not ΔG°', which is a fixed number for the reaction, but ΔG, which depends on what concentrations you actually have right now. ΔG equals zero means there's no push left in either direction. The reaction can't do any work. A battery at equilibrium is a dead battery."},

{p:"So here's the question you should be asking. If equilibrium means no work, and your cells do work constantly, what state are they in instead?"},

{h:"Connecting the courses"},
{q:"Your blood glucose stays fairly constant all day. Is it at equilibrium?",
 a:"No, it's at a steady state. Glucose is constantly coming in from food or the liver and constantly being used by muscle and brain. The level stays steady because input matches output, not because reactions have stopped. Think of a sink with the tap running and the drain open. The water level holds steady, but water is flowing all the time. At equilibrium the tap and drain would both be shut, or their flows would exactly reverse each other with no net movement."},
{q:"In a living cell, ATP is kept at far more than ADP. What would the equilibrium ratio be?",
 a:"Overwhelmingly ADP and phosphate. ATP hydrolysis has a very large K, so at equilibrium there would be almost no ATP left. The cell holds the ATP to ADP ratio very far from equilibrium, and that distance is exactly what makes ATP useful. The further from equilibrium, the more negative ΔG is, and the more work splitting ATP can do."},
{q:"In glycolysis, most steps run close to equilibrium, but three steps run far from it. Which steps are those, and why does the cell regulate those ones?",
 a:"The hexokinase step, the phosphofructokinase 1 step and the pyruvate kinase step. They have large negative ΔG in the cell, so they essentially go one way only. Near equilibrium steps can run either direction just by changing concentrations, so they don't need much control. The far from equilibrium steps act like one way valves, so controlling them controls the flow through the whole pathway. That's also why making glucose in the liver needs separate enzymes to get around those three steps."},
{q:"Is it true everywhere? Take a neuron at rest. Are sodium ions at equilibrium across its membrane?",
 a:"No. Sodium is much higher outside than inside, and the inside is negative, so both the concentration and the charge push sodium in. That's very far from equilibrium, and it's held there by the sodium potassium pump spending ATP. When a sodium channel opens, sodium rushes in, and that rush is the action potential. A gradient held away from equilibrium is stored potential for work."},

{q:"Do enzymes change where equilibrium lies?",
 a:"No. An enzyme speeds up the forward and reverse reactions by the same factor, so the system reaches equilibrium faster but at the same place. The tempting wrong answer is that an enzyme pushes a reaction toward product. Only changing concentrations, or coupling to another reaction, can do that."},

{h:"Predicting new cases"},
{q:"During a stroke, part of the brain loses blood flow. Predict what happens to the ion gradients across the neurons' membranes.",
 a:"Without oxygen and glucose, ATP falls. Without ATP, the sodium potassium pump slows down. With nothing paying to keep them apart, sodium leaks in and potassium leaks out, and the gradients run down toward equilibrium. The neurons depolarize, calcium floods in, and cells swell as water follows the ions. A cell sliding to equilibrium is a cell that is dying."},
{q:"Carbonic anhydrase speeds the reaction of carbon dioxide with water to make carbonic acid. Does it change the equilibrium?",
 a:"No. It gets you to equilibrium faster, in both directions. This reaction runs near equilibrium, which is why it can go forward in your tissues, where carbon dioxide is high, and backward in your lungs, where carbon dioxide is low. The enzyme lets the reaction keep up with the direction the concentrations push it."},
{q:"A cell has a reaction with ΔG°' of plus 5 kJ/mol. Can that reaction run forward in the cell?",
 a:"Yes, if the cell keeps the product low enough or the reactant high enough. Remember ΔG equals ΔG°' plus RT ln Q. Keep Q small and ΔG becomes negative. The standard value describes one particular set of concentrations that cells almost never have. The tempting wrong answer is \"no, it's positive,\" which mixes up ΔG°' with ΔG."},
{q:"Why should I care? What happens to a cell's reactions after the organism dies?",
 a:"Nothing is paying anymore. ATP runs out, gradients collapse, and reactions drift toward their equilibrium positions. Rigor mortis is one visible example: muscle needs ATP to release myosin from actin, so without ATP the muscles lock. Life is a long, expensive refusal to reach equilibrium."},

{q:"Why does a resting muscle cell keep making ATP even when it isn't contracting?",
 a:"Because pumps and repair never stop. Ions leak across membranes, proteins wear out and need replacing, and every leak drifts toward equilibrium. The cell has to keep spending ATP just to stand still. A steady state is like treading water: it looks like nothing is happening, but stop paddling and you sink."},

{h:"MCAT level"},
{mcat:{passage:"A reaction X to Y is studied in a cell extract. Under standard conditions, ΔG°' is minus 3 kJ/mol. In resting cells, the ratio of Y to X is measured at about 0.1. When the enzyme that uses up Y is blocked with a drug, the ratio of Y to X rises and then stops changing at about 3.3. Adding more of the enzyme that converts X to Y does not change this final ratio. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"In resting cells, which statement best describes the reaction X to Y?",
  choices:["A. It is at equilibrium","B. It is held away from equilibrium, with product kept low","C. It is uphill and cannot run forward","D. It has a positive ΔG°'"],
  a:"B. The ratio in resting cells is far below the final ratio reached when Y stops being used. So the cell drains Y and keeps the reaction pushing forward. C and D are wrong because ΔG°' is negative and the low product makes ΔG even more negative."},
 {q:"Why does adding more enzyme fail to change the final ratio after Y removal is blocked?",
  choices:["A. Enzymes change the rate, not the equilibrium position","B. The enzyme was already saturated","C. Enzymes are proteins made of amino acids","D. The drug inhibited the added enzyme"],
  a:"A. The final ratio is the equilibrium ratio, which is set by ΔG°', not by how much catalyst is present. C is the trap: true, but it doesn't explain anything about the ratio. B and D are not supported by the passage."},
 {q:"In resting cells, what is the sign of the actual ΔG of the reaction X to Y?",
  choices:["A. Positive","B. Zero","C. Negative","D. It cannot be known"],
  a:"C. Q is about 0.1, smaller than K, so RT ln Q is negative, and it's added to an already negative ΔG°'. The reaction has net forward push. B describes equilibrium, which only happens once Y removal is blocked."},
 {q:"Discrete question. A reaction has K equal to 1000 at body temperature. Estimate ΔG°', using about 5.9 kJ/mol per tenfold change in K.",
  choices:[],
  a:"About minus 17.7 kJ/mol. K of 1000 is three tenfold steps above 1, so 3 times 5.9 gives about 17.7, and since K is greater than 1 the sign is negative."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what equilibrium is and why living cells aren't at it.",
 a:"Equilibrium is when a reaction runs forward and backward at the same rate, so nothing changes anymore and no more work can be done. Living cells need to do work all the time, like pumping ions and building proteins. So cells keep their chemistry away from equilibrium, mostly by spending ATP and by removing products as fast as they form. What looks steady in your body, like blood sugar, is a steady state with constant flow in and out, not a true equilibrium. When a cell can't pay to stay away from equilibrium anymore, it dies."},
{p:"<b>Notice what we did.</b> We asked what equilibrium would cost a cell instead of what it is on paper. Separating ΔG°', a fixed number, from ΔG, which depends on concentrations, unlocked the whole topic."}
]};
