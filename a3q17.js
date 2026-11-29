window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q17 = {
title: "Why does a gradient store energy?",
blocks: [
{p:"Water behind a dam can turn a turbine. Air in a balloon can push a toy car. Neither one is a fuel in the usual sense. They store energy because something is concentrated in one place and wants to spread out. Your cells use this trick constantly. A neuron fires, your kidney reclaims glucose and a mitochondrion makes ATP, all by letting a gradient run down. So what exactly is stored in a gradient, and why does it count as energy?"},

{h:"Fundamentals"},
{q:"What is a gradient, in plain words?",
 a:"A difference in amount between two places. A concentration gradient means more of a substance on one side of a membrane than the other. If the substance has a charge, there's also an electrical side to it. Together, for an ion, the two are called an electrochemical gradient."},
{q:"If nothing is pushing, which way do molecules move across a gradient?",
 a:"From high concentration to low, which you learned as diffusion in Biology I. No molecule knows where it's going. Each one moves randomly. But with more molecules on one side, more of them happen to cross from that side, so the net flow goes from high to low until the two sides are equal."},
{q:"So where does the energy come from?",
 a:"From entropy. Molecules spread evenly across both sides have many more possible arrangements than molecules crammed on one side. Moving down a gradient increases entropy, which makes ΔG negative. A gradient is a low entropy, unlikely arrangement, and letting it run down releases free energy that can be captured to do work, if the cell has a machine in the path."},
{q:"How much free energy is in a concentration gradient?",
 a:"For an uncharged molecule, ΔG equals RT ln of the concentration ratio. At body temperature, each tenfold difference is worth about 5.9 kJ/mol. That's smaller than ATP hydrolysis, so it can take more than one tenfold step, or a charge, to match ATP."},

{p:"Okay, but ions have charge, and charge changes the story. That's the question you should be asking next: what does voltage add?"},

{h:"Connecting the courses"},
{q:"From Physics, what does voltage across a membrane do to an ion?",
 a:"It pushes or pulls on it, depending on the charge. Most cells are negative inside, often around minus 70 millivolts in a resting neuron. A positive ion like sodium is pulled inward by that negative interior. A negative ion like chloride is pushed out. The free energy from charge is zFΔψ, where z is the charge, F is Faraday's constant and Δψ is the voltage. The total for an ion adds the concentration part and the electrical part."},
{q:"For sodium in a typical cell, do the concentration and charge pushes work together or against each other?",
 a:"Together. Sodium is much higher outside than inside, and the inside is negative, so both forces push sodium in. That makes sodium flowing in very downhill. This is why so many transporters use sodium entry to pay for something else, like glucose or amino acid uptake."},
{q:"In mitochondria, the electron transport chain pumps protons out of the matrix. What does that gradient have in it?",
 a:"Both parts. There's a pH difference, with fewer protons in the matrix, and there's a voltage, with the matrix negative. Together they're called the proton motive force. In mitochondria, the voltage provides most of it. Remember who does what: electrons falling down the chain toward oxygen pay for the pumping, and the protons store the energy. Then protons flowing back through ATP synthase turn it and make ATP."},
{q:"Is it true everywhere? What do plants and bacteria use?",
 a:"Bacteria have no mitochondria, so they pump protons across their own plasma membrane and use that gradient to make ATP and even to spin their flagella. Plants pump protons into the thylakoid space of chloroplasts using light energy, and across their plasma membrane with proton pumps to drive nutrient uptake. Animal cells lean heavily on sodium gradients at their plasma membrane. Different ions, same idea: concentrate something, then let it flow through a machine."},

{q:"Why does the sodium potassium pump need ATP, while sodium flowing into the cell doesn't?",
 a:"Direction. The pump moves three sodium ions out and two potassium ions in, each against its gradient. That's uphill, so ATP has to pay. Sodium flowing back in through a channel is downhill, so it happens by itself the moment a door opens. Building a gradient costs energy; spending one releases it."},

{h:"Predicting new cases"},
{q:"SGLT2 inhibitors are diabetes drugs that block a sodium glucose transporter in the kidney. Predict what they do to glucose in the urine.",
 a:"Normally the kidney reclaims nearly all filtered glucose, partly by SGLT2, which uses sodium flowing into kidney cells to pull glucose in with it. Block that transporter and less glucose is reclaimed, so more glucose leaves in the urine. Blood glucose falls. It's a drug that works by disconnecting a gradient from the work it normally pays for."},
{q:"A neuron's sodium potassium pump stops for a while because ATP runs out. Can it still fire one action potential right away?",
 a:"Yes, at first. The gradients are already there, like water still behind the dam. Each action potential lets only a small amount of sodium in. But without the pump, gradients slowly run down, and eventually the neuron can't fire. The pump builds the gradient; the gradient powers the signal. That's why brain cells are so sensitive to losing oxygen."},
{q:"An uncoupler is a molecule that carries protons across the inner mitochondrial membrane, bypassing ATP synthase. Predict what happens to ATP and to heat.",
 a:"The proton gradient leaks away without turning ATP synthase, so ATP production falls. But the electron transport chain keeps running, even faster, trying to rebuild the gradient. Electrons still fall to oxygen and the energy comes off as heat instead of ATP. Brown fat does this on purpose with a protein called UCP1, to keep newborns warm."},
{q:"Why can't a cell store energy by making a gradient of a molecule that crosses the membrane freely, like oxygen?",
 a:"Because it would leak straight back. A gradient only stores energy if the membrane holds it, meaning the molecule can't cross except through a controlled door. That's why ion gradients work: the lipid bilayer is very poor at letting charged ions through. Structure begets function. The membrane's oily core is what makes ion gradients possible."},

{q:"A red blood cell has no mitochondria. Does it still have gradients?",
 a:"Yes. It runs a sodium potassium pump powered by ATP from glycolysis, keeping sodium low and potassium high inside. If the pump fails, sodium and water leak in and the cell swells. Gradients aren't only for making ATP; they also control a cell's volume. Water always wins, and gradients decide where water goes."},

{h:"MCAT level"},
{mcat:{passage:"Isolated mitochondria are given a fuel and oxygen. In condition 1, ATP is made normally. In condition 2, a drug blocks ATP synthase. Oxygen use falls and the proton gradient rises. In condition 3, an uncoupler that carries protons across the inner membrane is added along with the ATP synthase blocker. Oxygen use rises above condition 1, the proton gradient falls and no ATP is made. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does oxygen use fall in condition 2?",
  choices:["A. The proton gradient builds up until pumping protons becomes too hard, so electron flow slows","B. The drug directly blocks complex IV","C. Mitochondria run out of oxygen","D. ATP synthase is an enzyme"],
  a:"A. With no way for protons to flow back, the gradient grows until the chain can't pump against it. Electron flow to oxygen slows. B isn't supported; the drug acts on ATP synthase. D is the trap: true, but it doesn't explain why oxygen use falls."},
 {q:"Why does oxygen use rise in condition 3?",
  choices:["A. The uncoupler gives oxygen to the mitochondria","B. The uncoupler lets protons leak back, collapsing the gradient so electrons flow freely to oxygen","C. ATP synthase is no longer blocked","D. The uncoupler makes extra NADH"],
  a:"B. Once the gradient is drained, the chain faces no back pressure and runs fast. C is wrong because the blocker is still present, which is why no ATP is made."},
 {q:"In condition 3, where does the energy from electrons falling to oxygen end up?",
  choices:["A. In ATP","B. As heat","C. Stored in the proton gradient","D. In NADH"],
  a:"B. The gradient is constantly collapsing, so it can't store energy, and ATP synthase is blocked. The energy is released as heat. C is tempting, but the data show the gradient falls."},
 {q:"Discrete question. An uncharged molecule is 100 times more concentrated outside a cell than inside. Roughly how much free energy is released per mole when it moves in, at body temperature?",
  choices:[],
  a:"About 11.8 kJ/mol. A hundredfold ratio is two tenfold steps. Each step is worth about 5.9 kJ/mol, so 2 times 5.9 gives about 11.8. Since it's moving from high to low, ΔG is negative: about minus 11.8 kJ/mol."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why a gradient stores energy.",
 a:"A gradient means something is piled up on one side of a membrane, and molecules naturally spread out from crowded to less crowded. That tendency to spread is a real source of energy, like water behind a dam. If the molecule has a charge, the voltage across the membrane can add to the push. Cells build these gradients by spending ATP or by using energy from electrons, then let the molecules flow back through machines that do work. That's how your neurons fire, your kidneys reclaim sugar and your mitochondria make ATP."},
{p:"<b>Notice what we did.</b> We asked what a gradient is made of and found two parts that can vary: concentration and charge. Once you split it that way, every transporter becomes a question of which way each part pushes."}
]};
