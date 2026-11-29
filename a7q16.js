window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q16 = {
title: "What does cyanide do to a cell?",
blocks: [
{p:"Here's a puzzle from the emergency department. A person pulled from a house fire is struggling, confused, with a racing heart. Their blood is full of oxygen. A sample from a vein, which should be dark because the tissues took the oxygen out, is almost as bright red as arterial blood. So the oxygen is getting there. Why are the cells suffocating anyway? The answer is that the cells can't use the oxygen, and the reason is a tiny molecule, cyanide. Let's follow the electrons and see exactly where it jams the machine."},

{h:"Fundamentals"},
{q:"Where does cyanide act?",
 a:"On complex IV of the electron transport chain, also called cytochrome c oxidase, in the inner membrane of the mitochondrion. Complex IV is the last step, where electrons are finally handed to oxygen. Cyanide binds the iron in a heme group at the oxygen binding site, so oxygen can't take the electrons."},
{q:"Before we predict anything, remind yourself: what does oxygen do in the cell?",
 a:"Oxygen is the final electron acceptor. Electrons from food, carried by NADH and FADH2, step down the chain from carrier to carrier and end up on oxygen, which becomes water. Energy in biology is electrons falling toward something that wants them more, and oxygen wants them more than anything else in the chain."},
{q:"If complex IV is blocked, what happens to the electrons upstream?",
 a:"They have nowhere to go. Think of a line of people passing buckets, and the last person stops taking them. Every person upstream ends up holding a full bucket. The carriers in complexes I and III, and cytochrome c, all stay loaded with electrons. Where the analogy stops working: a carrier isn't a person choosing to stop. Once it's loaded, it chemically can't accept more electrons until it unloads."},
{q:"Why does that stop ATP production?",
 a:"Because electrons falling down the chain are what pay for pumping protons across the inner membrane. No electron flow, no pumping. The proton gradient runs down as ATP synthase uses it, and nothing rebuilds it. So mitochondrial ATP production collapses."},

{q:"Is cyanide a problem only for animals?",
 a:"No. Any cell that uses cytochrome c oxidase to hand electrons to oxygen is vulnerable, from yeast to people. Some plants, like cassava, store cyanide releasing compounds as a defense against being eaten, which is why cassava must be properly processed before people eat it. And some bacteria have alternative oxidases that resist cyanide. Is it true everywhere? The target is nearly universal, but the vulnerability varies."},
{p:"So the block is in one place. But everything upstream feels it. Let's trace that backward."},

{h:"Connecting the courses"},
{q:"What happens to the NADH to NAD+ ratio, and why does that matter for the Krebs cycle?",
 a:"NADH can't unload at complex I, because complex I has nowhere to send its electrons. So NADH piles up and NAD+ runs short. Several Krebs cycle enzymes need NAD+ to accept electrons, so the cycle slows almost to a stop. Beta oxidation stops too, for the same reason. The block at the end of the chain reaches all the way back to the fuels."},
{q:"Why does lactate rise, and why does that cause acidosis?",
 a:"Glycolysis still makes a little ATP without oxygen, but it needs NAD+ at one step. The cell regenerates NAD+ by handing NADH's electrons to pyruvate, making lactate. So lactate floods out. Producing lactate this way, with the ATP being used, leaves extra H+ behind, so the blood becomes acidic. That's lactic acidosis, and it's one of the signs doctors look for in cyanide poisoning."},
{q:"Now explain the bright red venous blood from the opening.",
 a:"Hemoglobin still picks up oxygen in the lungs and delivers it, but the tissues can't use it, because complex IV is blocked. So oxygen stays on hemoglobin, and venous blood stays oxygenated and bright. That's why a standard oxygen reading on a finger can look normal. The problem isn't oxygen delivery. It's oxygen use."},
{q:"Which organs fail first, and why there?",
 a:"The brain and the heart. Both use ATP at a high rate, depend almost entirely on mitochondria, and store very little fuel in a form that glycolysis alone could stretch. Structure begets function at the organ level too: tissues built around high oxidative capacity are the most vulnerable when oxidation stops."},

{h:"Predicting new cases"},
{q:"Compare cyanide with an uncoupler, like the old diet drug dinitrophenol, which lets protons leak back across the inner membrane. What happens to oxygen use in each?",
 a:"Opposite directions. Cyanide stops electron flow, so oxygen use falls. An uncoupler lets the proton gradient leak away, so the chain runs as fast as it can to try to rebuild it, and oxygen use rises. In both cases ATP production falls. Uncouplers release the energy as heat, which is why dinitrophenol can cause dangerously high body temperature. Same ATP problem, opposite oxygen picture."},
{q:"A drug blocks ATP synthase directly. Predict oxygen use.",
 a:"It falls, which surprises students. The proton gradient builds up because protons can't flow back through ATP synthase. Pumping against a steep gradient gets harder and harder, so electron flow slows, and oxygen use drops. That tight connection between ATP synthesis and oxygen use is called coupling. The tempting wrong answer is that oxygen use goes up because the cell is desperate for ATP."},
{q:"One treatment for cyanide poisoning is hydroxocobalamin, a form of vitamin B12. It binds cyanide tightly to form cyanocobalamin, which the kidneys excrete. Why does that rescue complex IV?",
 a:"Cyanide binding to complex IV is reversible. If something in the blood binds cyanide more tightly, it pulls cyanide off the enzyme, like a stronger magnet pulling a paper clip off a weaker one. Once cyanide leaves, electrons flow to oxygen again. An older approach uses nitrites, which turn some hemoglobin into methemoglobin, whose iron is in the ferric, Fe3+, state, which also grabs cyanide. Then thiosulfate helps the body convert cyanide to thiocyanate, which is excreted."},
{q:"Carbon monoxide is also present in house fires. It binds hemoglobin and also binds complex IV. Why are fire victims often harmed by both at once?",
 a:"Burning plastics, wool and other materials can release hydrogen cyanide, and incomplete burning makes carbon monoxide. Carbon monoxide cuts oxygen delivery by occupying hemoglobin, and both molecules interfere with oxygen use at complex IV. So the cells are attacked at delivery and at use. That's why fire victims are sometimes treated for both."},
{q:"Would giving extra oxygen alone rescue a cyanide poisoned cell?",
 a:"Not by itself. Oxygen is already arriving. The problem is that complex IV can't hand electrons to it. Extra oxygen is still given in practice, because it helps in other ways, especially when carbon monoxide is also present. But the core fix is removing cyanide from the enzyme. The tempting wrong answer is that more oxygen should overcome the block, as if cyanide were competing with oxygen only."},

{h:"MCAT level"},
{mcat:{passage:"Isolated mitochondria are given a fuel, ADP and phosphate, and oxygen use is recorded. Oxygen use is steady. Adding cyanide stops oxygen use. In a second sample, adding oligomycin, an ATP synthase inhibitor, slows oxygen use; then adding an uncoupler restores fast oxygen use. In a third sample, cyanide is added first and then the uncoupler, and oxygen use stays near zero. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why did the uncoupler restore oxygen use after oligomycin, but not after cyanide?",
  choices:["A. Oligomycin blocks proton flow, which the uncoupler bypasses; cyanide blocks electron flow, which the uncoupler cannot bypass","B. The uncoupler breaks down cyanide","C. Cyanide blocks ATP synthase","D. The uncoupler supplies electrons to oxygen"],
  a:"A. After oligomycin, the chain is held back only by a steep proton gradient; the uncoupler dissipates it, so electrons flow again. After cyanide, the final handoff to oxygen is blocked, so no amount of gradient relief helps. C confuses the two inhibitors. D is false: uncouplers carry protons, not electrons."},
 {q:"In the cyanide treated sample, what happens to cytochrome c?",
  choices:["A. It stays mostly reduced, holding electrons","B. It stays mostly oxidized","C. It is destroyed","D. It moves to the matrix"],
  a:"A. Cytochrome c hands electrons to complex IV. With complex IV blocked, it can't unload, so it stays reduced. B is the trap for students who think the block empties the chain. In fact the chain fills up behind the block."},
 {q:"A student says these results prove that cyanide kills by stopping ATP production. Which statement best supports that claim?",
  choices:["A. Cyanide stops oxygen use","B. Cyanide stops electron flow, which stops proton pumping, which stops ATP synthesis","C. Cyanide binds iron","D. Uncouplers increase oxygen use"],
  a:"B. It connects the observed block to ATP. A is true but doesn't answer the question: stopping oxygen use alone doesn't say why the cell dies. C is true but is about how cyanide binds, not its consequence. D is true but describes a different drug."},
 {q:"Discrete question. In complex IV, how many electrons does one O2 need to become water, and who loses those electrons just before oxygen catches them?",
  choices:[],
  a:"Four electrons, along with four protons, turn one O2 into two H2O. The electrons come from cytochrome c, one at a time, so cytochrome c is oxidized as oxygen is reduced. Complex IV collects all four before releasing water, which keeps dangerous partly reduced oxygen from escaping."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what cyanide does to a cell.",
 a:"Your cells make most of their energy by passing electrons from food down a chain of proteins to oxygen. Cyanide blocks the very last protein, the one that hands electrons to oxygen. Everything upstream backs up, the cell stops making most of its ATP, and it switches to a weak backup that produces lactic acid. Oxygen is still delivered by the blood, but the cells can't use it, so the brain and heart fail fast. Treatments work by grabbing cyanide so it lets go of that last protein."},
{p:"<b>Notice what we did.</b> We found the one blocked step and then traced the traffic jam both ways: forward to ATP and backward to NADH, the Krebs cycle and lactate. A single block makes sense once you follow the electrons to where they pile up."}
]};
