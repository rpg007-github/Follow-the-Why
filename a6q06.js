window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q06 = {
title: "What is a membrane potential?",
blocks: [
{p:"Every one of your cells is a tiny battery. Put one electrode inside a neuron and one outside, and you'll read about minus 70 millivolts. The inside is negative. But here's a puzzle: if you measured the total charge of all the ions inside the cell, you'd find it almost perfectly balanced, positives and negatives nearly equal. So where does the voltage come from? Let's reason it out, because this one idea underlies nerves, muscles, the heartbeat and mitochondria."},

{h:"Fundamentals"},
{q:"In plain words, what is a membrane potential?",
 a:"It's a voltage, a difference in electrical charge, between the inside and the outside of a cell. Voltage is like height for a charged particle: a positive ion will tend to move toward the more negative side, the way a ball rolls downhill. The membrane potential tells you which way and how hard charged particles are pushed."},
{q:"Which ion is high inside a cell, and which is high outside?",
 a:"Potassium is high inside, and sodium is high outside. The sodium potassium pump built that arrangement by spending ATP. Chloride is also higher outside in most cells. Keep these in mind, because the voltage depends on them."},
{q:"Here's the question you should be asking. If the pump moves positive charges, why isn't the pump the main source of the voltage?",
 a:"Because the pump only adds a few millivolts directly. The bigger source is leaks. Resting cells have potassium channels that stay open. Potassium flows out of the cell, down its gradient, through those channels. Each potassium that leaves carries a positive charge out and leaves behind a negative charge on a protein or other molecule that can't follow. That's how the inside becomes negative."},
{q:"If potassium keeps leaking out, why doesn't it all leave?",
 a:"Because the negative charge left behind pulls potassium back. Two forces act on potassium: the concentration gradient pushes it out, and the negative voltage inside pulls it in. At some voltage, the two forces balance and net flow stops. That voltage is potassium's equilibrium potential, roughly minus 90 millivolts for a typical neuron. It's a balance of two pushes, not the absence of movement."},
{q:"So back to the puzzle: how can there be a voltage if the charges inside are almost balanced?",
 a:"Because the number of ions that has to move to make the voltage is tiny compared with how many ions are in the cell. The extra charges sit in a very thin layer right along each side of the membrane, like charges on the two plates of a capacitor in Physics. The bulk of the cytosol stays almost exactly balanced. Students often think the cell must be full of extra negative charge. It isn't. The imbalance lives at the surface."},

{p:"Okay. A membrane potential is a balance between a concentration push and an electrical pull. Let's put numbers on it."},

{h:"Connecting the courses"},
{q:"The Nernst equation, which you may have seen in General Chemistry for electrochemical cells, gives an ion's equilibrium potential. What does it say in plain words?",
 a:"It says the voltage needed to balance an ion depends on how big its concentration ratio is across the membrane and on the ion's charge. At body temperature, for an ion with a single positive charge, every tenfold difference in concentration is balanced by about 61 millivolts. A bigger gradient needs a bigger voltage to hold it. The equation is a log, so a hundredfold difference needs about twice as much as a tenfold one, not ten times as much."},
{q:"Potassium is about 140 millimolar inside and 5 outside. Sodium is about 15 inside and 145 outside. Estimate each one's equilibrium potential.",
 a:"Potassium: the ratio is 5 over 140, about one twenty eighth. The log of that is about minus 1.45, and times 61 gives roughly minus 89 millivolts. Sodium: the ratio is 145 over 15, about ten. The log is about 1, so roughly plus 60 millivolts. Potassium wants the inside negative, and sodium wants it positive."},
{q:"So why does a resting neuron sit near minus 70, not minus 89?",
 a:"Because at rest, the membrane is much more permeable to potassium than to sodium, but not completely closed to sodium. A small sodium leak pulls the voltage up toward sodium's plus 60. The resting potential is a weighted average, with each ion's vote weighted by how easily it crosses. Potassium has the biggest vote at rest, so the cell sits close to, but above, potassium's value. The Goldman equation does this weighting formally."},
{q:"Is it true everywhere? A red blood cell has a resting potential of only about minus 10 millivolts. What could explain that?",
 a:"Red cells are much more permeable to chloride than to potassium at rest. Chloride's equilibrium potential in red cells is close to that small negative number, so chloride gets the biggest vote. Same rule, different weighting. The voltage of any cell is set by whichever ions cross most easily."},
{q:"Mitochondria have a membrane potential too, across their inner membrane. Which ion builds it?",
 a:"Protons. The electron transport chain pumps H<sup>+</sup> out of the matrix, leaving the matrix negative, by well over 100 millivolts. Plants and bacteria also build membrane potentials mainly with proton pumps. So the idea is universal: pump an ion one way, and you get both a concentration gradient and a voltage. Together that's called an electrochemical gradient."},

{h:"Predicting new cases"},
{q:"Blood potassium rises too high, a condition called hyperkalemia. Predict what happens to the resting membrane potential of heart cells.",
 a:"It becomes less negative. With more potassium outside, the gradient pushing potassium out is smaller, so potassium's equilibrium potential moves closer to zero, and the resting potential follows it. That changes how heart cells fire and can cause dangerous rhythms. That's why doctors treat very high potassium urgently."},
{q:"A drug opens extra potassium channels in a neuron. Predict the effect on its voltage and on how easily it fires.",
 a:"The voltage moves closer to potassium's minus 89, so the cell becomes more negative. A more negative cell is farther from the threshold for firing, so it fires less easily. Opening potassium channels calms a cell down."},
{q:"A drug opens extra sodium channels at rest. Predict the effect.",
 a:"Sodium's vote grows, so the voltage moves toward plus 60 and the cell becomes less negative. If it gets close enough to threshold, the neuron fires. Over a longer time, the cell may get stuck partly depolarized and stop firing normally. The sodium flooding in also makes the pump work harder."},
{q:"The pump is suddenly blocked. Does the resting potential collapse immediately?",
 a:"No. The gradients are a big store, and the leaks are slow, so the voltage drifts toward zero over minutes to hours, depending on the cell. The immediate change is only the few millivolts the pump contributes directly. That timing tells you the pump is the battery charger, while the potassium leak sets the voltage moment to moment."},

{h:"MCAT level"},
{mcat:{passage:"A researcher records the resting potential of a neuron bathed in normal fluid and then in fluids with different potassium concentrations. Raising outside potassium makes the resting potential less negative. Changing outside sodium has only a small effect on the resting potential. Adding a drug that blocks the resting potassium leak channels makes the resting potential less negative. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does changing outside sodium have only a small effect on the resting potential?",
  choices:["A. The resting membrane is much less permeable to sodium than to potassium","B. Sodium has no charge","C. Sodium is not present inside cells","D. Sodium's equilibrium potential is negative"],
  a:"A. Each ion's influence is weighted by how easily it crosses. At rest, sodium crosses poorly, so its gradient barely moves the voltage. B and C are false. D is false, since sodium's equilibrium potential is positive."},
 {q:"Why does blocking the potassium leak channels make the resting potential less negative?",
  choices:["A. Potassium's vote shrinks, so sodium's small leak pulls the voltage up","B. Potassium builds up outside the cell","C. The pump stops working","D. Chloride enters the cell"],
  a:"A. Removing the main open pathway lowers potassium's weight, so the other ions, especially sodium, pull the voltage toward their own values. C is not supported: the drug blocks channels, not the pump."},
 {q:"A student says, \"The sodium potassium pump moves three sodium out for every two potassium in.\" How does this relate to the results?",
  choices:["A. True, but it doesn't explain why raising outside potassium depolarizes the cell","B. False, because the pump moves two sodium out","C. It is the main explanation for all three results","D. False, because the pump moves potassium out"],
  a:"A. The ratio is correct, but the results depend on potassium's gradient and how permeable the membrane is to potassium, which comes from leak channels. That's the true but doesn't answer the question trap. B and D get the pump wrong."},
 {q:"Discrete question. An ion with a single positive charge is 10 times more concentrated outside a cell than inside. At body temperature, what is its equilibrium potential, inside relative to outside?",
  choices:[],
  a:"About plus 61 millivolts. Using the Nernst equation, the potential equals 61 times the log of outside over inside, divided by the charge. The log of 10 is 1, and the charge is plus 1, so the answer is plus 61. It's positive because the inside has to be positive to push back against the ion flowing in."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a membrane potential is.",
 a:"It's a small voltage across a cell's membrane, with the inside usually negative. The cell keeps potassium high inside, and potassium leaks out through open channels, carrying positive charge out and leaving negative charge behind. That growing negative charge pulls potassium back, and the voltage settles where the push out and the pull in balance. Only a tiny number of ions has to move, so the charge sits right at the membrane surface. Nerves, muscles and the heart all use this voltage to send signals."},
{p:"<b>Notice what we did.</b> We treated the voltage as a tug of war between two forces, concentration and charge, and asked which ions get a vote. Any membrane potential, in any cell or organelle, can be reasoned out the same way."}
]};
