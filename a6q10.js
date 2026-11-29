window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q10 = {
title: "Why is the mitochondrion the right place to burn fuel?",
blocks: [
{p:"Glycolysis happens in the cytosol. But the rest of burning fuel, the Krebs cycle, beta oxidation of fat and the electron transport chain, happens inside the mitochondrion. Why not just do it all in the cytosol, where the glucose already is? Moving fuel into a separate room means extra transporters and extra steps. There has to be a payoff. Let's work out what it is, and it all comes down to one thing a membrane can do that open space can't."},

{h:"Fundamentals"},
{q:"What are the parts of a mitochondrion, from outside to inside?",
 a:"An outer membrane, then a narrow intermembrane space, then an inner membrane folded into ridges called cristae, and finally the matrix, the innermost room. The Krebs cycle and beta oxidation run in the matrix. The electron transport chain and ATP synthase sit in the inner membrane."},
{q:"How does the electron transport chain store energy?",
 a:"Electrons from NADH and FADH2 step down a chain of carriers toward oxygen. Energy in biology is electrons falling toward something that wants them more. At three of the steps, the energy released is used to pump protons, bare H<sup>+</sup>, out of the matrix across the inner membrane. Protons pile up outside the matrix, and that gradient is the stored energy."},
{q:"Here's the question you should be asking. Why does that need a membrane?",
 a:"Because a gradient only exists if something keeps the two sides apart. Pump protons into open cytosol and they'd just spread out and the energy would be lost. The inner membrane is very tight to protons, so they can only get back in through ATP synthase, and their flow turns it to make ATP. No sealed wall, no gradient, no ATP from oxygen. This idea is called chemiosmosis."},
{q:"Why are the cristae folded?",
 a:"Folding packs more inner membrane into the same space. More membrane means more room for electron transport chains and ATP synthases, so more ATP can be made per mitochondrion. Heart muscle, which never stops working, has mitochondria packed with cristae. Structure begets function."},
{q:"Why does it help to run the Krebs cycle in the matrix, right next to the inner membrane?",
 a:"The Krebs cycle and beta oxidation make NADH and FADH2 in the matrix, right beside the chain that uses them. The carriers don't have to cross any membrane to unload. FADH2 doesn't even leave: it stays bound to an enzyme, succinate dehydrogenase, that is itself part of the chain as complex II. Making the electrons next to where they're spent keeps the system efficient."},

{p:"So the mitochondrion is a sealed room that can hold a proton gradient, with fuel burning right next to the wall. Let's connect that to other courses."},

{h:"Connecting the courses"},
{q:"NADH made in glycolysis is in the cytosol, but the inner membrane won't let NADH through. How do its electrons get in?",
 a:"Through shuttles. When hydrogen moves, count the electrons. The shuttle doesn't move NADH. It moves its electrons. In the malate aspartate shuttle, NADH hands a hydride, two electrons with a proton, to a molecule that can cross, and NADH is remade inside, so the electrons enter at complex I. In the glycerol phosphate shuttle, the electrons end up on FAD and enter lower in the chain, at the level of ubiquinone, so they make less ATP. Which shuttle a tissue uses changes how much ATP cytosolic NADH is worth."},
{q:"Why does it make sense that beta oxidation is in the mitochondria while fatty acid synthesis is in the cytosol?",
 a:"Keeping building and burning in separate rooms prevents a futile cycle, where the cell would build and break down fat at the same time, wasting ATP. The door between them is controlled: when the cell is building fat, malonyl CoA blocks the carrier that brings fatty acids into the mitochondria. So the room's wall lets one molecule switch off a whole pathway."},
{q:"Is it true everywhere? Bacteria have no mitochondria. Where do they hold their proton gradient?",
 a:"Across their plasma membrane. The bacterium pumps protons out into the space around it, and protons flow back in through ATP synthase in the plasma membrane. That's a strong clue to where mitochondria came from: they descend from bacteria that were taken up by an ancestral cell long ago. The inner mitochondrial membrane plays the role of the bacterium's plasma membrane."},
{q:"A red blood cell has no mitochondria. Why is that a good design for a cell that carries oxygen?",
 a:"It doesn't use the oxygen it carries, since it can't run an electron transport chain. It makes ATP by glycolysis alone. So all the oxygen it picks up in the lungs gets delivered to tissues. And with no mitochondria, there's more room for hemoglobin."},
{q:"Why is it safer to keep the electron transport chain inside a room?",
 a:"Sometimes a single electron leaks off the chain early and lands on oxygen, making superoxide, a reactive molecule that can damage nearby proteins, lipids and DNA. The matrix has its own defense enzymes, such as a form of superoxide dismutase. Keeping this risky chemistry in one place, with its cleanup crew, helps limit the damage. It doesn't stop it completely, and leaked radicals still matter in disease."},

{h:"Predicting new cases"},
{q:"A chemical called 2,4 dinitrophenol carries protons across the inner membrane, bypassing ATP synthase. Predict what happens to ATP, oxygen use and body temperature.",
 a:"ATP production falls, because protons leak back without turning ATP synthase. Oxygen use rises, because the chain runs faster trying to keep up with the leak. The energy that would have made ATP is released as heat, so body temperature rises. It was once sold as a weight loss drug and caused deaths from overheating. A sealed wall matters, and a leaky one wastes fuel as heat."},
{q:"Brown fat, found in newborns and in smaller amounts in adults, has a protein called UCP1 that lets protons leak across the inner membrane on purpose. Why would a cell do that?",
 a:"To make heat. Brown fat burns fuel and lets the gradient leak, so the energy comes out as heat instead of ATP. That keeps newborns warm without shivering. It's the same physics as the toxic chemical, but controlled and used for a purpose."},
{q:"Cyanide blocks complex IV. Predict what happens to the proton gradient and to NADH in the matrix.",
 a:"Electrons can't reach oxygen, so the whole chain backs up. Protons stop being pumped, so the gradient runs down and ATP synthesis stops. NADH can't unload, so it piles up and NAD+ runs short, which slows the Krebs cycle and beta oxidation too. Cells shift toward glycolysis and lactate, which can't supply enough ATP for the brain and heart."},
{q:"Leber hereditary optic neuropathy is caused by mutations in mitochondrial DNA that affect complex I. Why might the optic nerve be hit hard?",
 a:"The optic nerve's neurons have long axons that need a lot of ATP to keep their ion gradients and signals going, and parts of those axons lack myelin early in their path. High demand with a weakened chain is a bad combination. The exact reasons some tissues are hit and others spared aren't fully understood."},

{h:"MCAT level"},
{mcat:{passage:"Isolated mitochondria are given a fuel and oxygen, and their oxygen use and ATP production are measured. Adding ADP increases oxygen use. Adding an inhibitor of ATP synthase then lowers oxygen use. Adding an uncoupler, which carries protons across the inner membrane, raises oxygen use even with the ATP synthase inhibitor present, but no ATP is made. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does blocking ATP synthase lower oxygen use?",
  choices:["A. Protons build up outside the matrix, and the steep gradient slows proton pumping","B. ATP synthase directly reduces oxygen","C. The inhibitor blocks complex IV","D. The fuel is used up"],
  a:"A. If protons can't flow back through ATP synthase, the gradient grows until pumping becomes too uphill, so the chain slows and oxygen use drops. B is false, since complex IV reduces oxygen. C isn't supported, because the uncoupler later restores oxygen use."},
 {q:"Why does the uncoupler restore oxygen use?",
  choices:["A. It lets protons back in, so the gradient no longer holds back the chain","B. It provides extra electrons","C. It activates ATP synthase","D. It increases the oxygen supply"],
  a:"A. By giving protons another path, the uncoupler drains the gradient, so the chain runs freely again. C is the trap many students pick, but the passage says no ATP is made."},
 {q:"A student says, \"Mitochondria have their own DNA.\" How does this relate to the results?",
  choices:["A. True, but it doesn't explain the effects of the inhibitor and uncoupler","B. False, because mitochondria have no DNA","C. It explains why the uncoupler works","D. False, because only plant mitochondria have DNA"],
  a:"A. Mitochondria do have their own DNA, a remnant of their bacterial ancestry. But the results are about the proton gradient across the inner membrane. True, but doesn't answer the question. B and D are false."},
 {q:"Discrete question. Cytosolic NADH is worth about 2.5 ATP if its electrons enter through the malate aspartate shuttle and about 1.5 through the glycerol phosphate shuttle. For the 2 NADH from one glucose in glycolysis, what's the difference in ATP?",
  choices:[],
  a:"About 2 ATP. Through the malate aspartate shuttle, 2 NADH times 2.5 is 5 ATP. Through the glycerol phosphate shuttle, 2 times 1.5 is 3 ATP. The difference is 2. The electrons enter lower in the chain through the glycerol phosphate shuttle, skipping complex I, so fewer protons are pumped. These values are common textbook estimates, not exact counts."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why the mitochondrion is the right place to burn fuel.",
 a:"Cells get most of their ATP by passing electrons from food down a chain of proteins to oxygen. That chain uses the energy to pump protons across a membrane, building up a gradient like water behind a dam. A gradient only holds if there's a sealed wall, and the mitochondrion's inner membrane is that wall. The fuel burning steps happen right next to it, so the electrons are handed straight to the chain. If the wall leaks, as with certain toxins, the energy comes out as heat instead of ATP."},
{p:"<b>Notice what we did.</b> We asked why the room matters, and the answer was that a gradient needs a wall. Whenever a process happens in a specific place, ask what that place has that open space doesn't."}
]};
