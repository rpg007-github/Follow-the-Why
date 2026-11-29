window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q07 = {
title: "What does molarity actually mean?",
blocks: [
{p:"Every lab protocol you'll ever read is full of it: 150 millimolar NaCl, 10 micromolar drug, 1 molar Tris. Most students learn the formula, moles divided by liters, and plug numbers in. But what is it telling you? Picture a crowded room. Molarity tells you how crowded the room is with one kind of molecule, not how many people are in the building. Once you see it that way, a lot of biology suddenly makes sense."},

{h:"Fundamentals"},
{q:"What does 1 molar mean, in plain words?",
 a:"One mole of the dissolved substance in every liter of the final solution. The dissolved substance is called the solute, and the liquid it's dissolved in is the solvent. Molarity is written M, so 1 M glucose means one mole of glucose, 180 grams, in each liter of solution. Molarity is moles of solute divided by liters of solution."},
{q:"Here's the trap. To make 1 liter of 1 M glucose, do you add 180 grams of glucose to 1 liter of water?",
 a:"No. You dissolve 180 grams of glucose in less water, then add water until the total volume reaches 1 liter. The glucose itself takes up space. If you add it to a full liter of water, the final volume is more than a liter and the concentration is a little under 1 M. That's why labs use a volumetric flask with a line on its neck. Molarity is per liter of solution, not per liter of solvent."},
{q:"Is molarity about the amount or the crowdedness?",
 a:"Crowdedness. Take a liter of 1 M salt and pour out a cupful. The cup is still 1 M, even though it holds far fewer moles. Concentration doesn't depend on how much you have, which is what chemists call an intensive property. The number of moles does depend on how much you have. Mixing those two up is the most common mistake in solution problems."},
{q:"What are millimolar and micromolar?",
 a:"Smaller steps on the same scale. Millimolar, mM, is a thousandth of a mole per liter. Micromolar, written with the Greek letter mu, is a millionth. Nanomolar is a billionth. Biology lives in these small units. Sodium in your blood is about 140 mM. Many hormones circulate at nanomolar levels or lower. Getting the prefix wrong in a lab means being off by a factor of a thousand."},

{q:"Is molarity the same as percent by mass?",
 a:"No. Percent by mass is grams of solute per 100 grams of solution, which says nothing about how many molecules are there. Molarity counts moles per liter. Two solutions at the same percent can have very different molarities if the solutes have different molar masses."},

{p:"So molarity is a ratio, moles per liter. Every problem comes down to three quantities: moles, volume and concentration. Know two and you can find the third."},

{h:"Connecting the courses"},
{q:"Why do enzymes and receptors respond to concentration, not to total amount?",
 a:"Because binding depends on how often molecules bump into each other. A receptor on a cell only feels the molecules near it. If the solution is more crowded, the receptor gets bumped more often and is more likely to be occupied. That's why the Km of an enzyme and the binding strength of a drug are given as concentrations. Structure begets function, but concentration decides how often the function gets used."},
{q:"How do you make 500 milliliters of 0.2 M NaCl? NaCl is 58.5 grams per mole.",
 a:"First find the moles: 0.2 moles per liter times 0.5 liter is 0.1 mole. Then convert to grams: 0.1 mole times 58.5 grams per mole is 5.85 grams. Dissolve it in less than 500 milliliters of water, then bring the volume up to 500. Notice the volume has to be in liters. Using 500 instead of 0.5 gives an answer a thousand times too big."},
{q:"How does molarity connect to equilibrium constants from General Chemistry II?",
 a:"Equilibrium constants are written with concentrations in moles per liter, shown with square brackets. Brackets around a substance mean its molar concentration. When you see the brackets around H<sup>+</sup> in a pH problem, that's the molarity of hydrogen ions. pH is the negative log of that molarity. So pH 7 means the H<sup>+</sup> concentration is 10<sup>minus 7</sup> M, a tenth of a micromolar."},
{q:"Blood glucose is often reported as about 90 milligrams per deciliter when fasting. What is that in millimolar?",
 a:"A deciliter is a tenth of a liter, so 90 milligrams per deciliter is 900 milligrams per liter. Glucose is 180 milligrams per millimole. 900 divided by 180 is 5 millimoles per liter, or 5 mM. Converting units like this is just following the molar mass step by step."},

{q:"Inside your cells, potassium is about 140 mM and outside it's about 4 or 5 mM. Why does that difference in molarity matter?",
 a:"A difference in concentration across a membrane is stored energy, a gradient. Potassium tends to flow out, down its gradient, and that flow is a big part of why the inside of a cell is negative compared with the outside. Biology II calls it the resting membrane potential. The cell pays to keep the gradient with the sodium potassium pump, which uses ATP."},

{h:"Predicting new cases"},
{q:"A cell has a volume of about a picoliter, a trillionth of a liter. If a protein is present at 1 nanomolar, about how many copies are in the cell?",
 a:"Moles equal concentration times volume: 10<sup>minus 9</sup> moles per liter times 10<sup>minus 12</sup> liters is 10<sup>minus 21</sup> moles. Times Avogadro's number, about 6 × 10<sup>23</sup>, gives about 600 molecules. So low concentrations in a small cell can mean only hundreds of molecules. That's honest about something hard: at those numbers, random chance starts to matter in how a cell behaves."},
{q:"Water evaporates from a beaker of salt solution overnight. What happens to the moles of salt and the molarity?",
 a:"The moles of salt stay the same, because salt doesn't evaporate. The volume goes down, so the molarity goes up. Same number of salt particles, smaller room, more crowded. That's also what happens in your body when you're dehydrated: losing water raises the concentration of sodium in your blood."},
{q:"A patient's blood sodium falls from 140 mM to 125 mM after drinking a large amount of plain water quickly. Did they lose sodium?",
 a:"Not necessarily. The more likely story is that they added water, which spread the same sodium into a bigger volume. Concentration fell even though the amount of sodium barely changed. That's called hyponatremia, a low blood sodium concentration, and it can be dangerous because water moves into brain cells and swells them. The tempting wrong answer is to assume the sodium went somewhere. Always ask whether the moles changed or the volume changed."},
{q:"A drug works at 10 micromolar in a dish of cells. Does that mean a patient needs the same concentration in their blood?",
 a:"Not necessarily. In the body, drugs bind blood proteins, get broken down by the liver, and spread into tissues, so the concentration at the target can be very different from what's in a dish. Molarity in a dish is a useful starting point, not a dose. That's one reason drug development is hard."},

{h:"MCAT level"},
{mcat:{passage:"A student prepares a stock of glucose by dissolving 36 grams of glucose, molar mass 180 grams per mole, in water and bringing the final volume to 200 milliliters in a volumetric flask. A second student dissolves 36 grams of glucose directly into 200 milliliters of water in a beaker, giving a final volume slightly greater than 200 milliliters.",
 qs:[
 {q:"What is the molarity of the first student's solution?",
  choices:["A. 0.2 M","B. 1.0 M","C. 0.18 M","D. 5.0 M"],
  a:"B. 36 grams divided by 180 grams per mole is 0.2 mole. 0.2 mole divided by 0.2 liter is 1.0 M. A is the moles, not the molarity. D comes from dividing 1 by 0.2 instead of the moles by the volume."},
 {q:"How does the second student's solution compare?",
  choices:["A. Slightly more concentrated","B. Slightly less concentrated","C. Exactly the same","D. Twice as concentrated"],
  a:"B. Same moles, but the final volume is greater than 200 milliliters, so moles divided by liters is a little smaller. C is the trap many students choose because they think of molarity per liter of water. It's per liter of solution."},
 {q:"The first student pours 50 milliliters of the solution into a test tube. Which statement is correct?",
  choices:["A. The test tube is 0.25 M","B. The test tube contains 0.05 mole of glucose and is 1.0 M","C. The test tube contains 0.2 mole of glucose","D. Glucose is a sugar"],
  a:"B. Pouring out part of a solution doesn't change its concentration, so it's still 1.0 M. The moles are 1.0 moles per liter times 0.05 liter, which is 0.05 mole. A confuses amount with concentration. D is true but doesn't answer the question."},
 {q:"Discrete question. How many grams of KCl, molar mass about 74.5 grams per mole, are needed to make 250 milliliters of a 40 mM solution?",
  choices:[],
  a:"40 mM is 0.040 moles per liter. Times 0.25 liter gives 0.010 mole. Times 74.5 grams per mole gives about 0.745 grams. Convert millimolar to molar and milliliters to liters first, and the rest is multiplication."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what molarity means.",
 a:"Molarity tells you how crowded a liquid is with a dissolved substance: how many moles of it are in each liter of the finished solution. It's about crowdedness, not amount, so a cup poured from a bottle has the same molarity as the bottle. Cells care about concentration because molecules only react or bind when they bump into each other, and crowding decides how often that happens. You find it by dividing moles by liters. If you add water, the concentration drops, and if water evaporates, it rises, even though the amount of substance stays the same."},
{p:"<b>Notice what we did.</b> We kept asking whether the moles changed or the volume changed. Separating amount from concentration is the move that solves nearly every solution problem."}
]};
