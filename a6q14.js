window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q14 = {
title: "What does a lysosome do?",
blocks: [
{p:"Here's a dangerous idea. Imagine keeping a bag of enzymes that can digest proteins, fats, sugars and nucleic acids, basically everything you're made of, right inside your own cell. That sounds like a terrible plan. Yet nearly every animal cell does it, in organelles called lysosomes. So the real question isn't just what a lysosome does. It's how a cell keeps a digestive organ inside itself without digesting itself. Let's reason it out."},

{h:"Fundamentals"},
{q:"In plain words, what is a lysosome?",
 a:"A membrane bag full of digestive enzymes. Lyso means to break apart, and some means body. It breaks large molecules down into their building blocks: proteins to amino acids, nucleic acids to nucleotides, complex sugars to simple sugars, lipids to fatty acids and other pieces. The cell then reuses those building blocks. It's a recycling center more than a garbage can."},
{q:"What kind of reaction do lysosomal enzymes carry out?",
 a:"Mostly hydrolysis. Remember from Biology I that macromolecules are built by dehydration, removing water to join monomers, and broken down by hydrolysis, adding water to split them. Lysosomal enzymes are called acid hydrolases because they use water to cut bonds and work best at acidic pH. Water always wins in the long run: hydrolysis of these bonds is downhill, and the enzymes just make it fast."},
{q:"What's the pH inside a lysosome, and how does it get that way?",
 a:"About 4.5 to 5, compared with about 7.2 in the cytosol. That's roughly a hundred times more H+ inside. A proton pump in the lysosome membrane, the V type ATPase, uses ATP to push H+ in. Pumping protons uphill against their gradient costs energy, and ATP pays for it."},
{q:"Where does the stuff that gets digested come from?",
 a:"Three main sources. From outside, by endocytosis and phagocytosis, the way a white blood cell eats a bacterium. From inside, by autophagy, where the cell wraps worn out organelles or protein clumps in a membrane and delivers them to the lysosome. And from the cell's own membrane proteins and receptors, which get sent there to be destroyed when they're no longer wanted."},

{p:"Now the dangerous part. Why doesn't this bag of enzymes eat its way out?"},

{q:"Do plant cells have lysosomes?",
 a:"Plants mostly use their large central vacuole for the same jobs. The vacuole is acidic and holds hydrolytic enzymes, so it can break down and recycle material much like a lysosome. It also stores water and helps keep the cell firm. Is it true everywhere? The job is shared widely, but the room that does it can differ."},

{h:"Connecting the courses"},
{q:"Why would a cell make enzymes that work best at pH 5 instead of pH 7?",
 a:"Safety. If a lysosome leaks a little, the enzymes land in the cytosol at pH 7.2, where they work poorly. So a small leak does little harm. In General Chemistry you learned that pH changes the charge on acidic and basic groups. An enzyme's active site and overall folding depend on which groups are protonated, so a protein tuned for pH 5 can lose much of its activity at pH 7. Structure begets function, and pH sets the structure."},
{q:"The lysosome's own membrane is surrounded by enzymes that digest proteins. Why don't they digest the membrane proteins?",
 a:"The proteins lining the inside of the lysosome membrane are heavily covered in sugar chains. That sugar coat, called the glycocalyx, keeps the proteases from reaching the protein backbone. It works like a thick protective coat of polar sugars. This part of the story is well supported, but researchers are still working out the full details of how the membrane is protected."},
{q:"How do the enzymes get into the lysosome in the first place?",
 a:"They're made on the rough ER, sent to the Golgi and tagged with mannose 6 phosphate. Receptors in the Golgi bind that tag and package the enzymes into vesicles that join the endosome and lysosome pathway. The acid there makes the receptor release its cargo. So making a lysosome is a team effort between the ER, the Golgi and the proton pump."},
{q:"After digestion, how do the building blocks get back to the cell?",
 a:"Transporter proteins in the lysosome membrane carry amino acids, sugars and other small molecules out into the cytosol. Remember, these are polar molecules, so they can't just slip through the hydrophobic core of the membrane. They need a protein door. If one of those doors is missing, the building block gets trapped inside even though digestion worked fine."},

{q:"Why is it important that the lysosome membrane has a proton pump, not just a channel?",
 a:"A channel only lets ions run downhill. To keep the inside about a hundred times more acidic than the cytosol, the cell has to push protons uphill against their gradient, and that takes a pump paid for by ATP. If the pump stops, protons leak back out and the pH drifts up toward the cytosol's."},

{h:"Predicting new cases"},
{q:"In Tay Sachs disease, one lysosomal enzyme, hexosaminidase A, is missing. It normally breaks down a lipid called GM2 ganglioside. Predict which cells suffer most, and why.",
 a:"Neurons. GM2 ganglioside is abundant in neuronal membranes, so neurons have the most of it to recycle. Without the enzyme, it piles up inside their lysosomes, which swell, and the neurons stop working and die. That's why Tay Sachs is a neurological disease. This is the general pattern for lysosomal storage diseases: the cells that handle the most of a substance are the ones that fill up."},
{q:"In cystinosis, the enzymes work but the transporter that carries the amino acid cystine out of the lysosome is broken. What happens?",
 a:"Cystine builds up inside lysosomes and forms crystals, damaging the kidney and other tissues. This case teaches that a storage disease doesn't always mean a missing digestive enzyme. A missing exit door causes the same kind of problem. The tempting wrong answer is to assume every lysosomal disease is an enzyme defect."},
{q:"Chloroquine is a weak base that can cross membranes when it isn't charged. Predict what it does when it enters a lysosome.",
 a:"In the acidic lysosome it picks up a proton and becomes charged. Charged molecules cross membranes poorly, so it gets trapped and accumulates. As it soaks up protons, the lysosome's pH rises and its enzymes slow down. That's the logic of ion trapping from General Chemistry, applied to an organelle."},
{q:"When a cell is starved of nutrients, would you expect autophagy to increase or decrease?",
 a:"Increase. Autophagy lets a starving cell digest some of its own less essential parts to free up amino acids and other building blocks for survival. Well fed cells keep autophagy lower. Autophagy also clears damaged mitochondria and protein clumps, and problems with it are being studied in Alzheimer's and Parkinson's diseases, though how central it is to those diseases is still being worked out."},

{h:"MCAT level"},
{mcat:{passage:"Researchers grow cells in three conditions: a control, cells treated with a drug that blocks the lysosomal V type ATPase, and cells from a patient missing a single lysosomal enzyme. They measure lysosomal pH and the amount of undigested material in lysosomes. In treated cells, lysosomal pH rises toward that of the cytosol and undigested material builds up broadly. In patient cells, pH is normal but one specific substance accumulates. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does blocking the V type ATPase cause broad buildup of undigested material?",
  choices:["A. Without proton pumping, pH rises and many acid hydrolases slow down","B. The pump makes the digestive enzymes","C. The lysosome membrane breaks","D. ATP is needed for hydrolysis itself"],
  a:"A. The pump keeps the lumen acidic, and nearly all lysosomal enzymes need that acid. Raise the pH and many enzymes slow at once. D is tempting, but hydrolysis is already downhill and doesn't use ATP. ATP is spent on pumping protons, not on cutting bonds."},
 {q:"What best distinguishes the patient cells from the drug treated cells?",
  choices:["A. Only the patient cells contain lysosomes","B. The patient cells have one enzyme missing, so only that enzyme's substrate accumulates","C. The patient cells have a higher lysosomal pH","D. The drug kills the cells"],
  a:"B. A missing enzyme blocks one step, so one substance builds up. Losing the acid blocks many steps. C contradicts the passage, which says patient pH is normal."},
 {q:"Which statement is true but doesn't explain the patient's buildup?",
  choices:["A. Lysosomal enzymes are acid hydrolases","B. The missing enzyme normally breaks down the accumulating substance","C. The substance cannot be digested without that enzyme","D. The substance stays trapped in the lysosome"],
  a:"A. It's true that lysosomal enzymes are acid hydrolases, but that's true of the control cells too, so it can't explain a difference. B, C and D are all part of the actual explanation."},
 {q:"Discrete question. Lysosomal pH is about 5 and cytosolic pH is about 7. Roughly how many times higher is the H+ concentration in the lysosome?",
  choices:[],
  a:"About 100 times. pH is the negative log of H+ concentration, so each pH unit is a factor of ten. Two units means ten times ten, or 100."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a lysosome does.",
 a:"A lysosome is a small bag inside your cells full of enzymes that break big molecules into small building blocks the cell can reuse. It digests things the cell eats, like bacteria, and also the cell's own worn out parts. Pumps keep the inside acidic, and the enzymes only work well in acid, so if a little leaks out into the rest of the cell, it does little harm. When one enzyme is missing, its target piles up, which is what happens in diseases like Tay Sachs. So it's the cell's recycling center, built with a safety switch."},
{p:"<b>Notice what we did.</b> We started from what seemed like a bad idea, keeping digestive enzymes inside a cell, and asked how the cell makes it safe. When something looks dangerous in biology, look for the safeguard, because that's usually where the clever design is."}
]};
