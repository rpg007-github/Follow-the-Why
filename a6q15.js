window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q15 = {
title: "What does a peroxisome do?",
blocks: [
{p:"Hydrogen peroxide is the stuff in the brown bottle you once poured on a scraped knee, and it fizzed. It damages proteins, lipids and DNA. So here's a strange fact: one of your organelles makes hydrogen peroxide on purpose, all day long. Why would a cell deliberately make a toxic chemical? And why put that job in its own little room? Let's work it out, and we'll follow the electrons the whole way."},

{h:"Fundamentals"},
{q:"What is a peroxisome, in plain words?",
 a:"A small organelle wrapped in a single membrane, packed with enzymes that carry out oxidation reactions. Many of those reactions make hydrogen peroxide, H<sub>2</sub>O<sub>2</sub>, which is where the name comes from. Peroxisomes also hold an enzyme that destroys the peroxide right away. A common mistake is to lump them in with lysosomes because they look similar under a microscope. They do very different jobs."},
{q:"What does the enzyme catalase do?",
 a:"It breaks hydrogen peroxide down: two H<sub>2</sub>O<sub>2</sub> become two water molecules and one O<sub>2</sub>. It's one of the fastest enzymes known. The fizz on a cut is catalase from your tissue releasing oxygen gas. So the peroxisome makes peroxide and destroys it in the same room."},
{q:"Which fats does the peroxisome break down?",
 a:"Very long chain fatty acids, those with more than about 22 carbons. Mitochondria handle the ordinary length fatty acids your body burns most of the time. The peroxisome shortens the very long ones by beta oxidation, two carbons at a time, until they're short enough to finish in the mitochondria. Peroxisomes also help break down some branched fatty acids."},
{q:"Does the peroxisome only break things down?",
 a:"No. It also builds things. In animals it starts the synthesis of plasmalogens, special phospholipids that are abundant in the myelin around nerve axons and in heart muscle. And in the liver, it helps make bile acids from cholesterol. So it's both a demolition crew and a construction crew for certain lipids."},

{p:"Okay, so now the real puzzle. Mitochondria do beta oxidation too. Why does the cell need a second place for it, and why does that second place make peroxide?"},

{q:"Are peroxisomes found in every cell?",
 a:"Nearly all eukaryotic cells have them, but the number varies with the job. Liver and kidney cells have many, which fits their roles in handling fats and toxins. Mature red blood cells have none, since they lose their organelles. Bacteria have none either."},

{h:"Connecting the courses"},
{q:"In the mitochondrion, the first step of beta oxidation hands electrons to FAD, which passes them into the electron transport chain. In the peroxisome, the first step hands electrons from FADH<sub>2</sub> straight to O<sub>2</sub>. Follow the electrons. What's the result?",
 a:"The fatty acid loses two electrons, carried with two hydrogens to FAD, making FADH<sub>2</sub>. In the peroxisome, FADH<sub>2</sub> gives those two electrons, with two hydrogens, straight to O<sub>2</sub>, which becomes H<sub>2</sub>O<sub>2</sub>. Oxygen caught only two electrons, not the four it needs to become water. And because the electrons fell to oxygen without passing through any proton pumps, the energy is released as heat instead of being saved as ATP. Energy in biology is electrons falling toward something that wants them more, and here the fall isn't harnessed."},
{q:"So is the peroxisome a worse place to burn fat?",
 a:"For making ATP, yes, the first step makes none. But that isn't its job. Its job is to handle fatty acids the mitochondria can't take in efficiently, like the very long ones, and cut them down to size. The NADH made in later steps and the shortened pieces can still feed mitochondria. So it's a specialist, not a competitor."},
{q:"Why keep these reactions in their own membrane bound room?",
 a:"Because they make a reactive chemical. Putting the peroxide producing enzymes and catalase together in one compartment means the peroxide is destroyed close to where it's made, before it can wander through the cytosol damaging things. It's the same logic as a lab hood: keep the dangerous step contained."},
{q:"How do proteins get into a peroxisome?",
 a:"Most peroxisomal proteins are made on free ribosomes in the cytosol, not on the rough ER. They carry a short targeting signal, often three amino acids at their very end, that import proteins recognize. Unusually, peroxisomes can import proteins that are already folded. That's very different from the ER, where proteins are threaded in as unfolded chains while they're being made. Peroxisomes can also grow and divide, and new ones can form from membrane that comes from the ER."},

{q:"In the liver, peroxisomes help make bile acids from cholesterol. Why is that a sensible place for it?",
 a:"The liver is where bile is made, so it makes sense for the cells there to carry the enzymes. Bile acids are amphipathic, with a polar face and a nonpolar face, which lets them break dietary fat into small droplets in the gut. Water always wins: bile acids give fat a way to be surrounded by water. This is one of several organelles involved in that pathway, not the only one."},

{h:"Predicting new cases"},
{q:"In X linked adrenoleukodystrophy, a membrane transporter that brings very long chain fatty acids into the peroxisome is defective. Predict what builds up and which tissues suffer.",
 a:"Very long chain fatty acids build up in the blood and tissues because they can't get in to be shortened. The brain's white matter, which is rich in myelin, and the adrenal glands are especially affected, which is where the disease gets its name. Notice the pattern from lysosomes repeating: a missing door causes buildup just as surely as a missing enzyme."},
{q:"In Zellweger syndrome, peroxisomes can't import their enzymes at all. Would you predict a narrow problem or a broad one?",
 a:"A broad one. Every peroxisomal job fails at once: very long chain fatty acids pile up, plasmalogens aren't made and bile acid synthesis is disrupted. The brain, liver and kidneys are all affected, and the disease is severe from birth. Compare this with a single enzyme defect, which causes one substance to accumulate. Lose the import machinery and you lose the whole organelle's function."},
{q:"Seeds that store oil, like sunflower seeds, have specialized peroxisomes called glyoxysomes. Predict what they do for a seedling.",
 a:"They break down stored fat into two carbon acetyl CoA and use the glyoxylate cycle to turn it into four carbon molecules that can be built into sugar. That lets a seedling that can't photosynthesize yet turn fat into glucose. Animals can't make net glucose from fatty acids this way, because they lack the glyoxylate cycle enzymes. Is it true everywhere? No, and that's the point."},
{q:"If catalase were missing but the oxidases still worked, what would you predict inside the peroxisome?",
 a:"Hydrogen peroxide would build up. Other enzymes, like glutathione peroxidase, can help clear peroxide, so the cell isn't completely defenseless. But the extra peroxide can form more reactive species that damage lipids and proteins. This is why the peroxide maker and peroxide breaker sit together: one without the other is risky."},

{h:"MCAT level"},
{mcat:{passage:"Fibroblasts from three people are cultured: a healthy donor, a patient with a defective peroxisomal fatty acid transporter, and a patient whose cells fail to import proteins into peroxisomes. Researchers measure very long chain fatty acid levels and plasmalogen levels. Both patients have high very long chain fatty acids. Only the second patient has low plasmalogens. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does only the import defect lower plasmalogens?",
  choices:["A. Plasmalogen synthesis needs peroxisomal enzymes, which can't get in","B. Plasmalogens are made from very long chain fatty acids","C. The transporter makes plasmalogens","D. Plasmalogens are made in lysosomes"],
  a:"A. Without import, every peroxisomal enzyme is missing, including the ones that start plasmalogen synthesis. A transporter defect blocks one function, so plasmalogens are still made. B is tempting because both values change in the import patient, but that doesn't make one the source of the other."},
 {q:"Why do both patients have high very long chain fatty acids?",
  choices:["A. Both lack mitochondria","B. In both, the fatty acids can't be shortened in the peroxisome, one because they can't enter and one because the enzymes are missing","C. Both make too much fat","D. Both lack catalase only"],
  a:"B. Two different breaks in the same pathway give the same buildup. A is wrong: mitochondria are present, but they don't efficiently handle very long chains. D is wrong because losing catalase alone wouldn't stop beta oxidation."},
 {q:"A student notes that peroxisomal beta oxidation produces hydrogen peroxide. Does this explain the plasmalogen difference?",
  choices:["A. Yes, peroxide destroys plasmalogens","B. No, it is true but doesn't distinguish the two patients","C. Yes, peroxide is needed to make plasmalogens","D. No, because peroxisomes don't make peroxide"],
  a:"B. It's true that peroxisomal beta oxidation makes peroxide, but that fact doesn't explain why only one patient has low plasmalogens. D is simply false. That's the trap: a correct fact that doesn't answer the question."},
 {q:"Discrete question. In the reaction where FADH<sub>2</sub> gives its electrons to O<sub>2</sub> in the peroxisome, how many electrons does each O<sub>2</sub> receive, and what is the product?",
  choices:[],
  a:"Two electrons, carried with two hydrogens, making H<sub>2</sub>O<sub>2</sub>. Compare complex IV in mitochondria, which delivers four electrons to O<sub>2</sub> to make two waters. Catalase finishes the job later by converting peroxide to water and oxygen."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a peroxisome does.",
 a:"A peroxisome is a small compartment in your cells that does certain oxidation reactions, especially breaking down very long fatty acids that mitochondria can't handle well. Those reactions hand electrons straight to oxygen, which makes hydrogen peroxide, a harmful chemical. So the same compartment holds catalase, an enzyme that turns peroxide into water and oxygen right where it's made. Peroxisomes also help build special fats for nerve insulation. When they fail, as in Zellweger syndrome or adrenoleukodystrophy, those fats pile up or go missing and the nervous system suffers."},
{p:"<b>Notice what we did.</b> We asked where the electrons went, and that one question explained why peroxide forms and why no ATP is made in that step. If an oxidation is happening, find who loses electrons and who catches them."}
]};
