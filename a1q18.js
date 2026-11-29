window.LESSONS = window.LESSONS || {};
window.LESSONS.a1q18 = {
title: "Why is a carboxyl group negative in your blood?",
blocks: [
{p:"You've heard of lactic acid. But in your blood there's almost no lactic acid at all. There's lactate, the form that has given away its proton. The same goes for pyruvic acid, citric acid and the fatty acids: in your body they're pyruvate, citrate and fatty acid anions. Why do the names change? It comes down to one group, the carboxyl, and one comparison from General Chemistry."},

{h:"Fundamentals"},
{q:"What is a carboxyl group?",
 a:"A carbon double bonded to one oxygen and single bonded to a hydroxyl, written COOH. It's a carbonyl and a hydroxyl on the same carbon. It sits at one end of every amino acid and fatty acid."},
{q:"What does it mean to call a carboxyl group an acid?",
 a:"It can give away a proton, a bare H+ with no electrons. When hydrogen moves, count the electrons: the H+ leaves, the two electrons of the old O and H bond stay behind on the oxygen. So the group becomes COO with a negative charge, called a carboxylate."},
{q:"An alcohol also has an OH, but it doesn't give up its proton in your body. Why does the carboxyl?",
 a:"Look at what's left behind. When an alcohol loses its proton, the negative charge sits on one oxygen with nowhere to go. When a carboxyl loses its proton, the negative charge is shared between two oxygens by resonance. The more stable the leftover, the more easily the proton leaves. That's why carboxyl groups have pKa values around 2 to 5, while alcohols are around 16."},
{q:"Body pH is about 7.4. Carboxyl groups have pKa values around 2 to 5. So what form are they in?",
 a:"Deprotonated and negative. When the pH is above the pKa, the group is mostly deprotonated. Blood pH is well above, so the carboxyl has given its proton away. The tempting wrong answer is that a weak acid is mostly undissociated. That's true in vinegar, but not at blood pH."},
{q:"How lopsided is it? Take a carboxyl with a pKa of 4.4 at pH 7.4.",
 a:"The pH is three units above the pKa, so about a thousand carboxylates for every one carboxyl that still has its proton."},

{h:"Connecting the courses"},
{q:"In Biology I you learned that amino acids exist as zwitterions. What does that mean, and how do the two pKa values make it happen?",
 a:"A zwitterion has both a positive and a negative charge on the same molecule. An amino acid's carboxyl group has a pKa around 2, so at pH 7.4 it's negative. Its amino group has a pKa around 9, so at pH 7.4 it's positive. Both happen at once. The net charge is zero, but the molecule is very polar."},
{q:"Aspartate and glutamate carry carboxyl groups on their side chains. What do they do in a protein?",
 a:"They supply negative charges. They can form salt bridges with lysine or arginine, attract metal ions like calcium or magnesium. In sickle cell disease, a glutamate on the surface of hemoglobin is replaced by valine, which loses a negative, water loving side chain and adds an oily one."},
{q:"A fatty acid has a long oily tail and a carboxyl head. In the body, the head is negative. Why does that make fatty acids act a bit like soap?",
 a:"The charged carboxylate loves water, and the long tail avoids it. Molecules with both features line up at oil and water boundaries, with heads in the water and tails in the oil. Soap is fatty acid salts. In blood, free fatty acids don't float around alone. They ride on albumin, which has pockets for the tails."},
{q:"In the Krebs cycle, citrate, isocitrate, succinate and malate are all named as anions. What does that tell you about them inside mitochondria?",
 a:"They're carrying negative charges on their carboxyl groups. Citrate has three carboxyls, so it can carry up to three negative charges. Charged molecules can't cross membranes on their own, so cells use specific transporter proteins to move these metabolites in and out of mitochondria."},

{h:"Predicting new cases"},
{q:"In uncontrolled type 1 diabetes, the liver makes large amounts of acetoacetate and beta hydroxybutyrate, the ketone bodies. Why does the blood become acidic?",
 a:"Each ketone body is made with a carboxyl group, and at body pH that carboxyl gives up its proton. So every ketone body made adds one H+ to the blood. When the liver makes them faster than tissues can use them, the protons overwhelm the bicarbonate buffer and blood pH drops. That's diabetic ketoacidosis. The tempting wrong answer is that the ketone group causes the acid. It's the carboxyl."},
{q:"Aspirin is a weak acid. In the stomach, at a pH around 2, which form dominates, and does that help or hurt absorption?",
 a:"At pH 2, below aspirin's pKa, most aspirin keeps its proton and is neutral. Neutral molecules cross the oily membranes of the stomach lining more easily, so some aspirin is absorbed there. Most is still absorbed in the small intestine, with its enormous surface area. Inside the stomach lining cells, at a higher pH, aspirin loses its proton and gets trapped, which is one reason it can irritate the stomach."},
{q:"In an aspirin overdose, doctors may give sodium bicarbonate to make the urine more basic. Predict why that would help remove the drug.",
 a:"In basic urine, salicylate stays deprotonated and charged, so it can't cross back out of the kidney tubule into the blood. It's trapped in the urine and leaves the body. This is ion trapping again: a weak acid collects on the side where the pH is higher."},
{q:"Is it true everywhere that carboxyl groups are negative? Think of an active site where a carboxyl is buried next to another negative charge.",
 a:"No. A carboxyl buried in an oily region, or next to another negative charge, has a hard time holding a charge, so its pKa rises. Some enzymes use this to keep a carboxyl ready to donate a proton. The textbook pKa is for a group in water. The protein environment can shift it by several units."},
{q:"Lactate builds up in hard exercise. Using pKa reasoning, is it more accurate to say the muscle is full of lactic acid or full of lactate?",
 a:"Lactate. Lactic acid's pKa is near 3.9, far below the pH inside a cell, so it's almost entirely lactate. Where the extra protons in a fatigued muscle come from is more complicated than the old story, and physiologists still discuss it. But the form is lactate."},

{h:"MCAT level"},
{mcat:{passage:"A patient has taken too much aspirin. In the body, aspirin becomes salicylate, the conjugate base of salicylic acid, which has a pKa of about 3. Salicylate is filtered by the kidney into the tubule. Only the neutral, protonated form can cross the tubule wall back into the blood. Doctors give sodium bicarbonate to raise urine pH from about 6 to about 8, and salicylate removal in the urine increases. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does raising urine pH increase salicylate removal?",
  choices:["A. More salicylate stays charged in the urine and cannot cross back into the blood","B. Bicarbonate breaks salicylate apart","C. Higher pH increases kidney blood flow","D. Charged salicylate crosses membranes more easily"],
  a:"A. At higher pH, even more salicylate is deprotonated, so less of it is in the neutral form that crosses back. D is backward: charged forms cross poorly."},
 {q:"At urine pH 6, about what fraction of salicylate is in the neutral form?",
  choices:["A. About half","B. About 1 in 10","C. About 1 in 1,000","D. Almost all of it"],
  a:"C. The pH is three units above the pKa of 3, so the ratio is about a thousand deprotonated to one neutral. A would be true only at pH 3. D is the error of thinking a weak acid stays mostly undissociated."},
 {q:"Which statement is true but does not explain the effect of bicarbonate?",
  choices:["A. Salicylate is the conjugate base of a weak acid","B. Only the neutral form crosses the tubule wall","C. Aspirin blocks an enzyme that makes prostaglandins","D. Raising pH shifts the balance toward the charged form"],
  a:"C. That's true and is how aspirin relieves pain and inflammation, but it says nothing about why bicarbonate speeds removal. A, B and D together explain the ion trapping."},
 {q:"Discrete question. A carboxylic acid has a pKa of 4.8. At pH 7.8, what is the ratio of carboxylate to carboxylic acid? Show the reasoning.",
  choices:[],
  a:"About 1,000 to 1. Henderson Hasselbalch says pH minus pKa equals the log of base over acid. 7.8 minus 4.8 is 3, and 10 to the 3 is 1,000."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why a carboxyl group is negative in your blood.",
 a:"A carboxyl group gives up its proton easily, because the negative charge left behind spreads across two oxygens and becomes stable. Whether it has given its proton away depends on comparing the pH with its pKa. Carboxyl groups have pKa values around 2 to 5, and your blood is about 7.4, much higher, so nearly all of them have lost their proton and carry a negative charge. That also explains why ketone bodies can make blood acidic in uncontrolled diabetes, and how doctors trap aspirin in urine after an overdose."},
{p:"<b>Notice what we did.</b> We looked at what's left behind after the proton leaves, and asked how stable it is. Acid strength is a question about the leftover, and charge in your body is always a comparison between pH and pKa."}
]};
