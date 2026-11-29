window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q09 = {
title: "When hydrogen moves, why count the electrons?",
blocks: [
{p:"Biochemistry is full of hydrogens moving around. Dehydrogenases pull them off. NAD+ picks them up. Protons get pumped across membranes. Acids drop them into water. It's easy to treat every one of those as the same event, and that's exactly where students get lost. Some hydrogen moves carry energy and some carry none at all. The difference is the electrons. So when hydrogen moves, count the electrons. Here's why that habit matters so much."},

{h:"Fundamentals"},
{q:"What is a hydrogen atom made of?",
 a:"One proton and one electron. That's it. No neutron in ordinary hydrogen. So when a hydrogen moves, the only question is how many electrons came along with that proton."},
{q:"What three forms can a moving hydrogen take?",
 a:"A proton, H+, with zero electrons. A hydrogen atom, H, with one electron. A hydride, H minus, with two electrons. Same proton in all three. The difference is zero, one or two electrons riding along."},
{q:"Which of those forms carries energy in the redox sense?",
 a:"The ones with electrons: hydrogen atoms and hydrides. Energy in biology is electrons falling toward something that wants them more, and a bare proton has no electrons to fall. When an H+ moves, it's an acid and base event, not a redox event. That doesn't make protons useless. As we'll see, cells store energy in proton gradients. But a single H+ handed from one molecule to another moves no electrons."},
{q:"When hydrochloric acid dissolves in water, hydrogen moves from chlorine to water. Is anything oxidized?",
 a:"No. HCl hands H+ to water, making H<sub>3</sub>O+, and leaves both electrons behind on chloride. No electrons changed hands between the two molecules, so nothing was oxidized or reduced. It's a proton transfer. Students often see a hydrogen leave and call it oxidation. Counting the electrons stops that mistake."},

{q:"An enzyme called a dehydrogenase pulls hydrogen off its substrate. Is the substrate oxidized or reduced?",
 a:"Oxidized. At least one of those hydrogens leaves with electrons, usually as a hydride going to NAD+, so the substrate loses electrons. That's why nearly every dehydrogenase you meet in metabolism is paired with NAD+ or FAD. The name tells you hydrogen leaves. Counting the electrons tells you it's a redox step."},
{p:"So the proton is just the vehicle. What matters is the passengers. Let's look at the two carriers you'll meet in every pathway."},

{h:"Connecting the courses"},
{q:"NAD+ is reduced to NADH. Why is it written NADH + H+, and what form of hydrogen did NAD+ actually catch?",
 a:"NAD+ catches a hydride, one proton with two electrons. The molecule being oxidized gives up two hydrogens' worth: one goes to NAD+ as a hydride, and the other leaves into the water as a plain H+, with no electrons. So two electrons moved onto NAD+. That extra H+ is written separately because it didn't go onto the carrier. The common wrong answer is that NADH carries two hydrogens. It carries one extra hydrogen and two extra electrons."},
{q:"FAD is reduced to FADH<sub>2</sub>. How does that compare?",
 a:"FAD catches two hydrogen atoms, two protons and two electrons, so both hydrogens stay on the carrier. Electron count is the same as NADH: two. You see this in the Krebs cycle when succinate becomes fumarate, and in the first step of each round of beta oxidation. Both steps make a carbon to carbon double bond by removing a hydrogen from each of two neighboring carbons."},
{q:"In Organic Chemistry you used sodium borohydride to reduce a ketone to an alcohol. How is that like NADH?",
 a:"It's the same move. Sodium borohydride delivers a hydride to the electron poor carbonyl carbon, and the oxygen then picks up a proton. NADH does exactly that in the lactate dehydrogenase reaction: it delivers a hydride to the carbonyl carbon of pyruvate, and a proton is added to the oxygen, making lactate. Biology uses an enzyme and a carrier instead of a flask and a reagent, but the electrons move the same way."},
{q:"In the electron transport chain, protons are pumped across the inner membrane. Do they carry the energy from food?",
 a:"Not as electrons. The electrons from NADH and FADH<sub>2</sub> fall down the chain to oxygen, and the energy from that fall is used to push bare H+ across the membrane. Now the energy is stored in the gradient, more protons on one side than the other, plus a charge difference. ATP synthase lets them flow back and uses that flow. So the electrons pay, and the protons store. Two jobs, two different things moving."},
{q:"Alcohol dehydrogenase converts ethanol to acetaldehyde. Count the electrons.",
 a:"Ethanol loses two hydrogens: one from the carbon bearing the OH and one from the OH itself. The carbon hydrogen goes to NAD+ as a hydride, carrying two electrons. The OH hydrogen leaves as H+, carrying none. So ethanol is oxidized by two electrons, NAD+ is reduced by two electrons, and you get NADH + H+. That NADH is why heavy drinking shifts the liver's metabolism, since it changes the NAD+ to NADH balance."},

{h:"Predicting new cases"},
{q:"Carbonic anhydrase turns carbon dioxide and water into bicarbonate and H+. A hydrogen ends up as H+. Is this a redox reaction?",
 a:"No. Count the electrons and check the carbon: it's plus 4 in carbon dioxide and still plus 4 in bicarbonate. Water's oxygen and hydrogen rearrange, and a proton is released, but no electrons move between molecules. This reaction matters for blood pH and for carrying carbon dioxide in your blood, but it carries no fuel energy."},
{q:"Stomach acid is loaded with H+. Is it a source of energy?",
 a:"No. All those protons came with no electrons, so there's nothing to fall to oxygen. Your stomach actually spends ATP to pump H+ into the stomach, using a proton pump in the stomach lining. That's what drugs called proton pump inhibitors block to reduce acid. Lots of hydrogen, zero fuel."},
{q:"Food companies used to partially hydrogenate vegetable oils by adding hydrogen gas across double bonds. Is that oxidation or reduction, and what changed?",
 a:"Reduction. H<sub>2</sub> adds two hydrogen atoms, each with its electron, to the two carbons of a double bond, so the carbons gain electrons and the fat becomes more saturated and more solid. The partial process also turned some double bonds into trans fats, which raise heart disease risk. That's why US regulators moved to remove partially hydrogenated oils from food."},
{q:"A sprinting muscle turns pyruvate into lactate. Where did the electrons come from, and why bother?",
 a:"From NADH made earlier in glycolysis. NADH hands a hydride to pyruvate, so pyruvate is reduced to lactate and NADH is oxidized back to NAD+. That's the whole point: when oxygen can't keep up, NAD+ runs short, and glycolysis would stop. Dumping the electrons onto pyruvate frees NAD+ so glycolysis can keep making a little ATP."},

{h:"MCAT level"},
{mcat:{passage:"Three reactions occur in a cell. Reaction 1: malate + NAD+ → oxaloacetate + NADH + H+. Reaction 2: succinate + FAD → fumarate + FADH<sub>2</sub>. Reaction 3: CO<sub>2</sub> + H<sub>2</sub>O → HCO<sub>3</sub><sup>minus</sup> + H+. In each reaction, at least one hydrogen changes position.",
 qs:[
 {q:"Which reaction is not a redox reaction?",
  choices:["A. Reaction 1","B. Reaction 2","C. Reaction 3","D. All three are redox reactions"],
  a:"C. In reaction 3, carbon stays at plus 4 and a proton is released with no electrons, so nothing is oxidized or reduced. D tempts students who equate any hydrogen move with oxidation."},
 {q:"In reaction 1, what form of hydrogen does NAD+ accept?",
  choices:["A. A proton","B. A hydrogen atom","C. A hydride","D. Two hydrogen atoms"],
  a:"C. NAD+ accepts a hydride, one proton with two electrons. D describes FAD in reaction 2. A is wrong because a proton alone would carry no electrons and couldn't reduce NAD+."},
 {q:"Why is H+ written as a separate product in reaction 1?",
  choices:["A. Malate loses two hydrogens","B. NAD+ accepts only a hydride, so the second hydrogen leaves as a proton","C. The reaction occurs in the mitochondrial matrix","D. Oxaloacetate is an acid"],
  a:"B. NAD+ can take only one hydrogen, as a hydride, so the other leaves without electrons as H+. A is the trap: it's true that malate loses two hydrogens, but that doesn't explain why one appears on its own. C is true but irrelevant to how the equation is written."},
 {q:"Discrete question. Ethanol is oxidized to acetaldehyde, and acetaldehyde is then oxidized to acetate. Each step uses NAD+. How many electrons does one ethanol give up in total, and how many NADH are made?",
  choices:[],
  a:"Each step moves one hydride, two electrons, onto NAD+. Two steps means four electrons and two NADH. You can check with oxidation numbers: the carbon bearing the oxygen goes from minus 1 in ethanol to plus 1 in acetaldehyde to plus 3 in acetate, four electrons in all."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why you should count the electrons when hydrogen moves.",
 a:"A hydrogen can move as a bare proton with no electrons, as a hydrogen atom with one, or as a hydride with two. Only the forms with electrons carry the energy from food, because energy comes from electrons falling to something that wants them more. NAD+ catches a hydride and FAD catches two hydrogen atoms, so each carries two electrons toward oxygen. Bare protons, like in stomach acid or the ones pumped across a membrane, carry no electrons, though cells can store energy by piling them up on one side. So counting electrons tells you whether a hydrogen move is a redox event or just a proton changing places."},
{p:"<b>Notice what we did.</b> We stopped treating hydrogen as one thing and asked what it was made of. Breaking a familiar thing into its parts often shows you that two events that look the same are completely different."}
]};
