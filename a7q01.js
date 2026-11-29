window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q01 = {
title: "Why did you have to memorize glycolysis?",
blocks: [
{p:"Ten steps, ten enzymes, ten intermediates with long names. Most students learn glycolysis as a list and forget it a week after the exam. Here's the thing: you didn't actually need the list. Glycolysis has a plot. Invest a little energy, split the sugar, pull electrons off, cash in. Once you see the plot, every step is something you could have predicted. So the real question isn't \"what are the ten steps?\" It's \"why would a cell break glucose down this way?\" Let's reason it out."},

{h:"Fundamentals"},
{q:"In plain words, what goes in and what comes out of glycolysis?",
 a:"One glucose, six carbons, goes in. Two pyruvates, three carbons each, come out. Along the way the cell makes a net of 2 ATP and 2 NADH. That's the whole bottom line. Everything else is how it gets there."},
{q:"Where in the cell does glycolysis happen, and why does that location make sense?",
 a:"In the cytosol, the fluid part of the cell outside the organelles. That fits the fact that glycolysis is ancient and nearly universal. Bacteria, yeast, plant cells and your red blood cells all run it, and red blood cells have no mitochondria at all. It needs no oxygen and no membranes. It's the one energy pathway almost every cell on Earth shares, which tells you it probably evolved before oxygen was plentiful."},
{q:"The very first step spends an ATP to put a phosphate on glucose. Why would a cell spend energy on a pathway meant to make energy?",
 a:"Two reasons. First, trapping. Glucose enters the cell through a transporter. Once it carries a phosphate, it's negatively charged and no longer fits that transporter, so it can't leave. Second, it primes the molecule. Adding phosphates makes the sugar less stable and sets it up to be split. You spend money to make money. The common wrong answer is that the cell is \"storing\" energy in the phosphate. It isn't storing anything. It's committing the glucose and preparing it."},
{q:"Glycolysis spends 2 ATP and makes 4. Why is the net 2 and not 4?",
 a:"Because you have to subtract the investment. Two ATP go in early, at the hexokinase step and the phosphofructokinase step. Four come out later, two from each three carbon half. Four minus two is two. Students often say 4 because they count only the payoff half."},

{q:"Does glycolysis need oxygen?",
 a:"No. No step of glycolysis uses oxygen. Oxygen matters later, because it's what lets mitochondria recycle NADH back to NAD+. Students often say glycolysis is \"anaerobic\" as if it only runs without oxygen. It runs either way. It just doesn't care whether oxygen is there."},

{p:"Okay, so that's the plot at a distance. Now let's zoom in on the one step where the real energy appears."},

{h:"Connecting the courses"},
{q:"Glucose is a six carbon sugar, but the cell first converts it to fructose before splitting it. From Organic Chemistry, why would that change help?",
 a:"Where the carbonyl sits decides where the molecule can break. Glucose is an aldose, with its carbonyl at carbon 1. Fructose is a ketose, with its carbonyl at carbon 2. With the carbonyl at carbon 2, the enzyme aldolase can break the bond between carbons 3 and 4, right down the middle, and that gives two three carbon pieces. Split glucose directly and you'd get uneven pieces. Structure begets function, even at the level of where one oxygen sits."},
{q:"The split gives two different three carbon sugars, DHAP and glyceraldehyde 3 phosphate. Only the second continues. Is half the glucose wasted?",
 a:"No. An enzyme called triose phosphate isomerase converts DHAP into glyceraldehyde 3 phosphate. They're isomers, the same atoms arranged differently, so the conversion is easy. That's why everything after the split happens twice per glucose. Keep the number two in mind whenever you count ATP or NADH from the second half."},
{q:"Glyceraldehyde 3 phosphate dehydrogenase is the redox step of glycolysis. Who loses electrons, who catches them, and when hydrogen moves, what should you count?",
 a:"The aldehyde carbon of glyceraldehyde 3 phosphate loses electrons and is oxidized. NAD+ catches them. Count the electrons: NAD+ takes a hydride, one proton with two electrons, and a separate H+ with no electrons goes into solution. So you write NADH + H+. The energy released by the oxidation is used to attach an inorganic phosphate, making 1,3 bisphosphoglycerate, a molecule with a very high energy phosphate bond. Energy in biology is electrons falling toward something that wants them more, and here the electrons fall onto NAD+."},
{q:"From General Chemistry II, how does the cell make ATP in glycolysis without any proton gradient?",
 a:"By substrate level phosphorylation. Some intermediates, like 1,3 bisphosphoglycerate and phosphoenolpyruvate, hold phosphate groups that are more downhill to give away than ATP's own phosphate. So an enzyme can hand that phosphate directly to ADP, and ΔG is negative. It's a transfer from a higher energy donor to a lower one. No membrane, no gradient, no oxygen."},

{h:"Predicting new cases"},
{q:"Phosphofructokinase is inhibited by ATP and activated by AMP. Predict what it does when a muscle starts working hard, and why that makes sense.",
 a:"Hard work burns ATP, so ATP falls and AMP rises. Less ATP removes the brake and more AMP presses the gas, so phosphofructokinase speeds up and glycolysis runs faster. The cell is reading its own energy charge. This is why phosphofructokinase is called the committed, rate controlling step: it's where the cell decides whether to send glucose down the pathway."},
{q:"If NAD+ runs out, which step of glycolysis stops first, and what happens to ATP production?",
 a:"Glyceraldehyde 3 phosphate dehydrogenase stops, because it needs NAD+ to catch electrons. Every step after it stops too, and those are the steps that make ATP. So glycolysis can't run unless something keeps regenerating NAD+. In the mitochondria, the electron transport chain does it. Without oxygen, making lactate does it. That one fact explains why muscles make lactate."},
{q:"Red blood cells depend entirely on glycolysis. Predict what happens in a person who inherits a weak pyruvate kinase, the last enzyme of the pathway.",
 a:"Red cells make too little ATP. They can't power their ion pumps well, they lose shape and flexibility, and the spleen removes them early. The result is a hemolytic anemia, meaning red cells are destroyed faster than normal. Pyruvate kinase deficiency is a real inherited disease. Other cells are less affected because they also have mitochondria to fall back on."},
{q:"PET scans for cancer use a glucose look alike called FDG, fluorodeoxyglucose. Hexokinase phosphorylates it, but the next enzyme can't use it. Why does it light up tumors?",
 a:"Phosphorylation traps it, just as it traps glucose, and since it can't go further it builds up inside the cell. Many cancer cells take up glucose very fast and run glycolysis hard even when oxygen is present, a pattern called the Warburg effect. So tumors collect more FDG and show up brightly. Notice the step one logic doing medical work: trap it, and it stays."},
{q:"Blood drawn for a glucose test is often collected in a tube containing fluoride, which blocks enolase, a late glycolytic enzyme. Why add it?",
 a:"Because the blood cells in the tube keep eating glucose. Red and white cells keep running glycolysis after the blood is drawn, so the glucose level would drift down while the sample waits for the lab. Blocking glycolysis keeps the measured glucose closer to what was in the patient. It's glycolysis being so universal that it becomes a lab problem."},

{h:"MCAT level"},
{mcat:{passage:"Arsenate is chemically similar to phosphate. In a cell free extract that runs glycolysis, arsenate can replace inorganic phosphate at the glyceraldehyde 3 phosphate dehydrogenase step. The product, 1 arseno 3 phosphoglycerate, breaks down on its own in water to 3 phosphoglycerate without transferring anything to ADP. Researchers compared extracts given phosphate alone with extracts given phosphate plus arsenate. Pyruvate production continued in both. Net ATP production fell in the arsenate extract. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does pyruvate production continue in the presence of arsenate?",
  choices:["A. Arsenate activates phosphofructokinase","B. The breakdown product still feeds the later steps of glycolysis","C. Arsenate regenerates NAD+","D. Arsenate is converted to phosphate"],
  a:"B. The unstable arsenate compound falls apart into 3 phosphoglycerate, which is a normal intermediate, so the rest of the pathway continues to pyruvate. A has no support in the passage. C is wrong because the dehydrogenase step still makes NADH; arsenate doesn't change that. D is wrong because the passage describes arsenate being lost, not converted."},
 {q:"With arsenate fully replacing phosphate at that step, what is the net ATP yield per glucose?",
  choices:["A. 4","B. 2","C. 0","D. Minus 2"],
  a:"C. Normally the phosphoglycerate kinase step makes 2 ATP per glucose and the pyruvate kinase step makes 2, for 4, minus 2 invested, for a net of 2. Arsenate skips the phosphoglycerate kinase step, so only 2 are made, minus the 2 invested, which is zero. B is tempting because 2 is the normal answer. D forgets that pyruvate kinase still makes ATP."},
 {q:"Which statement best explains why arsenate lowers ATP production?",
  choices:["A. Glycolysis occurs in the cytosol","B. Arsenate prevents oxidation of glyceraldehyde 3 phosphate","C. Arsenate blocks pyruvate kinase","D. The energy of the oxidation is no longer captured in a high energy phosphate bond that can be passed to ADP"],
  a:"D. The oxidation still happens, but its energy ends up in a bond that breaks in water instead of a phosphate bond that can make ATP. A is the trap: it's true, but it doesn't explain anything about ATP. B contradicts the passage, since NADH is still made. C is wrong because the later pyruvate kinase step is unaffected."},
 {q:"Discrete question. Under normal conditions, how many NADH are made per glucose in glycolysis, and why that number?",
  choices:[],
  a:"Two. The NADH step comes after the split, and each glucose gives two molecules of glyceraldehyde 3 phosphate once triose phosphate isomerase converts DHAP. One NADH per three carbon piece, two pieces, two NADH."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what glycolysis does and why it works the way it does.",
 a:"Glycolysis breaks one glucose into two smaller molecules called pyruvate, and it happens in almost every cell, even ones without oxygen or mitochondria. First the cell spends a little energy putting phosphates on the sugar, which traps it inside and gets it ready to split. Then it splits the sugar in half and pulls electrons off each half, handing them to a carrier called NAD+. The energy from that step gets loaded onto phosphates that are passed straight to ADP, making ATP. You end up with a small net gain of 2 ATP, and the cell can keep going only if it recycles NAD+."},
{p:"<b>Notice what we did.</b> We asked why each step would be necessary instead of what each step is called. A pathway with a plot is much easier to rebuild than a list, and you can rebuild it in an exam room from reasoning alone."}
]};
