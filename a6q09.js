window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q09 = {
title: "What is secondary active transport?",
blocks: [
{p:"Cholera can kill a person through diarrhea in a matter of hours by draining water and salt from the body. One of the most important treatments ever developed for it is astonishingly simple: water with the right amounts of salt and sugar. Plain salt water doesn't work nearly as well. Why would adding sugar help the gut absorb salt and water? The answer is a transporter that uses one molecule's downhill run to drag another one uphill. Let's figure out how."},

{h:"Fundamentals"},
{q:"Remind yourself: what does primary active transport mean?",
 a:"A protein uses ATP directly to move something uphill, against its gradient. The sodium potassium pump is the classic example. It splits ATP to push sodium out and pull potassium in, so sodium ends up low inside the cell and high outside."},
{q:"Once sodium is high outside, which way does it want to go?",
 a:"In. Both forces agree: sodium is more concentrated outside, and the inside of the cell is negative, which attracts a positive ion. So sodium flowing back in is strongly downhill. That downhill flow is stored energy waiting to be spent."},
{q:"So what is secondary active transport?",
 a:"It's a transporter that lets sodium flow in downhill and, in the same step, carries a second molecule uphill. The downhill run of sodium pays for the uphill run of the other molecule. No ATP is split by this transporter. It's secondary because the energy came from ATP earlier, when the pump built the sodium gradient."},
{q:"Here's the question you should be asking. How can a downhill move pay for an uphill one?",
 a:"Because the transporter won't move one without the other. Both have to bind before it changes shape. So the two moves become one event, and what matters is the total ΔG. If sodium's downhill drop is bigger than glucose's uphill climb, the total is downhill and it goes. It's the same idea as coupling an uphill reaction to ATP in metabolism: add the ΔG values, and if the sum is negative, it runs."},
{q:"What's the difference between a symporter and an antiporter?",
 a:"A symporter moves both molecules in the same direction, like sodium and glucose both entering the cell. An antiporter moves them in opposite directions, like sodium coming in while calcium goes out. Either way, one runs downhill and pays for the other."},

{p:"Okay. One gradient pays for another. Now let's watch it work in the gut, the kidney and the heart."},

{h:"Connecting the courses"},
{q:"In the small intestine, a transporter called SGLT1 brings two sodium ions in with each glucose. Why is that useful?",
 a:"It lets intestinal cells pull in glucose even when there's more glucose inside the cell than in the gut. Two sodium ions running downhill supply more energy than one would, so the transporter can push glucose up a steeper gradient. Then glucose leaves the other side of the cell into the blood through a facilitated diffusion transporter, downhill."},
{q:"Now explain the cholera treatment. Why does adding glucose help absorb salt and water?",
 a:"SGLT1 moves sodium and glucose in together, and cholera toxin doesn't stop it. So adding glucose brings sodium into gut cells along with it. Water always wins: water follows the absorbed salt and sugar by osmosis, back into the body. That's why oral rehydration solution contains both. Without glucose, that sodium pathway stays mostly idle."},
{q:"Heart cells push calcium out with an antiporter that lets three sodium in for each calcium out. What powers that?",
 a:"The sodium gradient, built by the sodium potassium pump. Calcium is far higher outside than inside, so pushing it out is uphill. Three sodium flowing downhill pay for it. So the ATP spent on the sodium potassium pump ends up paying for calcium removal too, one step removed."},
{q:"Is it true everywhere? Plants and bacteria don't rely on a sodium potassium pump. How do they drive secondary active transport?",
 a:"With protons. They pump H<sup>+</sup> out of the cell, and then let protons flow back in through symporters that carry sugars, amino acids or other nutrients in with them. E. coli brings lactose in with a proton through a transporter called lactose permease. The ion changes, but the logic is the same."},
{q:"In neurons, the transporters that clear glutamate from synapses bring sodium in with each glutamate. Why does that make the brain's energy bill higher?",
 a:"Every sodium ion brought in has to be pumped back out by the sodium potassium pump, which costs ATP. So even though the glutamate transporter never touches ATP, its work shows up on the pump's bill. Secondary transport is never free. It's paid for in advance."},

{h:"Predicting new cases"},
{q:"SGLT2 inhibitors are diabetes drugs that block a sodium glucose transporter in the kidney. Predict what happens to glucose in the urine and in the blood.",
 a:"Glucose in the urine goes up, and blood glucose goes down. The kidney filters glucose out of the blood and normally reclaims almost all of it through SGLT2 and SGLT1. Block SGLT2 and much of that glucose stays in the urine. Water tends to follow it out, so these drugs also increase urination."},
{q:"Ouabain blocks the sodium potassium pump. Predict what happens to glucose uptake by SGLT1 over time, and why it doesn't stop instantly.",
 a:"It slows and eventually stops. At first, the existing sodium gradient still drives glucose in. But each glucose brings sodium in with it, and without the pump, sodium builds up inside and the gradient runs down. When the gradient is gone, so is the power source. That delay is a good way to tell a secondary transporter from a primary one in an experiment."},
{q:"A cell's inside becomes less negative while the sodium concentration stays the same. Predict what happens to the power available for sodium coupled transport.",
 a:"It drops. The sodium gradient's energy comes from two parts: the concentration difference and the voltage pulling the positive ion inward. Make the inside less negative and you weaken one of the two pushes. So the transporter can drive glucose up a less steep gradient."},
{q:"Digoxin partly blocks the sodium potassium pump in heart cells. Predict what happens to calcium removal through the sodium calcium exchanger.",
 a:"It slows. Sodium builds up inside, so the sodium gradient is smaller and pays less. Less calcium is pushed out, so calcium inside rises and the heart contracts more strongly. A drug aimed at a primary pump changes a secondary transporter, because one runs on the other's battery."},

{h:"MCAT level"},
{mcat:{passage:"Membrane vesicles from intestinal cells are placed in a solution with radioactive glucose. When sodium is present outside the vesicles but not inside, glucose uptake is rapid, and glucose inside the vesicles briefly rises above the outside concentration before falling back. When sodium is replaced by potassium, glucose uptake is slow and never rises above the outside concentration. No ATP is present in any condition. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does glucose briefly rise above the outside concentration when sodium is present?",
  choices:["A. The sodium gradient drives glucose in against its own gradient","B. ATP is hydrolyzed by the transporter","C. Glucose binds to proteins inside the vesicle","D. Glucose diffuses faster than sodium"],
  a:"A. Uphill movement of glucose requires an energy source, and the only one here is the sodium gradient. B is ruled out because no ATP is present. C is possible in principle but nothing in the passage supports it, and it wouldn't explain the dependence on sodium."},
 {q:"Why does glucose eventually fall back?",
  choices:["A. Sodium entering the vesicles runs down the sodium gradient","B. The transporter is destroyed","C. Glucose is broken down inside the vesicles","D. Potassium enters the vesicles"],
  a:"A. Without a pump to remove sodium, the gradient that paid for uphill glucose movement is used up. Then glucose leaks back toward equilibrium. D is not part of this condition."},
 {q:"A student says, \"The sodium potassium pump uses ATP to build sodium gradients in intestinal cells.\" How does this relate to the vesicle results?",
  choices:["A. True, but it can't explain these results, since no ATP or working pump was present","B. False, because the pump moves sodium into cells","C. It fully explains the overshoot","D. False, because intestinal cells have no sodium potassium pump"],
  a:"A. In real cells the pump does build the gradient, so the statement is true. But in this experiment the researchers set up the sodium gradient themselves and gave no ATP, so the pump played no role. True, but doesn't answer the question. B and D are false."},
 {q:"Discrete question. Moving glucose uphill by a factor of 10 costs about plus 5.9 kilojoules per mole at body temperature. If one sodium flowing in releases about minus 12 kilojoules per mole, is the coupled step downhill, and by how much?",
  choices:[],
  a:"Yes. Add the two: plus 5.9 and minus 12 gives about minus 6.1 kilojoules per mole. The total is negative, so the coupled transport runs. With two sodium per glucose, as in SGLT1, there's even more energy available, so glucose can be pushed up a much steeper gradient. The sodium value here is a round number chosen for the calculation."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what secondary active transport is.",
 a:"Cells spend ATP on a pump that pushes sodium out, so sodium is always eager to flow back in. Some transporters let sodium back in only if it brings another molecule along, like glucose, or sends one out, like calcium. Sodium's downhill rush pays for the other molecule's uphill trip, so the transporter itself never uses ATP. It's secondary because the ATP was spent earlier, building the sodium gradient. That's why sugar plus salt in oral rehydration solution helps the gut absorb water in cholera."},
{p:"<b>Notice what we did.</b> We added up the ΔG of two moves and asked whether the total was downhill. Coupling is the same trick everywhere in biology, in metabolism and in membranes: one downhill process pays for an uphill one."}
]};
