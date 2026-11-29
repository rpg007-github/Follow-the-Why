window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q19 = {
title: "What do NADH and FADH2 actually carry?",
blocks: [
{p:"Every metabolism diagram is full of NAD+ turning into NADH and FAD turning into FADH2. Most students learn them as tokens to count: so many NADH from glycolysis, so many from the Krebs cycle. But what is actually moving when NAD+ becomes NADH? It looks like a hydrogen was added. Is the energy in the hydrogen? Not quite. When hydrogen moves, count the electrons, and the whole picture changes."},

{h:"Fundamentals"},
{q:"What are NAD+ and FAD, in plain words?",
 a:"They're electron carriers, small molecules that pick up electrons in one reaction and drop them off in another. Their formal name is coenzymes. NAD+ is made from niacin, vitamin B3. FAD is made from riboflavin, vitamin B2. So two of your B vitamins are really parts of the machinery that moves electrons from food toward oxygen."},
{q:"When NAD+ becomes NADH, what exactly is added?",
 a:"A hydride, which is one proton with two electrons. The food molecule gives up two hydrogens' worth: two protons and two electrons. NAD+ takes the hydride, meaning two electrons and one proton. The other proton goes into solution as a plain H+, with no electrons. That's why you see NADH plus H+ written. The energy rides with the electrons, not the bare proton."},
{q:"And when FAD becomes FADH2?",
 a:"FAD picks up two full hydrogen atoms, each one a proton plus one electron. So it also gains two electrons in total, plus two protons. Same number of electrons as NADH, carried a different way."},
{q:"In each case, who lost the electrons and who caught them?",
 a:"The food molecule lost them, so it was oxidized. NAD+ or FAD caught them, so it was reduced. Remember from General Chemistry: oxidation is losing electrons, reduction is gaining them. One can't happen without the other. The electrons from your food are now sitting on a carrier, on their way to oxygen."},

{p:"So NADH and FADH2 both carry two electrons. Here's the question you should be asking: if they carry the same number, why are they worth different amounts of ATP?"},

{h:"Connecting the courses"},
{q:"Why do electrons on NADH carry more usable energy than electrons on FADH2?",
 a:"Because the electrons sit at different heights. Energy in biology is electrons falling toward something that wants them more. NADH holds its electrons loosely; it has a very negative reduction potential, about minus 0.32 volts. FADH2 in enzymes holds its electrons a bit more tightly. So electrons from NADH start higher up the hill and have farther to fall to oxygen. That's why NADH enters the chain at complex I, and FADH2 enters at complex II, below it."},
{q:"How much free energy is released when NADH's electrons fall all the way to oxygen?",
 a:"About 220 kJ/mol. From General Chemistry II, ΔG equals minus nFΔE. Here n is 2 electrons, F is about 96.5 kJ per volt per mole, and ΔE is about 1.14 volts, from minus 0.32 up to plus 0.82 for oxygen. Two times 96.5 times 1.14 is about 220. That's enough to make several ATP, and the electron transport chain catches it in steps."},
{q:"FAD is usually stuck tightly to its enzyme, while NAD+ floats freely. Why might that be useful?",
 a:"Free NADH can travel from one enzyme to another and carry electrons around the cell. FAD bound tightly into enzymes, like succinate dehydrogenase, which is complex II, can hand electrons directly into the chain without leaving. FAD can also take or give one electron at a time, which helps it pass electrons to carriers like iron sulfur clusters and ubiquinone that work one electron at a time. Structure begets function."},
{q:"There's also NADPH, which differs from NADH by one extra phosphate. Why have two versions?",
 a:"To keep two jobs separate. NADH mostly carries electrons downhill to the electron transport chain to make ATP. NADPH carries electrons for building things, like fatty acids and cholesterol, and for antioxidant defense. The extra phosphate lets enzymes tell them apart. The cell keeps NAD+ mostly oxidized, ready to grab electrons, and NADPH mostly reduced, ready to give them. Two pools, two purposes."},

{q:"Why must NADH be turned back into NAD+?",
 a:"Because the cell has only a limited pool. If every NAD+ becomes NADH and nothing takes the electrons away, there's no carrier left to catch the next pair, and glycolysis and the Krebs cycle stall. The electron transport chain normally regenerates NAD+ by passing NADH's electrons to oxygen. Without oxygen, cells make lactate to give the electrons back to pyruvate and free up NAD+."},

{h:"Predicting new cases"},
{q:"NADH made in the cytoplasm during glycolysis can't cross the inner mitochondrial membrane. How do its electrons get in?",
 a:"Shuttles pass the electrons, not the NADH. In the malate aspartate shuttle, the electrons are handed to a molecule that can cross, then given back to NAD+ inside the matrix. In the glycerol phosphate shuttle, the electrons are passed to FAD on the outer face of the inner membrane. That route enters the chain lower down, so it gives less ATP. The electrons are the cargo, and the carrier can change."},
{q:"Pellagra is caused by a lack of niacin. Its classic signs are dermatitis, diarrhea and dementia. Using what NAD+ does, why would so many tissues be affected?",
 a:"Without niacin, cells can't make enough NAD+. Then glycolysis, the Krebs cycle and the electron transport chain all slow, because they need NAD+ to catch electrons. Tissues that use lots of energy or divide quickly, like skin, the gut lining and the brain, feel the shortage first. It's a disease of a missing electron carrier."},
{q:"In G6PD deficiency, red blood cells make less NADPH. Why can certain drugs or foods, like fava beans, cause these cells to break apart?",
 a:"Red blood cells rely on NADPH to keep glutathione in its reduced form, and reduced glutathione neutralizes damaging oxidants. With little NADPH, oxidants build up when the cell is stressed, they damage hemoglobin and the membrane, and the cells burst. Red blood cells have no mitochondria and no other good source of NADPH, which is why they're the cells that suffer."},
{q:"In the lab, you can follow some enzyme reactions by watching light absorbed at 340 nanometers. Why does that work for reactions using NAD+?",
 a:"NADH absorbs light at 340 nanometers, and NAD+ barely does. So as NAD+ catches electrons and becomes NADH, absorbance at 340 rises. As NADH gives its electrons away, it falls. You're literally watching electrons move by watching the carrier change color in the ultraviolet."},

{q:"Alcohol is broken down in the liver by enzymes that make NADH. Predict what a heavy load of alcohol does to the liver's NADH to NAD+ ratio, and one consequence.",
 a:"The ratio rises: lots of NADH, little NAD+. Reactions that need NAD+, like making glucose from lactate, slow down, and fat breakdown slows too, while fat building is favored. That's one reason heavy drinking can cause low blood sugar and a fatty liver. One shift in an electron carrier ripples through the whole of metabolism."},

{h:"MCAT level"},
{mcat:{passage:"A researcher measures the oxidation of two substrates by isolated mitochondria. Substrate 1 is oxidized by an enzyme that uses NAD+. Substrate 2 is oxidized by an enzyme with tightly bound FAD that is part of the inner membrane. The standard reduction potential of NAD+/NADH is about minus 0.32 V, the bound FAD of complex II is near 0 V, and O<sub>2</sub>/H<sub>2</sub>O is about plus 0.82 V. Mitochondria given Substrate 1 make more ATP per oxygen consumed than those given Substrate 2. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why do mitochondria given Substrate 1 make more ATP per oxygen?",
  choices:["A. NADH carries more electrons than FADH2","B. Electrons from NADH start at a more negative potential and pass through more proton pumping steps","C. Substrate 1 contains more carbon","D. Oxygen is the final electron acceptor"],
  a:"B. Both carriers deliver two electrons, so A is the common misconception. NADH electrons start higher and pass through complex I, an extra proton pump. D is the trap: true for both substrates, so it can't explain the difference. C isn't supported by the passage."},
 {q:"When Substrate 1 is oxidized, what is transferred to NAD+?",
  choices:["A. A proton","B. Two protons and no electrons","C. A hydride, one proton with two electrons","D. One electron only"],
  a:"C. NAD+ accepts a hydride. The second proton is released to solution. A proton alone carries no electrons, so it couldn't reduce NAD+."},
 {q:"Which molecule is oxidized as Substrate 2 is used?",
  choices:["A. Substrate 2","B. FAD","C. Oxygen","D. Water"],
  a:"A. Substrate 2 gives up electrons to FAD, so Substrate 2 is oxidized and FAD is reduced. C is wrong because oxygen is reduced to water at the end of the chain."},
 {q:"Discrete question. Using ΔG equals minus nFΔE, with F about 96.5 kJ per volt per mole, estimate the free energy released when two electrons fall from the bound FAD of complex II, near 0 V, to oxygen at plus 0.82 V.",
  choices:[],
  a:"About minus 158 kJ/mol. ΔE is 0.82 minus 0, or 0.82 V. Then minus 2 times 96.5 times 0.82 is about minus 158 kJ/mol. That's less than the roughly 220 kJ/mol from NADH, which fits the lower ATP yield."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what NADH and FADH2 carry.",
 a:"NADH and FADH2 carry electrons that your cells pull off food. Each one carries two electrons, along with protons, but the energy rides with the electrons. They deliver those electrons to the electron transport chain in your mitochondria, where the electrons fall step by step toward oxygen and the energy is used to make ATP. Electrons from NADH start higher up and fall farther, so NADH is worth more ATP than FADH2. Both carriers are built from B vitamins, which is why a lack of niacin or riboflavin can make you sick."},
{p:"<b>Notice what we did.</b> When we saw a hydrogen move, we counted the electrons. That one habit turned NADH and FADH2 from tokens to memorize into electrons at two different heights on the same hill."}
]};
