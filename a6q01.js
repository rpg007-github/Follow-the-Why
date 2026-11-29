window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q01 = {
title: "Why would a cell build rooms inside itself?",
blocks: [
{p:"Every cell in your body that has a nucleus also has a lysosome full of enzymes that can chew up proteins, fats, sugars and nucleic acids. In other words, the cell carries around a bag of the very tools that could digest the cell itself. So why doesn't it eat itself from the inside? The answer is walls. Your cells are divided into rooms, called organelles, and that's not decoration. Let's figure out why a cell would go to all the trouble of building them."},

{h:"Fundamentals"},
{q:"What is a membrane made of, and why does it form a wall on its own?",
 a:"Mostly phospholipids. Each one has a polar, water loving head and two nonpolar, water fearing fatty acid tails. You met these in Biology I. In water, the tails hide from water by packing together, and the heads face outward toward water, so the lipids form a sheet two layers thick, the bilayer. Nobody has to build it molecule by molecule. Water always wins: water molecules would rather bond with each other than sit next to an oily tail, and that pushes the tails together."},
{q:"So what can and can't get through that wall?",
 a:"Small nonpolar molecules like oxygen and carbon dioxide slip through easily, because they dissolve in the oily middle. Charged things, like ions, and large polar things, like glucose, almost can't, because leaving water costs them too much energy. That's the key property: a membrane lets the cell decide what's on each side, using protein doors."},
{q:"Here's the question you should be asking. Why would a cell want different conditions in different places?",
 a:"Because some jobs can't share a room. Some reactions need acid, some need a reducing environment, some need a high concentration of one molecule, and some reactions would undo each other if they ran side by side. A wall lets each room keep its own chemistry. The common wrong answer is \"to stay organized,\" which is true but vague. The real reason is chemical: separate rooms let incompatible conditions exist at the same time."},
{q:"The inside of a lysosome is around pH 5, and the cytosol is around pH 7.2. Why does that matter for the digestive enzymes inside?",
 a:"Lysosomal enzymes work best in acid and work poorly at neutral pH. So if a lysosome leaks a little, the escaped enzymes land in the cytosol where they're much less active. That's a safety system built from two layers: the wall keeps the enzymes in, and the pH difference weakens any that get out. Structure begets function, and here the structure is the room itself."},
{q:"How much more acid is pH 5 than pH 7?",
 a:"One hundred times more hydrogen ion. pH is a log scale from General Chemistry: each step of one pH unit is a tenfold change, so two units is ten times ten. Students often say \"two times,\" because 7 minus 5 is 2. The log scale is the trap."},

{p:"So a membrane is a wall that water builds for free, and a room is a place with its own chemistry. Now let's connect that to things you learned in other courses."},

{h:"Connecting the courses"},
{q:"Your cells build fatty acids in the cytosol and break them down by beta oxidation in the mitochondria. Why not do both in the same place?",
 a:"If both ran in the same room at the same time, the cell would build a fatty acid and immediately take it apart, burning ATP for nothing. That's called a futile cycle. Separating them lets the cell control traffic at the door. When the cell is building fat, a molecule made during synthesis, malonyl CoA, blocks the carrier that lets fatty acids into the mitochondria. So building turns off burning at the doorway."},
{q:"Why does the nucleus help a cell control which proteins get made?",
 a:"In a bacterium, ribosomes can start translating an RNA while it's still being made, because no wall separates DNA from ribosomes. In your cells, RNA is made in the nucleus and has to be spliced, capped, given a tail and exported before ribosomes can reach it. Each step is a place to regulate. A room adds checkpoints."},
{q:"Think back to diffusion. Why is concentrating enzymes and substrates in a small space helpful?",
 a:"Reaction rate depends on how often molecules meet, and that depends on concentration. Putting the enzymes of a pathway and their substrates in one small room raises local concentration, so they bump into each other more often. It's the same reason a study group in one room gets more done than people scattered across campus."},
{q:"A gradient, more of something on one side than the other, stores energy. Why do you need a wall to have one?",
 a:"Without a wall, molecules spread out until they're even. That spreading is downhill, so ΔG is negative, and it happens on its own. A membrane holds the difference in place, like a dam holds water. Mitochondria use a proton gradient across their inner membrane to make ATP, and neurons use sodium and potassium gradients across their outer membrane to send signals. No wall, no gradient, no stored energy."},
{q:"Is it true everywhere? Bacteria don't have membrane bound organelles. How do they manage?",
 a:"They use their one membrane for many jobs. A bacterium runs its electron transport chain across its plasma membrane, so the outside world acts as the second room. Bacteria are also small, so diffusion across the whole cell is fast. Some bacteria even build compartments from protein shells, so the need for rooms is real even without lipid walls."},

{h:"Predicting new cases"},
{q:"A mature red blood cell has no nucleus and no mitochondria. Predict how it makes ATP and one thing it can't do.",
 a:"It must make ATP by glycolysis alone in the cytosol, because the rooms for oxidative phosphorylation are gone. A nice side effect is that it doesn't burn the oxygen it carries. What it can't do: make new proteins from new RNA, since there's no nucleus. That's part of why red cells last only about four months and then get replaced."},
{q:"In Tay Sachs disease, a lysosomal enzyme called hexosaminidase A is missing. Predict what happens inside nerve cells.",
 a:"The lipid that enzyme normally breaks down, a ganglioside, can't be digested, so it piles up inside lysosomes. Nerve cells are packed with these lipids, so their lysosomes swell and the cells stop working. The room is intact. What's missing is one of the tools in it. This group of diseases is called lysosomal storage diseases."},
{q:"Lysosomal enzymes are tagged with a sugar phosphate, mannose 6 phosphate, which acts like an address label. What happens if the cell can't add the label?",
 a:"The enzymes get made but never reach the lysosome. Without the label, they follow the default path out of the cell and get secreted. So lysosomes fill with undigested material while the enzymes show up in the blood. This is I cell disease: the room is fine, but the delivery system is broken."},
{q:"Peroxisomes break down very long fatty acids and make hydrogen peroxide while doing it. Why keep that in its own room?",
 a:"Hydrogen peroxide damages proteins, lipids and DNA. Peroxisomes hold catalase, an enzyme that turns hydrogen peroxide into water and oxygen right where it's made. Keeping the dangerous product and its cleanup crew in one small room protects the rest of the cell. When peroxisomes fail to form, as in Zellweger syndrome, very long chain fatty acids build up and the brain and liver are badly affected."},

{h:"MCAT level"},
{mcat:{passage:"Skin cells from a patient and from a healthy donor are grown in dishes. In the patient's cells, lysosomes are swollen with undigested material. Activity of several lysosomal enzymes inside the patient's cells is low, but activity of the same enzymes in the culture fluid around the cells is high. When the healthy donor's cells are grown in the fluid taken from the patient's dishes, nothing changes in the donor cells. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which defect best explains these results?",
  choices:["A. Failure to add the mannose 6 phosphate address label to lysosomal enzymes","B. A mutation that destroys the active site of one lysosomal enzyme","C. A leaky lysosomal membrane","D. A defect in the proton pump that acidifies lysosomes"],
  a:"A. Several enzymes are affected at once, and they are found outside the cell, so they are being made but sent to the wrong place. B would affect only one enzyme, and that enzyme would not show up active in the fluid. C would put enzymes in the cytosol, not the culture fluid. D would weaken enzymes inside the lysosome but would not send them out of the cell."},
 {q:"Why would lysosomal enzymes that are secreted have little effect on the outside of the cells?",
  choices:["A. The fluid around cells is near neutral pH, where these enzymes work poorly","B. The enzymes are denatured by leaving the cell","C. The enzymes are larger than lysosomal enzymes","D. Secreted enzymes are immediately degraded"],
  a:"A. These enzymes are built for an acid room. B, C and D are not supported by anything in the passage. This is the same safety system that protects the cytosol if a lysosome leaks."},
 {q:"A student says the patient's lysosomes are swollen because lysosomes are made of a phospholipid bilayer. How should you judge that statement?",
  choices:["A. It is true but doesn't explain the swelling","B. It is false, because lysosomes have no membrane","C. It is the best explanation of the swelling","D. It is false, because lysosomes have two membranes"],
  a:"A. Lysosomes really are bounded by a phospholipid bilayer, so the statement is true. But every lysosome has that membrane, healthy or not, so it can't explain why these ones swell. The swelling comes from material that can't be digested. That's the classic trap: a true fact that doesn't answer the question."},
 {q:"Discrete question. The pH inside a lysosome is about 5 and the cytosol is about 7.2. Roughly how many times higher is the hydrogen ion concentration in the lysosome?",
  choices:[],
  a:"About 160 times. The difference is 2.2 pH units, and each unit is a factor of ten, so the ratio is 10 to the 2.2, which is 100 times about 1.6."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why a cell builds rooms inside itself.",
 a:"Cells run thousands of reactions, and some of them need conditions that would ruin the others, like acid for digestion or separate places for building and burning fat. Membranes form walls on their own because oily lipid tails hide from water. Those walls let each room keep its own chemistry, concentrate the right molecules together and hold gradients that store energy. They also add checkpoints, like the nucleus controlling when RNA reaches ribosomes. When a room's tools or delivery system fail, you get real diseases like Tay Sachs."},
{p:"<b>Notice what we did.</b> We turned a vague textbook phrase, compartmentalization, into a real question: what jobs can't share a room? Once you ask what would go wrong without the wall, the purpose of each organelle becomes something you can reason out."}
]};
