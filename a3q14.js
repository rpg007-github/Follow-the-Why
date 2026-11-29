window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q14 = {
title: "What does Le Chatelier's principle have to do with your cells?",
blocks: [
{p:"Le Chatelier's principle was probably the friendliest rule in General Chemistry: disturb a system at equilibrium and it shifts to undo the disturbance. Add reactant, it makes more product. Remove product, same thing. It sounds like a lab trick for beakers. But your lungs, your blood and your kidneys run on it every minute. Let's find out how, and also where the rule stops working."},

{h:"Fundamentals"},
{q:"State Le Chatelier's principle in plain words.",
 a:"If you change the conditions of a reaction at equilibrium, the reaction shifts in whichever direction partly cancels the change. Add more of something, the reaction uses some of it up. Take something away, the reaction makes more of it. It's not that the reaction wants anything. It's that the forward and reverse rates are no longer equal, so one direction runs faster until they match again."},
{q:"When the system shifts, does K change?",
 a:"No, as long as the temperature stays the same. Adding reactant makes Q smaller than K, so the reaction runs forward until Q equals K again. That's the common confusion: the position shifts, but the constant doesn't. Temperature is the exception, because it changes K itself."},
{q:"How does Le Chatelier connect to the equation ΔG equals ΔG°' plus RT ln Q?",
 a:"It's the same idea in numbers. Remove product, Q drops, ln Q becomes more negative, and ΔG becomes negative, so the reaction runs forward. Le Chatelier is the quick, word version of what that equation tells you exactly."},
{q:"What's the key reaction in your blood where you'll see this most?",
 a:"The bicarbonate buffer. Carbon dioxide plus water makes carbonic acid, which gives up a proton to become bicarbonate. Written out: CO<sub>2</sub> plus H<sub>2</sub>O goes to H<sub>2</sub>CO<sub>3</sub>, which goes to H+ plus HCO<sub>3</sub><sup>minus</sup>. Carbonic anhydrase keeps the first step fast, so the whole chain stays close to equilibrium and can shift quickly."},

{p:"So that's the rule. Now the question you should be asking: who in the body actually pushes on that equilibrium, and in which direction?"},

{h:"Connecting the courses"},
{q:"You breathe fast and deep for a minute. What happens to the pH of your blood, and why?",
 a:"It rises. Fast breathing blows off carbon dioxide, so CO<sub>2</sub> in the blood drops. The equilibrium shifts left to replace it: H+ and bicarbonate combine into carbonic acid, which breaks into CO<sub>2</sub> and water. Using up H+ makes the blood less acidic. That's respiratory alkalosis, and the tingling and lightheadedness people feel during panic breathing come partly from it."},
{q:"In diabetic ketoacidosis, ketone acids pour H+ into the blood. Patients often breathe deeply and rapidly. Why does that help?",
 a:"Extra H+ pushes the bicarbonate equilibrium to the left, toward more CO<sub>2</sub>. Breathing out that CO<sub>2</sub> pulls the reaction further left, which uses up more H+. So deep, fast breathing partly corrects the acid. The lungs are using Le Chatelier to buffer the blood. It's compensation, not a cure: the acid production still has to be stopped with insulin and fluids."},
{q:"Oxygen binding to hemoglobin is also an equilibrium. How does Le Chatelier explain loading in the lungs and unloading in the tissues?",
 a:"In the lungs oxygen is high, so hemoglobin plus oxygen shifts toward oxyhemoglobin. In working muscle, oxygen is low because mitochondria are using it, so the equilibrium shifts back and oxygen is released. Add the Bohr effect: muscle also makes CO<sub>2</sub> and H+, which bind hemoglobin and lower its oxygen affinity, so even more oxygen is released right where it's needed."},
{q:"In the cell, how can Le Chatelier pull a reaction forward that has a positive ΔG°'?",
 a:"By draining the product. Many biosynthesis reactions release pyrophosphate, two phosphates joined together. An enzyme called pyrophosphatase immediately splits it into two phosphates, a very downhill step. Keeping pyrophosphate near zero pulls the first reaction forward. DNA synthesis and the activation of fatty acids both work this way."},

{q:"What does adding heat do to an equilibrium, by Le Chatelier?",
 a:"Treat heat like a reactant or product. For a reaction that releases heat, adding heat pushes it backward; for a reaction that absorbs heat, adding heat pushes it forward. This is the one disturbance that also changes K itself, because K depends on temperature."},

{h:"Predicting new cases"},
{q:"In glycolysis, aldolase splits a six carbon sugar into two three carbon pieces. Its ΔG°' is positive. Predict why it still runs forward in cells.",
 a:"The next steps use up the three carbon products quickly, so their concentrations stay low. With low product, Q is small and the actual ΔG becomes close to zero or negative. The forward direction wins. This is Le Chatelier at the scale of a pathway: each step pulls on the one before it."},
{q:"A patient with severe lung disease can't blow off carbon dioxide well. Predict the blood pH and what the kidneys do over several days.",
 a:"CO<sub>2</sub> builds up, the equilibrium shifts right, H+ rises and pH falls: respiratory acidosis. Over days, the kidneys respond by keeping more bicarbonate and excreting more H+. More bicarbonate pushes back toward balance and raises the pH. The lungs adjust quickly and the kidneys slowly, but both work by pushing on the same equilibrium."},
{q:"Is it true everywhere? Can Le Chatelier explain the sodium potassium pump keeping sodium low inside a cell?",
 a:"No, and this is where the analogy stops working. Le Chatelier describes a system returning toward equilibrium. The sodium gradient is held far from equilibrium by constant ATP spending. That's not a system settling down; it's a system being paid to stay unsettled. For a steady state far from equilibrium, you need the full ΔG picture and an energy source, not just Le Chatelier."},
{q:"Carbon monoxide binds hemoglobin far more tightly than oxygen. Why does giving pure oxygen, or high pressure oxygen, help a poisoned patient?",
 a:"Carbon monoxide and oxygen compete for the same binding sites. Raising oxygen greatly shifts the competition so oxygen displaces carbon monoxide faster, and carbon monoxide is breathed off sooner. It's Le Chatelier applied to a competition between two ligands."},

{q:"A diver breathes compressed air at depth, so more gas dissolves in the blood. Using the same reasoning, why does coming up too fast cause trouble?",
 a:"Gas dissolving in blood is an equilibrium between gas and solution, and higher pressure pushes more gas into solution. Rise too fast and the pressure drops suddenly, so the equilibrium shifts back toward gas faster than the lungs can clear it. Nitrogen comes out of solution as bubbles in tissues and blood, which is decompression sickness. Strictly this is Henry's law, the gas solubility version of the same idea."},

{h:"MCAT level"},
{mcat:{passage:"Three patients have their arterial blood measured. Patient 1 has low CO<sub>2</sub>, low H+ and slightly low bicarbonate after an anxiety attack. Patient 2 has high CO<sub>2</sub>, high H+ and high bicarbonate after years of lung disease. Patient 3 has low bicarbonate, high H+ and low CO<sub>2</sub>, with deep, rapid breathing. The reaction CO<sub>2</sub> plus H<sub>2</sub>O to H<sub>2</sub>CO<sub>3</sub> to H+ plus HCO<sub>3</sub><sup>minus</sup> is catalyzed by carbonic anhydrase.",
 qs:[
 {q:"Which patient most likely has a metabolic acidosis with respiratory compensation?",
  choices:["A. Patient 1","B. Patient 2","C. Patient 3","D. None of them"],
  a:"C. The primary problem is extra acid using up bicarbonate. The low CO<sub>2</sub> and deep breathing are the lungs pulling the equilibrium left to remove H+. Patient 1 has a respiratory alkalosis, and Patient 2 has a respiratory acidosis with the kidneys holding onto bicarbonate."},
 {q:"In Patient 1, why is bicarbonate slightly low?",
  choices:["A. Losing CO<sub>2</sub> pulls the equilibrium left, using up H+ and bicarbonate together","B. The kidneys excreted all bicarbonate within minutes","C. Carbonic anhydrase was inhibited","D. Bicarbonate is a base"],
  a:"A. As CO<sub>2</sub> is blown off, H+ and bicarbonate recombine to replace it, so both fall. B is wrong because the kidneys respond over days, not minutes. D is the trap: true, but it doesn't explain why the level dropped."},
 {q:"A drug that inhibits carbonic anhydrase is given. What is the most direct effect on the bicarbonate equilibrium?",
  choices:["A. The equilibrium position shifts toward CO<sub>2</sub>","B. The equilibrium position shifts toward bicarbonate","C. The reaction reaches equilibrium more slowly","D. K for the reaction increases"],
  a:"C. Enzymes change speed, not position. Blocking the enzyme slows how fast the system responds to changes in CO<sub>2</sub>. A and B confuse rate with equilibrium. D is wrong because only temperature changes K."},
 {q:"Discrete question. For a reaction at equilibrium, A to B with K equal to 4, the cell suddenly removes half of B. Calculate Q right after removal and say which way the reaction runs.",
  choices:[],
  a:"At equilibrium B over A equals 4. Remove half of B and the ratio is 2. Q equals 2, which is less than K, so the reaction runs forward, making more B until the ratio returns to 4."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what Le Chatelier's principle has to do with your body.",
 a:"Le Chatelier's principle says that if you push on a reaction at equilibrium, it shifts to partly undo the push. Your blood uses a reaction between carbon dioxide, water, acid and bicarbonate that sits close to equilibrium. When you breathe out more carbon dioxide, that reaction shifts and uses up acid, which is how your lungs help control your blood's pH. The same idea explains why hemoglobin grabs oxygen in the lungs and lets it go in your muscles. But many things in cells, like ion gradients, are held far from equilibrium by spending energy, and Le Chatelier alone can't explain those."},
{p:"<b>Notice what we did.</b> We took a General Chemistry rule and asked who in the body pushes on the equilibrium. Then we tested the rule on a case where it fails, which showed exactly what it can and can't explain."}
]};
