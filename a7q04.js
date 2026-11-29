window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q04 = {
title: "How does ATP synthase make ATP?",
blocks: [
{p:"Your body turns over roughly its own weight in ATP every day, and almost all of it comes from one enzyme. ATP synthase is a real rotary motor, built from protein, that spins as protons pass through it. That sounds like science fiction, and it surprised scientists too. So here's the question worth asking: how can protons flowing through a membrane end up joining ADP and phosphate, a chemical reaction happening somewhere else on the protein? Let's take the machine apart."},

{h:"Fundamentals"},
{q:"What reaction does ATP synthase catalyze, and is it downhill on its own?",
 a:"ADP plus inorganic phosphate becomes ATP plus water. In the cell, that reaction is uphill. ATP is valuable precisely because its breakdown is downhill, so making it costs energy. The question is what pays for it, and the answer is protons flowing down their gradient."},
{q:"Where is ATP synthase found in a human cell, and which way does it face?",
 a:"In the inner mitochondrial membrane. Its membrane part spans the inner membrane, and its knob shaped head sticks into the matrix. That's where ATP is made. Protons flow from the intermembrane space, where they've been pumped, back into the matrix through the enzyme."},
{q:"What are the two main parts of ATP synthase?",
 a:"F<sub>o</sub>, the part in the membrane, and F<sub>1</sub>, the head in the matrix. F<sub>o</sub> includes a ring of c subunits that rotates as protons pass. F<sub>1</sub> holds three catalytic sites where ATP is made. A central stalk, the gamma subunit, connects the spinning ring to the head. A second stalk on the side holds the head still so it doesn't just spin along."},
{q:"Why does the head need to be held still?",
 a:"Because the work comes from the stalk turning inside a head that doesn't turn. Picture a crooked axle rotating inside a ring of three cups. As the axle turns, it pushes against each cup in turn and changes its shape. If the head spun with the axle, nothing would be pushed, and no shape changes would happen. Where the analogy stops working: the cups are protein subunits that change shape, not rigid objects."},
{q:"The \"o\" in F<sub>o</sub> is a letter o, not a zero. Where does it come from?",
 a:"From oligomycin, the antibiotic that binds this part and blocks proton flow. It stands for oligomycin sensitive. Many students write it as a zero. Remembering where the name came from also reminds you where the drug acts."},

{p:"So we have a rotor, a stator and three catalytic sites. Now, what does the rotation actually do to the chemistry?"},

{h:"Connecting the courses"},
{q:"Paul Boyer's binding change idea says each catalytic site cycles through three shapes: loose, tight and open. What happens in each?",
 a:"In the loose shape, the site binds ADP and phosphate. In the tight shape, it squeezes them together, and ATP forms. In the open shape, the site lets go of ATP. The rotating stalk forces each of the three sites through those shapes in turn, so at any moment the three sites are in three different shapes. One full turn of the stalk makes three ATP."},
{q:"Here's the surprising part. Inside the tight site, making ATP is nearly balanced, close to ΔG of zero. So where is the energy from the protons actually used?",
 a:"Mainly in releasing ATP. The tight site binds ATP so strongly that forming it there costs almost nothing. What costs energy is changing the site's shape so it lets go. Rotation forces the site open, and the ATP is released into the matrix. The common wrong answer is that proton energy directly forms the phosphate bond. It mostly pays for the release instead. Structure begets function: the shape of the binding site changes the energy of the reaction."},
{q:"How does a proton make the c ring turn?",
 a:"Each c subunit has an acidic amino acid side chain buried in the membrane. A proton enters from the intermembrane space side through a half channel and lands on that side chain, neutralizing its charge. A neutral side chain can move into the oily membrane, so the ring rotates one step. Further around, the proton leaves through a second half channel into the matrix. From Organic Chemistry, a charged group avoids nonpolar surroundings, and a neutral one doesn't, so protonation decides which way the ring can move."},
{q:"From Physics, how do we know it really rotates?",
 a:"In a classic experiment, researchers attached the F<sub>1</sub> head to glass and fixed a fluorescent actin filament to the stalk. When they added ATP, they watched the filament spin under a microscope. Running on ATP, the enzyme spins backward compared with how it makes ATP. That's direct evidence that the enzyme is a rotary motor, and it helped earn Boyer and John Walker a share of a Nobel Prize."},
{q:"In animal mitochondria the c ring has eight subunits. About how many protons pass through for each ATP made by the head?",
 a:"About 8 protons per turn, and 3 ATP per turn, so roughly 2.7 protons per ATP. Then add the cost of bringing phosphate and ADP into the matrix, about one more proton per ATP. That's why the ATP per NADH comes out to a decimal like 2.5. The number of c subunits varies among species, so the ratio isn't the same in every organism."},

{h:"Predicting new cases"},
{q:"ATP synthase can run backward, using ATP to pump protons. When would that happen?",
 a:"When the gradient collapses, for example when the chain is blocked by lack of oxygen. Then the direction that's downhill flips, and the enzyme hydrolyzes ATP and pumps protons out. That wastes the cell's ATP. Mitochondria have an inhibitor protein that binds ATP synthase when the matrix becomes more acidic, which limits the wasted ATP. Some bacteria use the backward mode on purpose to build a gradient."},
{q:"Is ATP synthase found only in mitochondria? Test the idea on a bacterium and a plant cell.",
 a:"No. Bacteria have it in their plasma membrane, pumping protons out to the surroundings and letting them flow back in. Chloroplasts have it in the thylakoid membrane, where protons pumped into the lumen flow out into the stroma, making ATP for the Calvin cycle. Same machine, three places. Mitochondria and chloroplasts are thought to have come from ancient bacteria, which fits."},
{q:"Predict what oligomycin does to the speed of the c ring and to the electron transport chain.",
 a:"The ring stops, because protons can't pass through F<sub>o</sub>. With no exit for protons, the gradient builds until the chain can't pump anymore, and electron transport slows sharply. Oxygen use falls. The chain and the synthase are separate machines, but they're tied by the gradient, so stopping one stops the other."},
{q:"If a mutation made the side stalk, the stator, fall apart, what would happen?",
 a:"The head would spin along with the stalk. No site would be forced through loose, tight and open, so ATP production would drop even though protons might still flow. It's like a mill wheel connected to a millstone that turns freely with it: lots of motion and no grinding."},

{h:"MCAT level"},
{mcat:{passage:"Researchers built artificial lipid vesicles containing two purified proteins: bacteriorhodopsin, a light driven proton pump from a microorganism, and ATP synthase from mitochondria. The vesicles contained no electron transport chain. When the vesicles were illuminated in a solution with ADP and phosphate, ATP was produced. In the dark, little ATP was produced. When an uncoupler was added under light, ATP production fell. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What do these results most strongly support?",
  choices:["A. Electron transport proteins directly attach phosphate to ADP","B. A proton gradient is sufficient to drive ATP synthase","C. Bacteriorhodopsin makes ATP","D. Light breaks down ATP"],
  a:"B. The vesicles had no electron transport chain, yet a proton gradient made by light produced ATP. That separates the two steps: the gradient alone can power ATP synthase. A is ruled out because there's no electron transport chain in the vesicles. C is wrong because removing the gradient with an uncoupler stops ATP production even though bacteriorhodopsin is present."},
 {q:"Why did the uncoupler reduce ATP production?",
  choices:["A. It destroyed bacteriorhodopsin","B. It blocked ATP synthase's catalytic sites","C. It let protons cross the membrane without passing through ATP synthase","D. Uncouplers are lipid soluble"],
  a:"C. Protons leaked back across the membrane, so the gradient couldn't build and ATP synthase had nothing to run on. D is the trap: it's true that uncouplers dissolve in membranes, and that's how they cross, but it doesn't say why ATP production falls. B describes oligomycin's effect on a different part of the enzyme, not an uncoupler."},
 {q:"For ATP to form outside the vesicles, which way must bacteriorhodopsin pump protons?",
  choices:["A. Out of the vesicle, so they flow back in through ATP synthase","B. Into the vesicle, so they flow out through ATP synthase whose head faces outward","C. In either direction","D. Into the vesicle, through ATP synthase"],
  a:"B. Protons must flow through ATP synthase from the membrane side toward the head, where ATP is made. If the head faces the outside solution, protons must pile up inside and flow out. That's the same arrangement as in a chloroplast thylakoid. A would work only if the heads faced inward. D confuses the pump with the synthase."},
 {q:"Discrete question. If a species has a c ring with 10 subunits, about how many protons pass through F<sub>o</sub> per ATP, not counting transport?",
  choices:[],
  a:"About 3.3. One full turn moves 10 protons and makes 3 ATP, because there are three catalytic sites in the head. 10 divided by 3 is about 3.3. A bigger ring means more protons per ATP, which is a smaller step of energy per proton."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how ATP synthase makes ATP.",
 a:"ATP synthase is a tiny rotating motor in the inner membrane of mitochondria. Protons that were pumped out flow back in through it, and each one makes a ring in the membrane turn a little. The ring turns a crooked stalk inside a head that's held still, and the head has three sites that get squeezed into different shapes as the stalk turns. Those shape changes bind ADP and phosphate, press them into ATP, and then release it. One full turn makes three ATP, and most of the energy goes into getting the ATP to let go."},
{p:"<b>Notice what we did.</b> We asked what each part of the machine was made of and which parts move. Once you know what spins and what's held still, the chemistry follows from the shape changes."}
]};
