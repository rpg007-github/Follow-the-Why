window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q06 = {
title: "What is a mole, and why count molecules instead of weighing them?",
blocks: [
{p:"Here's a question that sounds silly. You want to make a sandwich with one slice of bread for every slice of cheese. Would you weigh out 100 grams of bread and 100 grams of cheese? Of course not. You'd count slices, because the recipe is about how many, not how much they weigh. Chemistry has the same problem, except the slices are molecules, far too small to count one by one. The mole is chemistry's way of counting by weighing. Let's see why we need it."},

{h:"Fundamentals"},
{q:"What is a mole, in plain words?",
 a:"It's a counting number, like a dozen. A dozen means 12 of anything. A mole means about 6.022 × 10<sup>23</sup> of anything, a number called Avogadro's number. It's huge because atoms and molecules are tiny. One mole of water molecules is about 18 grams, roughly a tablespoon, and it contains about 602 billion trillion molecules."},
{q:"Why do reactions care about the number of molecules and not their mass?",
 a:"Because molecules react one at a time, in whole number ratios. One glucose molecule reacts with six oxygen molecules, not with six grams of oxygen. If you mix equal masses, you'll almost never have the right numbers, because different molecules have different masses. A gram of hydrogen gas holds far more molecules than a gram of glucose. So equal weights don't mean equal numbers."},
{q:"How do you get from grams to moles?",
 a:"Use the molar mass, the mass of one mole of a substance, in grams per mole. You get it by adding up atomic masses from the periodic table, which you learned in General Chemistry I. For glucose, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>: six carbons at 12, twelve hydrogens at 1, six oxygens at 16, which adds to 180 grams per mole. So 180 grams of glucose is one mole, and 90 grams is half a mole. Moles equal grams divided by molar mass."},
{q:"Why is the mole defined with such a strange number?",
 a:"Because it was chosen to connect the mass of a single atom to grams you can weigh on a balance. The number was set so that the mass of one atom in atomic mass units equals the mass of one mole of those atoms in grams. Carbon 12 has a mass of 12 atomic mass units, and a mole of it weighs 12 grams. That's the whole trick. The periodic table does double duty: atomic mass for one atom, molar mass for a mole."},

{q:"Why is a mole of water 18 grams but a mole of oxygen gas 32 grams?",
 a:"Because their molecules have different masses. Water is two hydrogens at about 1 each plus one oxygen at 16, which is 18. O<sub>2</sub> is two oxygens at 16, which is 32. Same count of molecules in each mole, different weight per molecule."},

{p:"So the mole lets you count invisible things by weighing visible amounts. That's useful in chemistry. In biology it's essential, because cells run on ratios."},

{h:"Connecting the courses"},
{q:"Biology I told you that one glucose makes about 30 to 32 ATP through cellular respiration. Is that a statement about mass or number?",
 a:"Number. It's a ratio of molecules, so it's also a ratio of moles: one mole of glucose gives about 30 to 32 moles of ATP. That's what lets you predict how much ATP comes from a meal. If you only knew grams of glucose and grams of ATP, the ratio would be hidden, because an ATP molecule is almost three times as heavy as a glucose molecule. The textbook range exists because the exact yield depends on how electrons from glycolysis get into the mitochondrion."},
{q:"Fat gives about 9 Calories per gram and sugar about 4. Does that mean one fat molecule holds about twice the energy of one sugar molecule?",
 a:"No, and this is where mass and number get confused. A typical fat molecule is much heavier than a glucose molecule, so per molecule it holds much more than twice the energy. Per gram, fat holds about twice as much, because its carbons are more reduced, with more C and H bonds and less oxygen already attached. Energy in biology is electrons falling toward something that wants them more, and fat has more electrons left to fall per gram."},
{q:"How does the mole connect to the gas you breathe?",
 a:"Physics and General Chemistry I. At the same temperature and pressure, a mole of any gas takes up about the same volume. So when the equation says one glucose uses six O<sub>2</sub> and makes six CO<sub>2</sub>, you can predict that burning glucose uses the same volume of oxygen as it gives off in carbon dioxide. That ratio of CO<sub>2</sub> out to O<sub>2</sub> in is called the respiratory quotient, and it's about 1.0 for glucose. For fat it's lower, about 0.7, because fat needs more oxygen per carbon."},
{q:"Why do lab protocols list concentrations in moles rather than grams per liter?",
 a:"Because the biology cares about how many molecules are there to bind a receptor or an enzyme. Two drugs at the same grams per liter can have very different numbers of molecules if one is much heavier. Moles put everything on the same footing. That's why you'll see millimolar and micromolar in every protocol."},

{q:"A protocol says to use 2 moles of NaOH for every mole of an acid that gives two H<sup>+</sup>. Why is the ratio in moles?",
 a:"Each OH<sup>minus</sup> neutralizes one H<sup>+</sup>, one particle for one particle. So you need twice as many OH<sup>minus</sup> particles as acid molecules, and the mole is how you count particles. Weighing equal grams would give you the wrong number of each."},

{h:"Predicting new cases"},
{q:"A small molecule drug and a large antibody drug are each given at 100 milligrams. Which delivers more molecules?",
 a:"The small molecule, by a lot. An antibody is roughly 150,000 grams per mole, while a typical small molecule drug might be a few hundred. Same mass, so the small molecule gives hundreds of times more molecules. That's why comparing drugs by milligrams alone can be misleading."},
{q:"Why does a hospital lab report some blood values in millimoles per liter instead of milligrams per deciliter?",
 a:"Millimoles per liter tells you the number of molecules, which is what matters for things like osmosis and chemical balance. Both are real units, and different countries use different conventions for glucose. Converting is just the molar mass step: a blood glucose of 90 milligrams per deciliter is 900 milligrams per liter, divided by 180 milligrams per millimole, which is 5 millimoles per liter."},
{q:"In the lab you need 0.1 mole of sodium chloride, NaCl. Sodium is about 23 and chlorine about 35.5. How much do you weigh?",
 a:"The molar mass is 23 plus 35.5, or 58.5 grams per mole. Then 0.1 mole times 58.5 grams per mole is 5.85 grams. The common mistake is to weigh 0.1 gram, confusing moles with grams. Always ask: am I counting or weighing?"},
{q:"Does a mole of a protein contain the same number of molecules as a mole of water?",
 a:"Yes, exactly the same, about 6.022 × 10<sup>23</sup>. That's the point of a counting unit. A mole of protein just weighs vastly more, because each molecule is much heavier. A dozen eggs and a dozen watermelons have the same count but very different weights."},

{h:"MCAT level"},
{mcat:{passage:"The overall equation for burning glucose in cellular respiration is: one C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> plus six O<sub>2</sub> yields six CO<sub>2</sub> plus six H<sub>2</sub>O. A student burns 18 grams of glucose in a calorimeter with excess oxygen. Molar masses: glucose 180, O<sub>2</sub> 32, CO<sub>2</sub> 44, H<sub>2</sub>O 18 grams per mole.",
 qs:[
 {q:"How many moles of glucose did the student burn?",
  choices:["A. 0.01","B. 0.1","C. 1","D. 10"],
  a:"B. 18 grams divided by 180 grams per mole is 0.1 mole. A and D come from shifting the decimal. C comes from assuming 18 grams is one mole, which is true for water, not glucose. That's the trap: the 18 looks familiar."},
 {q:"How many grams of oxygen were used?",
  choices:["A. 3.2","B. 6","C. 19.2","D. 32"],
  a:"C. The ratio is six O<sub>2</sub> per glucose, so 0.1 mole of glucose needs 0.6 mole of O<sub>2</sub>. That's 0.6 times 32, or 19.2 grams. B uses the ratio but forgets to convert to grams. A uses a one to one ratio. D is the mass of one whole mole of O<sub>2</sub>."},
 {q:"Which statement explains why the equation is written in molecules rather than grams?",
  choices:["A. Glucose is heavier than oxygen","B. Molecules react in whole number ratios, regardless of their masses","C. Mass is not conserved in chemical reactions","D. Gases cannot be weighed"],
  a:"B. Reactions happen molecule by molecule, so the ratios are counts. A is true but doesn't answer the question. C is false: mass is conserved, and you can check that the total mass on each side matches. D is false."},
 {q:"Discrete question. How many molecules of water are in 36 grams of water?",
  choices:[],
  a:"Water's molar mass is 18 grams per mole, so 36 grams is 2 moles. Two moles times 6.022 × 10<sup>23</sup> molecules per mole is about 1.2 × 10<sup>24</sup> molecules. Grams to moles uses the molar mass. Moles to molecules uses Avogadro's number."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a mole is and why chemists use it.",
 a:"A mole is just a counting number, like a dozen, but enormous: about 602 billion trillion. Chemists need it because molecules react by number, one of this with six of that, not by weight. Different molecules have different masses, so equal weights don't give equal numbers. The mole connects the two: the molar mass tells you how many grams make one mole. So by weighing something, you can count the molecules in it."},
{p:"<b>Notice what we did.</b> We asked whether a problem was about counting or about weighing. That one question clears up most mistakes with moles, concentrations and doses."}
]};
