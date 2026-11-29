window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q13 = {
title: "What does the Golgi do?",
blocks: [
{p:"Think about a pancreas cell. It makes digestive enzymes that must leave the cell, insulin in some neighboring cells that must leave only when a signal arrives, and enzymes that must stay inside and digest things in lysosomes. All of them come out of the same ER. If they all traveled together and nobody sorted them, a cell could release enzymes it needed inside or digest itself by mistake. Somebody has to read the addresses. That's the Golgi. Let's work out how it sorts and why it's built the way it is."},

{h:"Fundamentals"},
{q:"What does the Golgi look like, and does it have a direction?",
 a:"It's a stack of flattened membrane sacs called cisternae. Yes, it has a direction. The side facing the ER is the cis face, where material arrives. The far side is the trans face, where material leaves, through a sorting network called the trans Golgi network. A common mistake is to think of the Golgi as a storage bin. It's a processing line with an entry side and an exit side."},
{q:"How does a protein get from the ER to the Golgi?",
 a:"In small vesicles, little membrane bubbles, that bud off the ER and fuse with the cis side of the Golgi. The protein never crosses a membrane on this trip. It stays in the lumen, the inside space, the whole way. Remember that from the ER: once a secreted protein is inside, it stays inside membrane bound rooms until it's released outside the cell."},
{q:"What are the Golgi's main jobs?",
 a:"Three. It modifies proteins, mainly by trimming and adding to their sugar chains. It sorts them, sending each to the right place: the cell surface, a secretory granule or a lysosome. And it packages them into the right vesicle. In plants, the Golgi also makes many of the polysaccharides of the cell wall, other than cellulose, which is made at the plasma membrane."},
{q:"Why do proteins need sugar chains at all?",
 a:"Sugars are very polar and full of OH groups, so they bind lots of water. On the outside of a protein they help it stay soluble, protect it from being chewed up by proteases and help it fold. On the cell surface, sugar chains act as recognition signals. Your ABO blood type is a difference in the sugars on red blood cell surfaces. Structure begets function, and here the structure is sugar."},

{p:"Okay, so the Golgi modifies and sorts. The hard part is the how. A protein can't carry a shipping label written in English. What does the cell actually read?"},

{q:"Is the Golgi found in every cell?",
 a:"Not in bacteria, which have no internal membrane system like it. Nearly all eukaryotic cells have one, from yeast to plants to your neurons. Plant cells often have many small Golgi stacks scattered through the cell instead of one large stack near the nucleus. Same job, different layout."},

{h:"Connecting the courses"},
{q:"Enzymes meant for lysosomes get a special tag in the Golgi: a phosphate added to a mannose sugar, giving mannose 6 phosphate. How does a sugar with a phosphate become an address?",
 a:"Receptors in the trans Golgi network bind mannose 6 phosphate specifically, the way an enzyme binds its substrate. The receptors gather into vesicles headed toward the lysosome pathway. There the compartment is more acidic, and the low pH makes the receptor let go of its cargo. The receptor goes back to the Golgi to be reused. So the address is a chemical shape, and the reader is a protein that binds that shape. Lock and key is a fair analogy here, as long as you remember both pieces are flexible."},
{q:"How does a vesicle know which membrane to fuse with?",
 a:"Membrane proteins on the vesicle pair with partner proteins on the target membrane. The best known are the SNAREs. A vesicle SNARE and a target SNARE twist together tightly, which pulls the two membranes close enough to merge. Small proteins called Rabs help mark each compartment's identity. Why is fusion hard? Both membranes have water bound tightly to their polar heads, and pushing them together means squeezing out that water. Water always wins unless something pays the cost, and the SNARE zipping provides that energy."},
{q:"Some proteins leave the Golgi right away and some wait. What's the difference?",
 a:"There are two routes out. In constitutive secretion, vesicles leave all the time and fuse with the plasma membrane right away. That's how most cells deliver new membrane proteins and lipids. In regulated secretion, the cargo is packed into dense secretory granules that sit near the membrane and fuse only when a signal, often a rise in calcium, arrives. Insulin from beta cells and neurotransmitters from neurons work this way. The tempting wrong answer is that all secretion is triggered. Most cells secrete something constantly."},
{q:"Proteins that belong in the ER sometimes get carried to the Golgi by accident. How does the cell get them back?",
 a:"Many soluble ER proteins end with a short retrieval sequence, often KDEL in the one letter amino acid code. Receptors in the Golgi bind that sequence and send the protein back to the ER in vesicles going the other way. It's a return to sender system. Delete the sequence and the protein drifts out with the secreted cargo."},

{q:"Why does it matter that sugar chains are changed step by step as a protein moves through the stack?",
 a:"Because the enzymes that trim and add sugars are arranged in order across the stack, like stations on an assembly line. A protein meets them one after another, so the final sugar chain depends on how far it traveled and which enzymes it met. The cis to trans order isn't just geography, it's the order of the chemistry."},

{h:"Predicting new cases"},
{q:"In I cell disease, the enzyme that adds the phosphate to mannose is missing. Predict where the lysosomal enzymes go, and what happens inside the lysosomes.",
 a:"Without the mannose 6 phosphate tag, the enzymes aren't sorted to lysosomes, so they take the default route and are secreted. They show up at high levels in the blood. Lysosomes, missing their enzymes, fill with undigested material. That's the inclusions the disease is named for. The tempting wrong answer is that the enzymes are made but broken. They're made and work fine, they just go to the wrong address."},
{q:"A drug called brefeldin A disrupts transport from the ER to the Golgi. Predict what happens to a cell's secretion.",
 a:"Secretion of newly made proteins drops, because they can't leave the ER in the normal way. Proteins build up in the ER, and much of the Golgi itself collapses back into the ER. Researchers use this drug to test whether a protein travels the ER to Golgi route at all. If brefeldin A blocks its release, it probably does."},
{q:"Would you expect a mature human red blood cell to have a Golgi?",
 a:"No. Mature red blood cells lose their nucleus and organelles, including the ER and Golgi, as they mature. With no protein making system feeding it, a Golgi would have nothing to do. It fits the general rule that red blood cells strip down to a bag of hemoglobin."},
{q:"Plasma cells make huge amounts of antibody. What would you predict about their ER and Golgi?",
 a:"Both are very large. A plasma cell is a dedicated secretion factory, so it expands its rough ER to make and fold antibody chains and has a prominent Golgi to process the sugar chains and ship them out. In tissue sections, the Golgi area often shows up as a pale zone next to the nucleus. Form follows the workload."},

{h:"MCAT level"},
{mcat:{passage:"Cells are given a radioactive amino acid for five minutes, then switched to nonradioactive medium. Samples are taken over time, and the location of the radioactive protein is found by imaging. Early on, the label is in the rough ER. Later, it is in the Golgi, then in secretory granules, and finally outside the cell. In a second experiment, cells lack a functional KDEL receptor. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What does the order of labeling show?",
  choices:["A. Proteins move from the ER to the Golgi to granules to outside","B. Proteins are made in the Golgi","C. Granules make the protein","D. Secretion is constitutive"],
  a:"A. A short pulse labels one wave of protein, and following that wave over time shows its path. B is wrong because the label first appears in the rough ER, where proteins are made. D is the trap: secretory granules point to regulated secretion, and the passage doesn't test for a signal at all."},
 {q:"In cells lacking the KDEL receptor, what would you predict about ER resident chaperones?",
  choices:["A. They increase in the ER","B. More of them are secreted from the cell","C. They move to lysosomes","D. Nothing changes"],
  a:"B. Without the receptor, escaped ER proteins can't be returned, so they follow the default path out of the cell. C is tempting, but going to lysosomes requires the mannose 6 phosphate tag, which these proteins don't need for this answer."},
 {q:"A student says the cis face of the Golgi is closer to the plasma membrane. Which observation best refutes this?",
  choices:["A. The Golgi is made of stacked cisternae","B. Label arrives first at the Golgi face nearest the ER","C. Golgi enzymes modify sugar chains","D. Plant Golgi make cell wall polysaccharides"],
  a:"B. Material arrives at the cis face from the ER, so the cis face faces the ER. A, C and D are all true, but none of them answers the question about direction."},
 {q:"Discrete question. In I cell disease, would you expect lysosomal enzyme levels in the blood to be higher or lower than normal? Explain.",
  choices:[],
  a:"Higher. The enzymes are made normally, but without the mannose 6 phosphate tag the receptors don't sort them to lysosomes. They follow the default secretory route and leave the cell, so blood levels rise while the lysosomes go without."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what the Golgi does.",
 a:"The Golgi is the cell's processing and shipping center for proteins made in the ER. Proteins enter one side in little bubbles, get their sugar chains trimmed and changed as they move through the stack, and leave from the other side. On the way, the Golgi reads chemical tags, like a phosphate stuck on a sugar, to decide whether each protein goes to the surface, waits in a storage granule or goes to the lysosome. If one tag is missing, as in I cell disease, digestive enzymes get shipped out of the cell instead of to the lysosome. So the Golgi is less like a warehouse and more like a sorting facility."},
{p:"<b>Notice what we did.</b> We asked how a cell can read an address, and the answer was binding, the same idea as an enzyme and its substrate. When a cell seems to make a decision, look for a protein that binds a specific shape."}
]};
