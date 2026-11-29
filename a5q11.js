window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q11 = {
title: "What does Km tell you?",
blocks: [
{p:"Ask a student what Km is and you'll usually hear \"the substrate concentration at half of Vmax.\" That's the definition, and it's correct. But a definition isn't an understanding. Why would anyone care about half of top speed? What does a number like that tell you about how an enzyme behaves in a real cell, or why your liver and your brain use different enzymes for the same job? Let's find out."},

{h:"Fundamentals"},
{q:"What happens to an enzyme's speed as you add more and more substrate?",
 a:"At first the rate rises quickly, because most enzyme molecules are sitting empty and every added substrate finds one. Then the rise slows, because more and more enzymes are already busy. Eventually nearly every enzyme is working all the time, and adding more substrate barely helps. That plateau is Vmax, the top speed. Think of Pac Man: with dots everywhere, he can only eat so fast."},
{q:"So what is Km, in plain words?",
 a:"Km is the substrate concentration at which the enzyme runs at half its top speed. It has units of concentration, like millimolar. It tells you where the enzyme's response is changing most: below Km, small changes in substrate cause big changes in rate. Well above Km, the enzyme is nearly saturated and doesn't respond much."},
{q:"What does a low Km usually mean, and a high Km?",
 a:"A low Km means the enzyme reaches half speed with very little substrate, so it's good at grabbing substrate even when there isn't much around. That usually reflects tight binding. A high Km means it needs a lot of substrate before it gets going, which usually reflects weaker binding. A common wrong answer is that a high Km means a faster enzyme. Km says nothing directly about top speed. That's Vmax."},
{q:"Does Km change if you add more enzyme?",
 a:"No. Km is a property of the enzyme and its substrate, not of how much enzyme you have. More enzyme raises Vmax, because there are more workers. But each worker still reaches half its speed at the same substrate concentration. So Km is like the enzyme's personality, and Vmax depends on the size of the crew."},

{p:"Okay, so Km tells you how much substrate an enzyme needs to really get going. Now let's connect that to chemistry and physiology."},

{h:"Connecting the courses"},
{q:"From General Chemistry, how is Km related to an equilibrium constant?",
 a:"For many enzymes, Km is close to the dissociation constant of the enzyme substrate complex, the concentration at which half the enzyme has substrate bound. That's an equilibrium idea from General Chemistry II. But Km also includes how fast the bound substrate turns into product. Strictly, Km equals the rate of falling apart plus the rate of making product, divided by the rate of binding. When making product is much slower than falling apart, Km is about the same as the dissociation constant. When it isn't, Km and binding strength can differ, so it's honest to say Km reflects binding only approximately."},
{q:"In the Michaelis Menten equation, rate equals Vmax times substrate divided by Km plus substrate. What happens when substrate is much smaller than Km, and when it's much larger?",
 a:"When substrate is much smaller than Km, the denominator is roughly Km, so rate is about Vmax times substrate divided by Km. The rate rises in direct proportion to substrate. When substrate is much larger than Km, the denominator is about the same as substrate, so they cancel and rate approaches Vmax. Read the equation like a story: below Km, the enzyme waits for substrate; above Km, substrate waits for the enzyme."},
{q:"Hexokinase in the brain and muscle has a low Km for glucose. Glucokinase in the liver has a much higher Km. Why does that make sense for the body?",
 a:"Blood glucose is normally around 5 millimolar. Hexokinase's Km is far below that, so it runs near top speed even when blood glucose falls, and the brain keeps getting fuel. Glucokinase's Km is near or above normal blood glucose, so its rate rises and falls with glucose levels. After a meal, when glucose is high, the liver speeds up and takes in more glucose to store. Glucokinase acts as a sensor; hexokinase acts as a steady supplier. Glucokinase also works in the pancreas as part of the glucose sensing that controls insulin release."},
{q:"What does a competitive inhibitor do to the apparent Km, and why?",
 a:"It raises the apparent Km. The inhibitor competes for the active site, so you need more substrate to get half the enzymes working. Vmax stays the same, because with enough substrate, substrate wins nearly every time. On a double reciprocal plot, called a Lineweaver Burk plot, the lines meet on the y axis, which reflects the unchanged Vmax."},

{q:"What is kcat, and why is kcat divided by Km a useful number?",
 a:"kcat is the turnover number: how many substrate molecules one enzyme molecule converts each second when saturated. kcat divided by Km describes how efficient the enzyme is at low substrate, where it combines finding substrate and converting it. It's called the specificity constant. Some enzymes, like carbonic anhydrase, are so efficient that they work about as fast as substrate can diffuse to them."},

{h:"Predicting new cases"},
{q:"After drinking alcohol, the liver turns ethanol into acetaldehyde and then acetaldehyde into acetate. A mitochondrial enzyme, ALDH2, has a low Km for acetaldehyde. Some people carry a variant of ALDH2 that works poorly. Predict what happens when they drink.",
 a:"Acetaldehyde builds up, because the low Km enzyme that should clear it efficiently at low concentrations isn't working well. Acetaldehyde causes facial flushing, a fast heartbeat and nausea. This variant is common in people of East Asian ancestry, and it's why some people flush after small amounts of alcohol. The low Km mattered because it let the normal enzyme keep acetaldehyde very low."},
{q:"An enzyme's Km for its substrate is 0.01 millimolar, and the substrate's concentration in the cell is 1 millimolar. Will a small change in substrate concentration change the rate much?",
 a:"No. The substrate concentration is 100 times Km, so the enzyme is nearly saturated and running close to Vmax. A small change in substrate barely matters. To change the rate, the cell would have to change the amount of enzyme or its activity, for example with an allosteric regulator. Enzymes that act as control points often have a Km near the normal substrate level, so they can respond."},
{q:"Two enzymes have the same Vmax. Enzyme A has a Km of 1 millimolar; enzyme B has a Km of 10 millimolar. At 1 millimolar substrate, which runs faster, and by how much?",
 a:"Enzyme A, at half its Vmax, because the substrate equals its Km. For enzyme B, rate equals Vmax times 1 divided by 10 plus 1, which is about 9 percent of Vmax. So A runs about five and a half times faster at that concentration. The tempting wrong answer is that they're equal because Vmax is equal. Vmax only matters when both are saturated."},
{q:"Is a low Km always better?",
 a:"No. It depends on the enzyme's job. A low Km is good for an enzyme that must work steadily even when substrate is scarce, like hexokinase in the brain. But an enzyme that should respond to changes in substrate, like glucokinase, needs a Km near the normal substrate concentration. An enzyme with a very low Km would be saturated all the time and couldn't sense anything. Structure begets function, and here the function is tuned by one number."},

{q:"A mutation in an enzyme raises its Km tenfold but leaves Vmax unchanged. If the cell's substrate concentration is well below the original Km, predict the effect.",
 a:"The rate falls about tenfold. Well below Km, rate is roughly Vmax times substrate divided by Km, so raising Km tenfold cuts the rate tenfold. Vmax being unchanged doesn't help, because the enzyme never gets near saturation at that substrate level. Where the cell lives on the curve decides which number matters."},

{h:"MCAT level"},
{mcat:{passage:"Researchers measure the initial rate of an enzyme at several substrate concentrations. Without inhibitor, the rate reaches half of its maximum at 2 millimolar substrate. With Compound Y added, half maximum is reached at 6 millimolar substrate, and at very high substrate the maximum rate is the same as without Compound Y. When the amount of enzyme is doubled without inhibitor, the maximum rate doubles and half maximum is still reached at 2 millimolar. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the Km of the enzyme without inhibitor?",
  choices:["A. 1 millimolar","B. 2 millimolar","C. 4 millimolar","D. 6 millimolar"],
  a:"B. Km is the substrate concentration at half of Vmax. D is the apparent Km with Compound Y. A and C aren't supported by the data."},
 {q:"What kind of inhibitor is Compound Y most likely to be?",
  choices:["A. Competitive","B. Noncompetitive","C. Irreversible","D. An allosteric activator"],
  a:"A. Apparent Km rose and Vmax was unchanged, the signature of a competitive inhibitor. B would lower Vmax. C would also lower Vmax, since it takes enzymes out of action for good. D would speed the enzyme up, not slow it."},
 {q:"What does the enzyme doubling result show?",
  choices:["A. Km depends on how much enzyme is present","B. Km is a property of the enzyme and substrate, while Vmax depends on enzyme amount","C. Doubling enzyme doubles the reaction's equilibrium constant","D. Initial rates are measured at the start of the reaction"],
  a:"B. Vmax doubled because there were twice as many workers, but Km stayed at 2 millimolar. A is contradicted by the data. C is wrong because enzyme amount never changes equilibrium. D is the trap: true, but it doesn't answer what the doubling result shows."},
 {q:"Discrete question. For the enzyme without inhibitor, what fraction of Vmax is reached at 6 millimolar substrate? And with Compound Y at the same concentration?",
  choices:[],
  a:"Without inhibitor, rate equals Vmax times 6 divided by 2 plus 6, which is 6 divided by 8, or 75 percent of Vmax. With Compound Y, the apparent Km is 6 millimolar, so the substrate equals the apparent Km and the rate is 50 percent of Vmax. The inhibitor cut the rate by a third at this concentration, and more substrate would shrink that gap."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what Km tells you.",
 a:"Km is the amount of substrate an enzyme needs to work at half its top speed. A low Km means the enzyme grabs its substrate well and works even when there's very little around. A high Km means it needs a lot of substrate before it really gets going, so its speed rises and falls with supply. Your brain uses a low Km enzyme to grab glucose steadily, while your liver uses a high Km enzyme that speeds up only after a meal. So Km tells you whether an enzyme is built to be a steady worker or a sensor."},
{p:"<b>Notice what we did.</b> We turned a definition into a question about behavior: where on the curve does the cell actually live? Compare Km with the real substrate concentration, and you'll know whether the enzyme is saturated or responsive."}
]};
