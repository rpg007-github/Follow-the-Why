window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q10 = {
title: "What does Gibbs free energy tell you?",
blocks: [
{p:"Gibbs free energy, ΔG, shows up in General Chemistry, then again in biochemistry, attached to nearly every reaction. Most students learn one rule: negative is good. That's a start, but it leaves you stuck the first time you see a reaction with a positive value that runs anyway, or a very negative one that doesn't seem to happen. So what does this one number really tell you, and just as important, what doesn't it tell you?"},

{h:"Fundamentals"},
{q:"What question does ΔG answer?",
 a:"Two things. First, which direction a reaction tends to go on its own under the conditions it's in. Negative ΔG means downhill, so the forward direction is favored. Positive means uphill, so the reverse is favored. Second, how much useful work could be gotten out of it at most. Downhill reactions are called exergonic and uphill ones endergonic."},
{q:"What does ΔG not tell you?",
 a:"How fast. A very negative ΔG can sit there for years if the activation energy is high, like sugar in a bowl. Speed is about the hill you have to climb first, which is kinetics. ΔG only compares where you start with where you end. That's the most common misreading of ΔG, so keep the two ideas separate."},
{q:"ΔG is built from two parts. What are they?",
 a:"ΔG = ΔH minus TΔS. ΔH is the change in enthalpy, roughly the heat released or absorbed as bonds and interactions change. ΔS is the change in entropy, how spread out the energy and matter become. T is the temperature in kelvins. A reaction can be downhill because it releases heat, because it increases disorder, or both."},
{q:"What does ΔG equal zero mean?",
 a:"Equilibrium. The forward and reverse reactions run at the same rate, so there's no net change and no work left to get out. Here's the big idea: a living cell keeps its key reactions far from equilibrium. A cell at equilibrium is a dead cell."},

{q:"If a reaction has a ΔG of minus 20 kJ per mole, what is ΔG for the reverse reaction under the same conditions?",
 a:"Plus 20 kJ per mole. Same size, opposite sign. Going back up the hill costs exactly what coming down released. That's why a cell can't simply run a downhill pathway backward to build things. It needs a different route with its own energy input."},

{p:"So ΔG tells you direction and how much push there is, and nothing about speed. Now let's connect it to the chemistry you already know."},

{h:"Connecting the courses"},
{q:"What's the difference between ΔG°' and ΔG?",
 a:"ΔG°' is the value under standard conditions: every reactant and product at 1 molar, pH 7, a fixed temperature. ΔG is the value under the actual conditions in the cell. They're linked by ΔG = ΔG°' + RT ln Q, where Q is the ratio of products to reactants right now. So the same reaction can be uphill in a test tube and downhill in a cell, depending on concentrations."},
{q:"In glycolysis, the aldolase step has a ΔG°' of about plus 24 kJ per mole. Yet it runs forward in your cells. How?",
 a:"The products are kept at very low concentration, because the next enzymes pull them away quickly. That makes Q tiny, so RT ln Q is a large negative number that cancels the positive ΔG°'. In cells, the actual ΔG for this step is close to zero, so it can run forward. Think of a bucket brigade: if the next person keeps grabbing buckets, you keep handing them off."},
{q:"How does ΔG°' relate to the equilibrium constant?",
 a:"ΔG°' = minus RT ln K. A large K, meaning lots of product at equilibrium, gives a negative ΔG°'. A small K gives a positive ΔG°'. At 25 °C, each tenfold change in K shifts ΔG°' by about 5.7 kJ per mole. So ΔG°' is just another way of saying where equilibrium sits."},
{q:"Proteins fold so their nonpolar side chains end up inside, and membranes form on their own. What makes those processes downhill?",
 a:"Mostly entropy, but not the protein's. Water molecules arrange themselves in an orderly way around nonpolar surfaces. When those surfaces get tucked away, that water is released and becomes more disordered, so the entropy of the water rises. That makes TΔS large and ΔG negative. Water always wins. It's called the hydrophobic effect."},
{q:"How does a cell run an uphill reaction?",
 a:"By coupling it to a downhill one so the ΔG values add. Glutamine synthetase joins glutamate and ammonia to make glutamine, which is uphill by about 14 kJ per mole. The enzyme first uses ATP to put a phosphate on glutamate, then ammonia displaces it. ATP hydrolysis is downhill by about 30.5 kJ per mole, so the overall reaction is downhill by about 16 kJ per mole. The coupling only works because one enzyme physically links the two."},

{h:"Predicting new cases"},
{q:"Ice melting has a positive ΔH and a positive ΔS. Predict when it's downhill.",
 a:"Only when T is high enough that TΔS beats ΔH. Melting absorbs heat, which makes ΔH positive and works against it, but it increases disorder, which helps it. Below 0 °C, ΔH wins and ice stays frozen. Above 0 °C, TΔS wins and ice melts. At exactly 0 °C, ΔG is zero and ice and water are at equilibrium."},
{q:"Why does a very high fever begin to unfold proteins?",
 a:"Unfolding has a positive ΔH, since you break many weak interactions, and a positive ΔS, since the chain becomes floppy. At normal temperature the folded state wins. Raise T and the TΔS term grows, so unfolding becomes more favorable. Structure begets function, so unfolded enzymes stop working. That's part of why very high body temperatures are dangerous."},
{q:"During a heart attack, heart muscle cells lose blood flow and their ATP falls while ADP and phosphate rise. What happens to the ΔG of ATP hydrolysis, and why does that matter?",
 a:"It becomes less negative. The cell normally keeps ATP high and ADP and phosphate low, so Q is small and hydrolysis releases a lot of energy, often close to 50 kJ per mole. When that ratio collapses, Q rises and each ATP delivers less push. Ion pumps that need a strong push start to fail, calcium and sodium build up, and cells are damaged. The problem isn't only less ATP. It's less energy per ATP."},
{q:"A reaction has a ΔG of minus 40 kJ per mole, but in a test tube nothing seems to happen. Is the ΔG wrong?",
 a:"Probably not. Remember what ΔG doesn't tell you. The reaction may have a high activation energy and be very slow without a catalyst. Add the right enzyme and it may go quickly, without the ΔG changing at all. Students often think a negative ΔG means instant reaction. It means downhill, not fast."},

{h:"MCAT level"},
{mcat:{passage:"A reaction A ⇌ B has a ΔG°' of plus 5.7 kJ per mole. In a cell, the concentration of B is held at one hundredth of the concentration of A, because B is used by the next enzyme as fast as it forms. Use 5.7 kJ per mole as the value of 2.303RT, so that ΔG = ΔG°' + 5.7 log Q.",
 qs:[
 {q:"What is the actual ΔG for A → B in the cell?",
  choices:["A. Plus 5.7 kJ per mole","B. Minus 5.7 kJ per mole","C. Plus 17.1 kJ per mole","D. Zero"],
  a:"B. Q is 0.01, and log of 0.01 is minus 2. So ΔG = 5.7 plus 5.7 times minus 2, which is 5.7 minus 11.4, or minus 5.7 kJ per mole. C comes from forgetting the minus sign on the log. A is just ΔG°', ignoring the cell's concentrations."},
 {q:"What is the equilibrium constant for this reaction?",
  choices:["A. 10","B. 1","C. 0.1","D. 0.01"],
  a:"C. ΔG°' = minus 5.7 log K, so log K = minus 1 and K is 0.1. At equilibrium, B would be one tenth of A. D is the cell's actual ratio, which is below K, and that's exactly why the reaction runs forward."},
 {q:"Which statement best explains why the reaction runs forward in the cell?",
  choices:["A. ΔG°' is positive","B. The enzyme lowers the activation energy","C. B is kept below its equilibrium concentration, making ΔG negative","D. The reaction is endergonic under standard conditions"],
  a:"C. Keeping product low makes Q smaller than K, which makes ΔG negative. A and D are the traps: they're true statements, but they describe standard conditions and argue against the forward direction, so they don't answer why it runs. B is also true of enzymes in general, but enzymes change speed, not direction."},
 {q:"Discrete question. A process has ΔH of minus 10 kJ per mole and ΔS of minus 0.05 kJ per mole per kelvin. Is it downhill at 310 K, body temperature?",
  choices:[],
  a:"ΔG = ΔH minus TΔS = minus 10 minus (310 times minus 0.05) = minus 10 plus 15.5 = plus 5.5 kJ per mole. Positive, so it's uphill at body temperature. It releases heat, but it loses enough disorder that the entropy term wins. At a low enough temperature it would turn downhill."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what Gibbs free energy tells you.",
 a:"ΔG tells you which way a reaction tends to go and how much useful energy it can release. Negative means downhill, positive means uphill, and zero means it's at equilibrium. It depends on both heat and disorder, and on the actual concentrations, so cells can push reactions forward by keeping products low or by coupling them to ATP. What ΔG never tells you is speed, since a downhill reaction can still be very slow. Living cells stay alive by keeping their reactions far from equilibrium."},
{p:"<b>Notice what we did.</b> We asked what the number does not tell you as carefully as what it does. Knowing the limits of a tool is what keeps you from misusing it."}
]};
