window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q14 = {
title: "What is pH?",
blocks: [
{p:"Your blood stays between a pH of about 7.35 and 7.45. Drift a few tenths outside that range and you can end up in the hospital. Meanwhile your stomach sits near pH 2 and you don't even notice. Ask most students what pH is and they'll say \"how acidic something is.\" True, but what is actually being measured? And why would a change of a few tenths matter so much? Let's take it apart."},

{h:"Fundamentals"},
{q:"What is the thing that pH actually measures?",
 a:"The concentration of hydrogen ions, H+, in a solution. A hydrogen ion is a hydrogen atom that has lost its one electron, so it's just a bare proton. When hydrogen moves, count the electrons: an H+ carries none. In water, a bare proton never floats around alone. It sticks to a water molecule and forms H<sub>3</sub>O+, called hydronium. Chemists write H+ as shorthand."},
{q:"Where do the H+ ions in pure water come from? Nothing acidic was added.",
 a:"From water itself. Every so often, one water molecule hands a proton to another, making one H<sub>3</sub>O+ and one OH minus, called hydroxide. It happens rarely, and the two quickly recombine. At 25 degrees Celsius, pure water has about 1 times 10 to the minus 7 moles per liter of H+, and the same amount of OH minus. Equal amounts means neutral."},
{q:"Why use a logarithm? Why not just report the H+ concentration?",
 a:"Because the numbers span a huge range and are awkward. Stomach acid might have about 0.01 moles per liter of H+, and blood about 0.00000004. pH turns those into simple numbers. pH is the negative log of the H+ concentration. So 1 times 10 to the minus 7 becomes pH 7. The minus sign in front is why a higher pH means less H+, which confuses almost everyone at first."},
{q:"How much more acidic is pH 5 than pH 7?",
 a:"One hundred times. Each pH unit is a factor of ten in H+ concentration. pH 6 has ten times the H+ of pH 7, and pH 5 has ten times more again. The tempting wrong answer is \"twice as acidic,\" because 5 and 7 look close. On a log scale, small numbers hide big changes."},
{p:"So now you can see why blood is fussy. A drop from 7.4 to 7.1 sounds tiny, but it's about double the H+ concentration. Why would a cell care that much? Let's connect it."},

{q:"Can pH ever go below 0 or above 14?",
 a:"Yes, for very concentrated strong acids or bases. The 0 to 14 range is the usual range for ordinary dilute solutions in water at 25 degrees Celsius, not a hard limit. Students often treat it as a fixed scale, like a ruler with ends."},

{h:"Connecting the courses"},
{q:"In General Chemistry you learned that H+ times OH minus always equals a constant in water, called Kw. What does that tell you about a solution at pH 3?",
 a:"At 25 degrees Celsius, Kw is 1 times 10 to the minus 14. If H+ is 1 times 10 to the minus 3, then OH minus must be 1 times 10 to the minus 11. Raise one and the other has to fall. Acid and base in water are two sides of the same balance, not two separate things."},
{q:"Why does a protein care about pH? It's not an acid, it's a protein.",
 a:"Because many of its amino acid side chains are acids or bases. Groups like the carboxyl on aspartate and glutamate, and the amino group on lysine, can gain or lose a proton depending on how much H+ is around. Gaining or losing a proton changes their charge. Those charges form ionic attractions and hydrogen bonds that hold the protein in its folded shape and help it bind its partners. Change the pH, change the charges, change the shape. Structure begets function, so the protein may stop working."},
{q:"Is neutral always pH 7?",
 a:"No, only at 25 degrees Celsius. Water splits into H+ and OH minus a little more at higher temperatures, so Kw gets larger. At body temperature, neutral water has a pH of about 6.8. It's still neutral, because H+ and OH minus are still equal. Neutral means equal amounts, not a particular number. This is a detail many textbooks skip."},
{q:"Different parts of the cell keep different pH values. The lysosome sits near pH 5, while the cytoplasm is near 7.2. Why would a cell bother?",
 a:"The lysosome is the cell's recycling center, full of enzymes that break down proteins, fats and nucleic acids. Those enzymes work best in acid. If one leaks into the cytoplasm, where the pH is near neutral, it works poorly, which protects the rest of the cell. The lysosome keeps its acid with a pump that uses ATP to move H+ inside. Keeping a gradient uphill always costs energy."},

{q:"A strong acid and a weak acid are made at the same concentration. Which has the lower pH?",
 a:"The strong acid. It gives up nearly all of its protons, while a weak acid gives up only a small fraction. pH counts the free H+ in solution, not the total amount of acid you added. How tightly an acid holds its proton is exactly what pKa describes."},

{h:"Predicting new cases"},
{q:"A student makes a solution of 1 times 10 to the minus 8 moles per liter of HCl and predicts its pH is 8. What's wrong?",
 a:"Adding acid can't make water basic. The student forgot that water itself already contributes 1 times 10 to the minus 7 moles per liter of H+. That's ten times more than the tiny amount of acid added. So the pH ends up just under 7, slightly acidic. The trap is treating the formula as if water weren't there. Very dilute solutions always need water's own H+ counted."},
{q:"Your stomach sits near pH 2. Why doesn't the stomach digest itself?",
 a:"The stomach lining is protected by a thick layer of mucus, and the cells underneath release bicarbonate, a base, into that layer. So the pH right next to the cells is close to neutral even while the stomach contents are very acidic. When that protection breaks down, as it can with the bacterium Helicobacter pylori or with heavy use of drugs like aspirin and ibuprofen, acid damages the lining and can cause an ulcer."},
{q:"A patient with uncontrolled type 1 diabetes has a blood pH of 7.1. Why might their enzymes and heart rhythm be in trouble?",
 a:"Without insulin, the body breaks down fat and the liver makes ketone bodies, which are acids. Their H+ lowers blood pH. At 7.1 there's about twice the normal H+, enough to change the charges on many proteins, including enzymes and the ion channels that control the heartbeat. This is diabetic ketoacidosis, a medical emergency."},
{q:"Is pH important in plants too?",
 a:"Yes. Plant cells pump H+ out across their membrane into the cell wall space. That gradient powers the uptake of nutrients, much as the proton gradient in a mitochondrion powers ATP synthase. Many plants also grow poorly when soil pH is off, partly because pH changes the charges on soil minerals and so changes which nutrients the roots can take up."},

{h:"MCAT level"},
{mcat:{passage:"An enzyme from the stomach and an enzyme from the small intestine are each tested for activity across a range of pH values. The stomach enzyme shows highest activity near pH 2 and little activity above pH 5. The intestinal enzyme shows highest activity near pH 8 and little activity below pH 6. When each enzyme is returned to its best pH after a brief exposure to the wrong pH, the stomach enzyme recovers most of its activity, while the intestinal enzyme recovers only part of its activity. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the best explanation for why each enzyme works best at a different pH?",
  choices:["A. Each enzyme has a different amino acid sequence, so its active site charges are set correctly at a different H+ concentration","B. Enzymes in the stomach are larger","C. Each enzyme changes the pH of its solution","D. pH changes the ΔG of the reaction each enzyme catalyzes"],
  a:"A. Ionizable side chains gain or lose protons depending on pH, and each enzyme needs its side chains in the right charge state to fold and bind substrate. B is irrelevant. C is wrong: enzymes don't set the pH. D is the trap: pH can affect a reaction's chemistry, but the enzyme effect here is about the enzyme's charges and shape, and enzymes never change ΔG anyway."},
 {q:"How many times higher is the H+ concentration at the stomach enzyme's best pH than at the intestinal enzyme's best pH?",
  choices:["A. 4 times","B. 6 times","C. 1,000 times","D. 1,000,000 times"],
  a:"D. The difference is 6 pH units, and each unit is a factor of ten, so 10 to the 6th, a million. A comes from dividing 8 by 2, and B comes from subtracting. Both forget that pH is a log scale."},
 {q:"What does the partial recovery of the intestinal enzyme most likely show?",
  choices:["A. The intestinal enzyme was broken into amino acids","B. Some of the intestinal enzyme molecules unfolded and did not refold correctly","C. The stomach enzyme is more active overall","D. Low pH increases the intestinal enzyme's Vmax"],
  a:"B. Changing pH changes charges, which can unfold a protein. Some proteins refold when conditions return, and some don't. A is too extreme for a brief exposure. C is true from the passage but doesn't answer the question, which is about the intestinal enzyme's recovery. D contradicts the passage."},
 {q:"Discrete question. A solution has an OH minus concentration of 1 times 10 to the minus 4 moles per liter at 25 degrees Celsius. What is its pH?",
  choices:[],
  a:"pH 10. Since H+ times OH minus equals 1 times 10 to the minus 14, H+ is 1 times 10 to the minus 10. The negative log gives 10. A shortcut: pH plus pOH equals 14 at 25 degrees Celsius, and the pOH here is 4. The common mistake is to answer 4, which is the pOH, not the pH."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what pH is.",
 a:"pH tells you how many hydrogen ions, which are bare protons, are floating around in a solution. It's on a log scale, so each step of one is a tenfold change, and lower numbers mean more hydrogen ions and more acid. Pure water at room temperature sits at 7, where acid and base are balanced. Your proteins have parts that pick up or drop protons depending on pH, and that changes their shape. That's why your blood has to stay between about 7.35 and 7.45, since even small shifts change how your proteins work."},
{p:"<b>Notice what we did.</b> We asked what the number is actually counting, and then why a protein would care. Whenever a formula feels abstract, ask what it's measuring and what that thing does to a molecule's structure."}
]};
