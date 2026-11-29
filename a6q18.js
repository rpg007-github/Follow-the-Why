window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q18 = {
title: "What is endocytosis?",
blocks: [
{p:"Your cells need cholesterol, and your blood carries it in particles called LDL. But an LDL particle is enormous compared with a glucose molecule, a bundle of thousands of lipid molecules wrapped in protein. No transporter can pass something that big through a membrane. So how does a cell bring it in? It doesn't push the particle through the membrane. It wraps a piece of membrane around it and swallows it. That's endocytosis, and once you see the logic, you'll understand how cells eat, drink, read signals and even get infected by viruses."},

{h:"Fundamentals"},
{q:"In plain words, what is endocytosis?",
 a:"Bringing material into a cell by folding a patch of the plasma membrane inward around it, then pinching that patch off as a bubble, a vesicle, inside the cell. Endo means inside, and cytosis refers to the cell. The reverse, a vesicle fusing with the membrane to release its contents outside, is exocytosis."},
{q:"Does the material actually cross a membrane during endocytosis?",
 a:"No, and that's the key idea. The cargo stays on the outer side of the membrane the whole time. It just ends up inside a vesicle, which is a little piece of the outside world now held within the cell. To truly get into the cytosol, the cargo has to be broken down and its pieces transported out of the vesicle, or the vesicle must be breached. The common wrong answer is that endocytosis delivers things straight into the cytosol."},
{q:"What are the main kinds of endocytosis?",
 a:"Phagocytosis is cell eating: the cell reaches out with extensions and engulfs something large, like a bacterium or a dead cell. Pinocytosis is cell drinking: the cell takes in small sips of fluid and whatever is dissolved in it. Receptor mediated endocytosis is selective: receptors on the surface grab specific molecules, gather in one spot and are pulled in together."},
{q:"Which cells are especially good at phagocytosis?",
 a:"Immune cells like macrophages and neutrophils. They engulf bacteria and debris, and the vesicle they form, a phagosome, then fuses with lysosomes, whose enzymes digest the contents. In a healthy body, macrophages also eat old red blood cells and cells that have died by programmed cell death."},

{p:"Okay, so a cell can swallow things. But here's the harder question. Bending a flat membrane into a tiny sphere isn't free. Who does the work?"},

{q:"Is endocytosis found in bacteria?",
 a:"Generally no. Bacteria have a rigid cell wall and no internal membrane system for sorting vesicles, so they take in nutrients mainly through transport proteins. Endocytosis is a eukaryotic trick. One idea about the origin of mitochondria is that an ancient cell engulfed a bacterium, though the exact mechanism of that event is still debated."},

{h:"Connecting the courses"},
{q:"In receptor mediated endocytosis, a protein called clathrin coats the inside of the membrane where the vesicle forms. What does clathrin do?",
 a:"Clathrin molecules are shaped like three legged pieces, and they link together into a cage of hexagons and pentagons, like the panels of a soccer ball. As the cage assembles on the inner face of the membrane, it curves the membrane into a pit and then a bud. Adapter proteins connect clathrin to the receptors, so the right cargo ends up in the right pit. Structure begets function: a curved cage makes a curved membrane."},
{q:"How does the bud finally pinch off? And where's the energy coming from?",
 a:"A protein called dynamin wraps around the narrow neck of the bud and, using energy from GTP hydrolysis, helps squeeze it until the vesicle separates. Remember from General Chemistry and Biology I that you need an energy source for any uphill change. Bending and cutting a membrane is uphill, because it disturbs the tidy bilayer, so GTP pays for it. Once free, the vesicle sheds its clathrin coat, which can be reused."},
{q:"LDL enters by receptor mediated endocytosis. What happens to the LDL and to its receptor afterward?",
 a:"The vesicle fuses with an early endosome, a sorting compartment that is mildly acidic. The lower pH causes the LDL receptor to let go of the LDL. The receptors are sent back to the surface in recycling vesicles to grab more LDL. The LDL travels on to the lysosome, where it's digested and its cholesterol is released for the cell to use. So one receptor can make many trips."},
{q:"Why does acid make a receptor let go of its cargo? Where did you learn the chemistry?",
 a:"General Chemistry: lowering pH means more H+, which protonates side chains like histidine. That changes their charge. Since binding often depends on charged and polar contacts, changing the charge changes the receptor's shape and weakens its grip. The cell uses pH as a release switch. You'll see the same trick with mannose 6 phosphate receptors in the Golgi pathway and with iron carried by transferrin."},

{q:"Endocytosis removes membrane from the cell surface. Why doesn't the cell shrink?",
 a:"Because membrane goes both ways. Exocytosis, including recycling vesicles that return receptors, adds membrane back. A cell that does a lot of endocytosis also does a lot of exocytosis, and the two stay roughly in balance. Membrane in biology is constantly flowing, not fixed in place."},

{h:"Predicting new cases"},
{q:"In familial hypercholesterolemia, LDL receptors are missing or don't work. Predict what happens to blood cholesterol, and why.",
 a:"LDL stays in the blood because cells can't take it in, so blood LDL cholesterol is very high. The liver, which normally clears much of the LDL, also senses too little cholesterol inside and makes more of its own. People with this condition can develop heart disease at a young age. It's a clear case where one failed endocytosis step affects the whole body."},
{q:"Some mutations let the LDL receptor bind LDL normally but keep it from clustering into clathrin coated pits. Predict the result.",
 a:"LDL still binds to the cell surface, but it isn't taken in, so blood LDL stays high. This teaches that binding is not the same as uptake. The tempting wrong answer is that if binding works, everything works. The receptor also needs the part that links it to the clathrin machinery."},
{q:"Influenza virus enters cells by endocytosis, then its membrane fuses with the endosome membrane. Why might fusion happen only inside the endosome, not at the cell surface?",
 a:"The endosome's acid triggers a shape change in a viral surface protein that drives fusion. At the neutral pH of the cell surface, that shape change doesn't happen. So the virus uses the cell's own pH switch as its cue to get out of the vesicle and release its genes into the cytosol. Drugs or conditions that raise endosomal pH can interfere with this kind of entry in the lab."},
{q:"A neuron releases neurotransmitter by exocytosis thousands of times. Why doesn't its membrane keep growing?",
 a:"Because it balances exocytosis with endocytosis. After vesicles fuse and release their contents, the extra membrane is pulled back in, much of it by clathrin and dynamin, and recycled into new vesicles. If endocytosis is blocked, the synapse quickly runs out of vesicles, and transmission fails during repeated firing. It's a closed loop: what goes out must come back."},

{h:"MCAT level"},
{mcat:{passage:"Cells are given fluorescent LDL at 4 degrees Celsius, then warmed to 37 degrees. At 4 degrees, the LDL binds the cell surface in clustered spots but stays outside. After warming, it appears in small vesicles within minutes and later in lysosomes. In a second group, cells express a dynamin that cannot hydrolyze GTP. After warming, LDL stays in deep pits at the surface. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does LDL bind but stay outside at 4 degrees?",
  choices:["A. Cold stops binding","B. Binding is fast and needs little energy, but forming and pinching vesicles needs active, energy dependent processes and a fluid membrane","C. LDL can't enter cells","D. The receptors are inside the cell at 4 degrees"],
  a:"B. Binding still happens in the cold, as the passage shows. Vesicle formation needs a fluid membrane and energy, both reduced at 4 degrees. A contradicts the passage. C is wrong because LDL enters after warming."},
 {q:"What does the dynamin result show?",
  choices:["A. Dynamin is the LDL receptor","B. Dynamin GTP hydrolysis is needed to pinch off the vesicle","C. Dynamin forms the clathrin cage","D. Dynamin digests LDL"],
  a:"B. Pits form, so clathrin coating still works, but they can't close off without dynamin's GTP hydrolysis. C is the trap: clathrin forms the cage, and the passage shows pits still form, so this choice doesn't fit the data."},
 {q:"Which statement is true but doesn't explain why LDL later shows up in lysosomes?",
  choices:["A. Endosomes are acidic, so the receptor releases LDL","B. Released LDL travels on to lysosomes","C. LDL contains cholesterol","D. Lysosomal enzymes digest LDL"],
  a:"C. LDL does contain cholesterol, but that fact doesn't explain the route it takes. A, B and D describe the path from endosome to lysosome."},
 {q:"Discrete question. If an endocytic vesicle is 100 nm across, what is its approximate surface area? Use the area of a sphere, 4 times pi times r squared.",
  choices:[],
  a:"The radius is 50 nm. So 4 times about 3.14 times 2,500 nm squared is about 31,400 nm squared, roughly 3 times 10 to the 4 nm squared. Every vesicle takes that much membrane from the surface, which is why cells must return membrane by recycling."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what endocytosis is.",
 a:"Endocytosis is how a cell brings in things too big to pass through its membrane. The cell folds a patch of its membrane inward around the material and pinches it off as a little bubble inside. Some cells use it to eat whole bacteria, and most cells use it to take in specific molecules, like cholesterol carrying LDL, by grabbing them with receptors first. Inside, the bubble is sorted, the receptors are often recycled, and the cargo usually goes to lysosomes to be broken down. If the receptors don't work, as in familial hypercholesterolemia, cholesterol stays in the blood."},
{p:"<b>Notice what we did.</b> We asked whether anything actually crosses the membrane, and the answer was no: the cargo stays on the outside side, just wrapped up. When something seems to get through a barrier, ask whether it went through or around."}
]};
