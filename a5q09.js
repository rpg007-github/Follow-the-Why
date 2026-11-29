window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q09 = {
title: "Lock and key or hand and glove: which is closer to the truth?",
blocks: [
{p:"You've probably heard that an enzyme fits its substrate like a key fits a lock. It's a good picture for one thing: specificity. But think about what a lock does. It holds the key exactly as it is. If an enzyme held its substrate perfectly, in exactly its starting shape, why would anything happen? A perfect fit might actually be the worst thing for catalysis. So which picture is closer to the truth, and why does it matter?"},

{h:"Fundamentals"},
{q:"What does the lock and key model say?",
 a:"It says the enzyme's active site has a rigid shape that exactly matches the substrate, the way a lock's shape matches one key. It was proposed in the 1890s by Emil Fischer. It explains specificity well: the wrong molecule doesn't fit, so the enzyme ignores it."},
{q:"What does the hand and glove model, called induced fit, add?",
 a:"It says the active site is flexible. When the substrate binds, the enzyme changes shape and wraps more snugly around it, the way a glove shapes itself around your hand. Daniel Koshland proposed this in the 1950s. It fits what we now see in structures: many enzymes are in one shape without substrate and a different, closed shape with it."},
{q:"Why might a perfect lock and key fit be bad for catalysis?",
 a:"If the enzyme fits the substrate perfectly, binding is very favorable, and the substrate sits in a deep, comfortable energy well. To react, it has to climb from there to the transition state, and a deeper well means a taller climb. What the enzyme should fit best is the transition state, the awkward, high energy arrangement on the way to products. That lowers the hill."},
{q:"What does \"fit the transition state\" mean in plain words?",
 a:"Think of a metal rod held between magnets that pull it toward a bent shape. The rod is the substrate, and the bent shape is the transition state. The magnets are the enzyme. By pulling toward the bent shape, the enzyme makes that awkward form easier to reach. Where the analogy stops working: real enzymes don't just pull. They also donate and accept protons, position water and sometimes form temporary bonds."},

{p:"So both pictures capture part of the truth. Lock and key explains specificity. Hand and glove explains how real enzymes move. And the deeper idea is that the best fit is to the transition state."},

{h:"Connecting the courses"},
{q:"Which noncovalent interactions from General Chemistry make an enzyme grip its substrate?",
 a:"Hydrogen bonds, ionic interactions, van der Waals contacts and the hydrophobic effect. Each is weak, but an active site arranges many of them in exactly the right places. That's why the fit matters so much: van der Waals contacts only help when atoms are very close, and hydrogen bonds need the right angle. Move a group by a fraction of a nanometer and you lose the grip."},
{q:"Hexokinase adds a phosphate from ATP to glucose. When glucose binds, the enzyme's two halves close like a jaw. Why is that closing important?",
 a:"It brings ATP and glucose together and pushes water out of the active site. If water were there, the enzyme might hand ATP's phosphate to water instead of glucose, which would just waste ATP. Closing around glucose makes sure the phosphate goes to the right partner. That's induced fit doing a job a rigid lock couldn't."},
{q:"From Organic Chemistry, how does stereochemistry fit into enzyme specificity?",
 a:"Enzymes are chiral, because they're built from L amino acids, so their active sites are chiral too. A chiral pocket can tell mirror images apart, the way a right glove fits a right hand and not a left. That's why many enzymes work on only one enantiomer, and why drugs that are mirror images of each other can have very different effects."},
{q:"There's a third model, called conformational selection. How is it different from induced fit?",
 a:"In induced fit, binding causes the shape change. In conformational selection, the enzyme is already flickering between shapes on its own, and the substrate binds to and stabilizes the shape that fits it best. Many enzymes probably use some of both. This is an honest area of ongoing study, and for many enzymes it's hard to tell which happens first."},

{q:"Where does the hand and glove analogy stop working?",
 a:"A glove is passive; it only changes shape because your hand pushes it. An enzyme's shape change is driven by the energy of binding and often has a purpose of its own, such as closing to exclude water or moving a catalytic group into place. And a glove fits your hand, while an enzyme fits best to the transition state, a shape the substrate only passes through. So the analogy captures flexibility but not catalysis."},

{h:"Predicting new cases"},
{q:"A chemist designs a drug that looks like an enzyme's transition state rather than its substrate. Predict how tightly it binds compared with the substrate.",
 a:"Much more tightly, because the active site is built to fit the transition state best. These drugs are called transition state analogs, and they make powerful inhibitors. Several HIV protease inhibitors were designed this way, mimicking the transition state of peptide bond cleavage. Because the drug can't actually react, it sits in the site and blocks it."},
{q:"An enzyme is mutated so its active site becomes completely rigid. It still binds the substrate. Predict what happens to its activity.",
 a:"Activity would likely drop, even though binding is fine. Many enzymes need to move: to close around the substrate, to shift groups into position for each step, and to open and release the product. A rigid enzyme can't do those motions. This is a good reminder that binding and catalysis are different things."},
{q:"Why does an allosteric activator, binding far from the active site, change how well an enzyme works?",
 a:"Because the protein is flexible. Binding at one place shifts the shape of the whole protein, including the active site. In a lock and key world, a molecule binding on the far side couldn't affect the keyhole. Allostery only makes sense if enzymes change shape, so it's strong evidence for the hand and glove picture."},
{q:"Is induced fit true everywhere?",
 a:"It's common but not universal. Some enzymes change shape very little when they bind substrate, so the lock and key picture works fairly well for them. Others change dramatically, like hexokinase. And ribozymes, enzymes made of RNA, also change shape on binding. So the honest answer is: every enzyme flexes some, and the amount varies from enzyme to enzyme."},

{q:"Oseltamivir, sold as Tamiflu, was designed to resemble the transition state of the influenza enzyme neuraminidase. Predict what it does to the virus.",
 a:"Neuraminidase helps new virus particles leave an infected cell by cutting sugars that hold them on. A tight binding transition state mimic blocks it, so new viruses stay stuck to the cell surface and spread less well. This is the transition state idea used as a drug design strategy."},

{h:"MCAT level"},
{mcat:{passage:"Researchers study an enzyme that exists in an open shape without substrate and a closed shape with substrate. They test three molecules. Molecule S is the natural substrate. Molecule T is a stable compound shaped like the transition state. Molecule P is the product. T binds about a thousand times more tightly than S. P binds weakly. When the enzyme is locked in its open shape by a chemical crosslink, S still binds but no product forms. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does T bind much more tightly than S?",
  choices:["A. T is a larger molecule","B. The active site is shaped to complement the transition state best","C. T forms a covalent bond with the enzyme","D. S is the natural substrate"],
  a:"B. Enzymes bind the transition state more tightly than the substrate, so a stable mimic of it binds tightly. A doesn't follow from the passage. C is not stated, and tight binding doesn't require a covalent bond. D is the trap: true, but it doesn't explain why T binds better."},
 {q:"Why does locking the enzyme open stop catalysis even though S binds?",
  choices:["A. The enzyme must close around the substrate to position groups and exclude water","B. The open enzyme is denatured","C. Substrate binding requires the closed shape","D. Crosslinks break peptide bonds"],
  a:"A. The closing motion is part of catalysis. C is wrong because the passage says S still binds. B is wrong because a protein locked in its normal open shape isn't unfolded. D is wrong because crosslinks add bonds, not break peptide bonds."},
 {q:"Why is it useful that P binds weakly?",
  choices:["A. So the product leaves and the enzyme is free for another round","B. So the reaction equilibrium shifts","C. Because the product is smaller","D. So the enzyme can make more substrate"],
  a:"A. If the product stuck tightly, it would block the enzyme. B is wrong because enzymes never change equilibrium. C is a guess not supported by the passage. D reverses the reaction's purpose."},
 {q:"Discrete question. An enzyme binds its substrate with an energy of minus 20 kJ per mole and the transition state with an energy of minus 50 kJ per mole. By how much does the enzyme lower the activation energy compared with the uncatalyzed reaction, in this simple model?",
  choices:[],
  a:"By 30 kJ per mole. The substrate sits 20 kJ lower when bound, but the transition state sits 50 kJ lower. The climb from bound substrate to bound transition state is shorter by the difference, 50 minus 20, or 30. If the enzyme bound the substrate as tightly as the transition state, the difference would be zero and nothing would be gained. That's why a perfect fit to the substrate doesn't help. These are teaching numbers."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, whether lock and key or hand and glove better describes enzymes.",
 a:"Lock and key explains why enzymes are picky: only molecules of the right shape fit. But real enzymes are flexible, so hand and glove is closer: the enzyme changes shape and wraps around its substrate. Even better, the enzyme fits best not to the starting molecule but to the awkward shape it passes through as it reacts. By holding that awkward shape, the enzyme makes the reaction happen much faster. Drugs that mimic that awkward shape, like some HIV medicines, make some of the strongest inhibitors."},
{p:"<b>Notice what we did.</b> We asked what each model predicts and found one case each couldn't explain. When two models compete, test both on the same case, and keep the parts of each that survive."}
]};
