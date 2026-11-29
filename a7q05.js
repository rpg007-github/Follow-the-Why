window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q05 = {
title: "Why does a muscle make lactate?",
blocks: [
{p:"Sprint up a long flight of stairs and your legs burn. Ask most people why and they'll say \"lactic acid builds up and makes you sore.\" Coaches say it, gym posters say it. But here's a strange fact: making lactate doesn't give the muscle a single extra ATP. So why would a muscle bother? What's the question you should be asking? Not \"what does lactate do to me?\" but \"what problem is the muscle solving when it makes lactate?\""},

{h:"Fundamentals"},
{q:"What reaction makes lactate?",
 a:"Lactate dehydrogenase takes pyruvate, the end product of glycolysis, and hands it electrons from NADH. Pyruvate becomes lactate, and NADH becomes NAD+. That's the whole reaction. No ATP is made or used in it."},
{q:"Follow the electrons. Who loses them, who catches them, and where do they end up?",
 a:"NADH loses them. Pyruvate catches them. They end up in lactate, where the ketone group of pyruvate has become an alcohol group. When hydrogen moves, count the electrons: NADH gives a hydride, one proton with two electrons, to the carbonyl carbon, and an H+ from solution goes onto the oxygen. Two electrons moved, and they're now parked on lactate."},
{q:"If no ATP comes from that step, what is the point?",
 a:"Getting NAD+ back. Glycolysis has one step, at glyceraldehyde 3 phosphate dehydrogenase, that needs NAD+ to catch electrons. If NAD+ runs out, glycolysis stops, and so does its ATP. Making lactate dumps the electrons from NADH onto pyruvate, freeing NAD+ so glycolysis can keep making its 2 ATP per glucose. Lactate is the cost of keeping glycolysis running."},
{q:"Why can't the muscle just send NADH to the mitochondria as usual?",
 a:"Because during hard, fast effort, glycolysis can produce NADH and pyruvate faster than mitochondria can handle them. Oxygen delivery, the number of mitochondria and the speed of the chain all limit how fast NADH can be recycled there. When glycolysis outruns the mitochondria, lactate takes up the slack. Students often think lactate means there's no oxygen at all. Usually it means oxygen use can't keep pace, not that oxygen is absent."},
{q:"Is lactate made only when you're exercising hard?",
 a:"No. Red blood cells make lactate all the time, because they have no mitochondria. Their only way to recycle NAD+ is lactate dehydrogenase. Some lactate is made at rest in other tissues too. Blood always has some lactate in it."},

{p:"So lactate is a recycling trick for NAD+. Now let's see why it isn't the villain it's made out to be."},

{h:"Connecting the courses"},
{q:"From General Chemistry II, is it lactic acid or lactate in your blood, and why does it matter?",
 a:"Mostly lactate. Lactic acid has a pKa far below blood pH of about 7.4, so at that pH almost all of it has lost its proton. That's the Henderson Hasselbalch logic: when pH is well above pKa, the deprotonated form dominates. Exercising muscle does become more acidic, but where all those protons come from is still debated, and they don't come only from lactate. Lactate itself is a negatively charged ion."},
{q:"Does lactate cause the soreness you feel two days after a hard workout?",
 a:"No. Lactate made during exercise is cleared from the blood within about an hour or so afterward. Soreness a day or two later comes from small injuries in muscle fibers and the repair response. The common wrong answer, \"lactic acid buildup,\" tempts because both happen after hard exercise. Timing rules it out."},
{q:"What happens to the lactate after it leaves the muscle?",
 a:"It's not waste. The heart and slow muscle fibers, which have lots of mitochondria, take lactate up, convert it back to pyruvate and burn it. The liver takes lactate and builds it back into glucose, which it sends back to the muscles. That loop, muscle lactate to liver glucose to muscle, is called the Cori cycle."},
{q:"The Cori cycle costs energy. Who pays, and how much?",
 a:"The liver pays. Muscle gets 2 ATP from turning a glucose into two lactates. The liver spends the equivalent of 6 ATP or GTP to turn those two lactates back into a glucose. So the body loses energy overall. It's worth it because the liver, which has plenty of oxygen and fuel from burning fat, does the expensive work so the muscle can keep running on fast glycolysis."},
{q:"Yeast solve the same NAD+ problem a different way. How?",
 a:"They make ethanol. Yeast first remove a carbon from pyruvate as CO<sub>2</sub>, making acetaldehyde, then hand NADH's electrons to acetaldehyde, making ethanol. Different product, same purpose: regenerate NAD+ so glycolysis keeps going. That's why bread rises and beer has alcohol."},

{h:"Predicting new cases"},
{q:"Sprinters have more fast twitch fibers, marathoners more slow twitch. Which makes more lactate, and why?",
 a:"Fast twitch fibers. They have fewer mitochondria and rely heavily on glycolysis, which gives ATP very fast but in small amounts. Slow twitch fibers have many mitochondria and a rich blood supply, so they recycle NADH through the chain and burn pyruvate fully. Slow twitch fibers can even use lactate from neighboring fast fibers as fuel. Structure begets function: the fiber's equipment decides its fuel."},
{q:"A patient in septic shock has very low blood pressure. Predict what happens to blood lactate.",
 a:"It rises. Poor blood flow means tissues get too little oxygen, so mitochondria can't recycle NADH, and cells lean on lactate to keep glycolysis going. A struggling liver also clears lactate more slowly. That's why doctors measure lactate in sick patients: a high level is a sign that tissues aren't getting enough oxygen or that the body isn't clearing lactate."},
{q:"If you blocked lactate dehydrogenase in a red blood cell, what would happen to its ATP?",
 a:"It would fall. Without lactate dehydrogenase, NADH can't be recycled, NAD+ runs out, and glycolysis stops at the dehydrogenase step. Red blood cells have no mitochondria to fall back on, so glycolysis is their only ATP source. Without ATP they can't keep their ion pumps running, and they would be damaged."},
{q:"Cyanide blocks complex IV. Predict blood lactate after cyanide poisoning, even with normal breathing.",
 a:"It rises. Oxygen is present, but electrons can't reach it, so the chain backs up and NADH can't be recycled. Cells fall back on lactate. This case shows clearly that lactate reflects the cell's ability to recycle NADH, not simply the amount of oxygen in the blood."},

{h:"MCAT level"},
{mcat:{passage:"Muscle cells grown in culture were placed under low oxygen. One group received a drug that inhibits lactate dehydrogenase. Compared with untreated cells under low oxygen, the drug treated cells released less lactate, had a higher ratio of NADH to NAD+, and had lower ATP levels. Glucose uptake also fell. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why did ATP levels fall in the drug treated cells?",
  choices:["A. Lactate is needed to make ATP","B. NAD+ ran short, so glycolysis slowed at the step that needs it","C. The drug blocked ATP synthase","D. Lactate dehydrogenase makes ATP"],
  a:"B. Without lactate dehydrogenase, NADH couldn't be recycled, so the glyceraldehyde 3 phosphate dehydrogenase step slowed and less ATP was made by glycolysis. A and D both assume lactate or its enzyme makes ATP directly, which it doesn't. C has no support in the passage."},
 {q:"Why did glucose uptake fall?",
  choices:["A. Glucose transporters were blocked by the drug","B. Low oxygen reduces glucose in the medium","C. With glycolysis slowed, glucose inside the cell was used more slowly, so less was pulled in","D. Lactate dehydrogenase is found in the cytosol"],
  a:"C. Glucose enters by facilitated diffusion, down its gradient. When glycolysis slows, glucose and its phosphorylated form build up inside, the gradient shrinks and uptake drops. D is the trap: it's true, but location doesn't explain the change in uptake. A isn't supported by the passage."},
 {q:"Which change would most likely restore ATP in the drug treated cells?",
  choices:["A. Adding more pyruvate","B. Restoring normal oxygen","C. Adding lactate","D. Adding more glucose"],
  a:"B. With oxygen, the electron transport chain can recycle NADH, glycolysis can resume, and pyruvate can be fully oxidized. A gives the blocked enzyme more substrate but doesn't regenerate NAD+. C is wrong because cells can't use lactate when its enzyme is blocked. D doesn't help when NAD+, not glucose, is limiting."},
 {q:"Discrete question. Over the full Cori cycle, starting with one glucose in muscle and ending with one glucose made in the liver, what is the net ATP gained or lost by the body?",
  choices:[],
  a:"A net loss of 4. Muscle gains 2 ATP from glycolysis to lactate. The liver spends 6 high energy phosphates, as 4 ATP and 2 GTP, to rebuild glucose from two lactates. 2 minus 6 is minus 4. The body pays that price so muscle can keep working fast."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why a muscle makes lactate.",
 a:"Glycolysis, the fast way to make ATP from sugar, needs a helper molecule called NAD+ to keep going. Normally mitochondria recycle that helper, but during a sprint, glycolysis runs faster than mitochondria can keep up. So the muscle dumps the extra electrons onto pyruvate, which makes lactate and frees up NAD+ to keep glycolysis running. Lactate isn't what makes you sore days later. It's carried away and burned by the heart or turned back into glucose by the liver."},
{p:"<b>Notice what we did.</b> We asked what problem the cell was solving, then followed the electrons. When a step makes no ATP, look at what carrier it recycles, because that's usually the point."}
]};
