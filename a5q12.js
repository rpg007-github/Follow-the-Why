window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q12 = {
title: "What does Vmax tell you?",
blocks: [
{p:"Every enzyme kinetics graph you've seen bends over and flattens out, and the flat part has a name: Vmax. Most students can find it on a graph. Far fewer can say what it means about the enzyme, or why the curve has to flatten at all. So let's ask the real question: what is physically happening in the test tube when the rate stops climbing, and what does that number tell you that nothing else does?"},

{h:"Fundamentals"},
{q:"You keep adding substrate to a tube of enzyme. At first the rate climbs fast, then it climbs slower, then it barely climbs at all. Why does it level off?",
 a:"Because the enzyme molecules are all busy. Think of a checkout line with ten cashiers. With few customers, more customers means more sales per minute. Once all ten cashiers are ringing nonstop, more customers just make the line longer. The enzymes are saturated. Every active site is occupied nearly all the time, so the only limit left is how fast each enzyme can finish one reaction and grab the next substrate."},
{q:"So in plain words, what is Vmax?",
 a:"Vmax is the top speed of the whole tube: the rate you'd get if every enzyme molecule were working all the time. It's a rate, so it has units like micromoles of product per minute. Notice that it describes the tube, not a single molecule. That's the part students miss."},
{q:"You double the amount of enzyme in the tube. What happens to Vmax?",
 a:"It doubles. Twice the cashiers, twice the top speed. Vmax depends on how much enzyme is there. The common wrong answer is \"nothing, because Vmax is a property of the enzyme.\" That's true of Km and of the turnover number, but not of Vmax itself."},
{q:"If Vmax depends on how much enzyme you add, what number describes how fast one enzyme molecule works?",
 a:"The turnover number, called k<sub>cat</sub>. It's how many substrate molecules one active site converts to product per second when it's saturated. Vmax equals k<sub>cat</sub> times the total enzyme concentration. So Vmax is two things multiplied together: how many workers, and how fast each one works. If Vmax changes, you have to ask which of the two changed."},
{q:"Carbonic anhydrase has one of the highest turnover numbers known, around a million reactions per second. Does that mean a tube of carbonic anhydrase always has a higher Vmax than a tube of a slower enzyme?",
 a:"No. Vmax also depends on how much enzyme is in each tube. A tiny amount of a very fast enzyme can have a lower Vmax than a large amount of a slow one. To compare enzymes themselves, compare k<sub>cat</sub>, not Vmax."},
{p:"Okay, so hold on to that split. Almost every Vmax question comes down to it: did the amount of working enzyme change, or did the speed of each enzyme change?"},

{h:"Connecting the courses"},
{q:"Where did you first see a rate that stops climbing no matter how much you add? Think about a cell membrane in Biology I.",
 a:"Carrier proteins. Facilitated diffusion through a transporter like a glucose transporter also saturates, because there are only so many transporters and each one can flip only so fast. Simple diffusion through the lipid bilayer doesn't saturate. Its rate keeps rising in a straight line with concentration. A curve that flattens is the fingerprint of a protein with a limited number of binding sites."},
{q:"In General Chemistry II you learned that most reactions speed up when you raise reactant concentration. Why doesn't an enzyme reaction at Vmax follow that rule?",
 a:"At very high substrate the reaction becomes zero order in substrate: the rate no longer depends on substrate concentration at all. The slow step is no longer finding substrate, it's the chemistry inside the active site and the release of product. At low substrate, by contrast, the rate is roughly proportional to substrate, which looks first order. One enzyme shows both behaviors depending on where you are on the curve."},
{q:"On a Lineweaver Burk plot, one over rate is plotted against one over substrate. Where does Vmax show up, and why there?",
 a:"At the y intercept, which equals one over Vmax. The y axis is where one over substrate is zero, which means substrate is infinite. Infinite substrate is exactly the condition for top speed. That's the reason the double reciprocal plot is handy: you can read Vmax without ever reaching infinite substrate in the lab, though it does exaggerate errors at low substrate, so it's better for reading the type of inhibition than for precise numbers."},
{q:"A noncompetitive inhibitor lowers Vmax but leaves Km unchanged. Using the split from before, which part of Vmax did it change?",
 a:"Effectively, the number of working enzymes. An enzyme with the inhibitor bound doesn't turn over, so it's as if you removed some enzyme from the tube. The enzymes still free of inhibitor bind substrate normally, which is why Km stays the same. Adding substrate can't fix it, because the substrate isn't competing for the inhibitor's site."},

{h:"Predicting new cases"},
{q:"Alcohol dehydrogenase in the liver has a low Km for ethanol, so it's near saturation even at modest blood alcohol levels. Predict how fast the liver clears alcohol as a person drinks more.",
 a:"At a roughly constant amount per hour, no matter how high the level goes. Near Vmax the rate no longer rises with substrate, so doubling blood alcohol doesn't double how fast it's cleared. This is why ethanol is the classic example of zero order elimination in pharmacology. Most drugs at normal doses are cleared in proportion to their level, which is first order. The tempting wrong answer is that a higher level means faster clearance, which is true only on the rising part of the curve."},
{q:"Glucose is filtered in the kidney and pulled back into the blood by transporters in the tubule. In uncontrolled diabetes, glucose shows up in the urine. Use the idea of Vmax to explain why.",
 a:"The transporters have a top speed, just like an enzyme. When blood glucose is normal, they reabsorb essentially all of the filtered glucose. When blood glucose is very high, the filtered load exceeds what the transporters can carry at their maximum, and the extra spills into the urine. The kidney didn't break. It just hit its Vmax."},
{q:"A cell responds to a signal by making more copies of an enzyme over several hours. What happens to Vmax and Km in that cell?",
 a:"Vmax goes up because there's more enzyme. Km stays the same, because each enzyme molecule is the same protein with the same binding site. Cells change Vmax this way all the time by changing gene expression. It's slow, hours to days, compared with switching existing enzymes on and off, which can take seconds."},
{q:"A mutation in the active site leaves substrate binding normal but slows the chemical step tenfold. What happens to k<sub>cat</sub>, Vmax and Km?",
 a:"k<sub>cat</sub> drops tenfold, and with the same amount of enzyme, Vmax drops tenfold too. Km may also change, because Km isn't purely a binding constant. It depends on how fast the enzyme converts substrate as well as how tightly it binds. This is a place to be honest: Km equals the dissociation constant only when the chemical step is much slower than substrate falling off. For many real enzymes, that's not exactly true, so treat \"low Km means tight binding\" as a good rule of thumb, not a law."},

{q:"You heat an enzyme gently, and half of the enzyme molecules unfold for good while the other half stay perfectly normal. What happens to Vmax and Km?",
 a:"Vmax falls by half, because half the workers are gone. Km stays the same, because the surviving enzymes are unchanged. It looks just like a noncompetitive inhibitor on a graph, which is a good reminder that a kinetic pattern tells you what changed, not exactly how."},

{h:"MCAT level"},
{mcat:{passage:"Researchers purify a normal enzyme and a mutant enzyme that differs by one amino acid far from the active site. Equal concentrations of each are tested across a wide range of substrate concentrations. Both show the same Km. The mutant reaches a top rate about one third that of the normal enzyme. When the researchers triple the concentration of mutant enzyme, its top rate matches the normal enzyme at the original concentration. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which conclusion best fits the data?",
  choices:["A. The mutant binds substrate more weakly","B. The mutant has a lower turnover number","C. The mutant changes the equilibrium of the reaction","D. The mutant has a higher Km"],
  a:"B. Same Km, lower top rate at the same enzyme concentration means each enzyme molecule is slower: lower k<sub>cat</sub>. A and D are wrong because Km didn't change. C is wrong because enzymes never change equilibrium, only how fast it's reached."},
 {q:"Why did tripling the mutant enzyme restore the top rate?",
  choices:["A. Vmax equals the turnover number times the enzyme concentration","B. More enzyme lowers the Km","C. The mutation is far from the active site","D. Extra enzyme shifts the reaction toward product"],
  a:"A. Three times the workers, each working at one third the speed, gives the same total speed. C is the trap: it's true that the mutation is far from the active site, but that doesn't answer why more enzyme restored the rate. B and D are false, since Km doesn't depend on enzyme amount and equilibrium doesn't depend on enzyme at all."},
 {q:"On a Lineweaver Burk plot, how would the mutant line compare with the normal line at equal enzyme concentration?",
  choices:["A. Same y intercept, steeper slope","B. Higher y intercept, same x intercept","C. Same line","D. Lower y intercept, different x intercept"],
  a:"B. The y intercept is one over Vmax, so a lower Vmax gives a higher intercept. The x intercept is minus one over Km, and Km is unchanged, so the lines cross the x axis at the same point. A is the pattern for a competitive inhibitor, which changes Km instead."},
 {q:"Discrete question. An enzyme has a turnover number of 500 per second. A tube holds 2 micromolar enzyme. What is Vmax?",
  choices:[],
  a:"1,000 micromolar per second, or 1 millimolar per second. Vmax equals k<sub>cat</sub> times total enzyme: 500 per second times 2 micromolar. The unit check helps: per second times concentration gives concentration per second, which is a rate."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what Vmax tells you.",
 a:"Vmax is the fastest an enzyme reaction can go, which happens when there's so much substrate that every enzyme molecule is busy all the time. After that, adding more substrate doesn't help, like adding customers when every cashier is already ringing nonstop. Vmax depends on two things: how many enzyme molecules there are and how fast each one works. So if Vmax drops, either some enzymes were taken out of action or each one got slower. That's how scientists tell different kinds of inhibitors and mutations apart."},
{p:"<b>Notice what we did.</b> We took Vmax apart into its pieces, how many workers times how fast each works. Whenever a number seems to mean one thing, ask what it's made of, and the confusing cases sort themselves out."}
]};
