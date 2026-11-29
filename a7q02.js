window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q02 = {
title: "What is the Krebs cycle actually doing?",
blocks: [
{p:"The Krebs cycle is the circle on the poster with eight intermediates and arrows going around. Ask students what it's for and most say \"it makes ATP.\" Look closely, though, and it makes only one ATP equivalent per turn. That's tiny. So if it isn't really about ATP, why does every cell with mitochondria run it nonstop? What's the question you should be asking? Try this one: what is the cycle taking off the carbons, and where does it send it?"},

{h:"Fundamentals"},
{q:"What goes into the Krebs cycle each turn, and what comes out?",
 a:"Acetyl CoA brings in a two carbon acetyl group. Each turn releases two carbon dioxide, and makes 3 NADH, 1 FADH2 and 1 GTP or ATP. The four carbon molecule the cycle started with, oxaloacetate, comes back at the end, ready for the next turn. So two carbons in, two carbons out as CO<sub>2</sub>, and a lot of electrons caught on carriers."},
{q:"Why is it a cycle instead of a straight line?",
 a:"Because oxaloacetate acts like a carrier that gets reused. It grabs the acetyl group, the combined molecule is processed, and oxaloacetate is rebuilt at the end. A straight pathway would use up its starting molecule. A cycle needs only a small amount of oxaloacetate to process a huge amount of acetyl CoA, the same way an enzyme isn't used up."},
{q:"Where does the cycle happen, and why there?",
 a:"In the mitochondrial matrix, the space inside the inner membrane. That's right next to the electron transport chain, which sits in the inner membrane. The NADH made by the cycle can hand its electrons to complex I almost immediately. Make the electrons right beside the place that uses them. One enzyme, succinate dehydrogenase, is actually built into the inner membrane, and it doubles as complex II of the chain."},
{q:"So what is the cycle actually doing?",
 a:"Stripping electrons off carbon. The acetyl group's carbons start out bonded to hydrogens and carry loosely held electrons. By the end they're carbon dioxide, carbon in its most oxidized form. The electrons that came off are now on NADH and FADH2. The cycle is an electron harvesting machine. The ATP it makes directly is almost a side effect."},
{q:"The cycle doesn't use oxygen in any of its steps. Does it keep running if oxygen runs out?",
 a:"No, it stops quickly. The cycle needs NAD+ and FAD to catch electrons, and those carriers are recycled only when they unload into the electron transport chain, which needs oxygen at the end. No oxygen, no recycled NAD+, no cycle. The common wrong answer is \"yes, because no step uses oxygen.\" That's true of the steps, but the cycle depends on oxygen indirectly."},

{p:"So the cycle is about electrons. Now let's connect it to what you learned in chemistry about why carbon dioxide is the end of the line."},

{h:"Connecting the courses"},
{q:"From General Chemistry, think about oxidation states. Why is carbon dioxide the natural endpoint for food carbon?",
 a:"Oxygen is more electronegative than carbon, so in C=O bonds the electrons are pulled toward oxygen. In CO<sub>2</sub>, carbon is bonded only to oxygens and has given up as much electron density as it can. In a carbon hydrogen bond, carbon holds the electrons more evenly. Moving from carbon hydrogen bonds to C=O bonds releases energy, and the cycle catches that energy as electrons on NAD+ and FAD. Energy in biology is electrons falling toward something that wants them more."},
{q:"Most oxidations in the cycle use NAD+, but succinate dehydrogenase uses FAD. Why the different carrier?",
 a:"Succinate to fumarate makes a carbon carbon double bond from a single bond. That oxidation doesn't release enough energy to reduce NAD+. FAD is a better electron acceptor for that kind of step, and it catches two hydrogen atoms, protons and electrons together, to become FADH2. When hydrogen moves, count the electrons: NAD+ takes a hydride with two electrons, and FAD takes two H atoms with one electron each, two electrons total."},
{q:"From Biology I, pyruvate from glycolysis has three carbons, but the cycle takes a two carbon acetyl group. What happens in between?",
 a:"Pyruvate dehydrogenase, in the matrix, removes one carbon as CO<sub>2</sub>, oxidizes what's left and attaches it to coenzyme A. One NADH is made. So of glucose's six carbons, two leave at pyruvate dehydrogenase and four leave in the cycle, two turns, two each. All six end up as the carbon dioxide you breathe out."},
{q:"Pyruvate dehydrogenase and alpha ketoglutarate dehydrogenase both need a cofactor made from thiamine, vitamin B1. Predict which tissue suffers first in thiamine deficiency.",
 a:"The brain. The brain relies heavily on glucose oxidation, and both enzymes sit on that route. Without thiamine, pyruvate can't efficiently enter the cycle and the cycle itself slows. Thiamine deficiency causes Wernicke encephalopathy, with confusion, eye movement problems and unsteady walking, and it's seen especially with chronic alcohol use and malnutrition. That's why thiamine is given before glucose to people at risk."},
{q:"Is the Krebs cycle only for burning sugar?",
 a:"No. It's the shared furnace for all three fuels. Fat is cut into acetyl CoA by beta oxidation, and many amino acids are turned into acetyl CoA or into cycle intermediates like alpha ketoglutarate and oxaloacetate. Whatever you ate, the carbons that get burned for energy pass through this one cycle. That's why it sits in the middle of every metabolism poster."},

{h:"Predicting new cases"},
{q:"Cycle intermediates are also used to build things: citrate for fat, alpha ketoglutarate for amino acids, succinyl CoA for heme. What happens to the cycle if a cell keeps pulling them out?",
 a:"It slows down, because oxaloacetate stops being rebuilt in full. Every molecule pulled out is one less in the circle. Cells refill the cycle with filling reactions. The main one is pyruvate carboxylase, which adds a carbon to pyruvate to make oxaloacetate directly, using biotin. So the cycle is both a furnace and a supply depot, and the cell has to keep restocking it."},
{q:"Fluoroacetate, a poison, is converted into fluorocitrate, which blocks aconitase, the enzyme right after citrate. What builds up, and what happens to NADH production?",
 a:"Citrate builds up, because it can't move on. Everything after the block runs out, so the NADH producing steps stop, and the electron transport chain runs short of electrons. ATP production falls. Tissues with high energy demand, like the heart and brain, fail first."},
{q:"If you label the two carbons of an acetyl group and follow them, do they leave as CO<sub>2</sub> in the same turn they entered?",
 a:"No. The two carbons released in a given turn come from the oxaloacetate part of citrate, not the acetyl that just came in. The acetyl carbons become part of the regenerated oxaloacetate and leave in later turns. But the bookkeeping still balances: two carbons in, two carbons out, every turn. The cycle never gains net carbon from acetyl CoA, which will matter when you ask why humans can't turn fat into glucose."},
{q:"Some brain tumors carry mutations in isocitrate dehydrogenase. The mutant enzyme makes 2 hydroxyglutarate instead of the normal product. Why might one wrong product matter so much?",
 a:"2 hydroxyglutarate resembles alpha ketoglutarate, and many enzymes that modify DNA and histones use alpha ketoglutarate. The look alike interferes with them, which changes which genes are turned on. So a metabolic enzyme ends up affecting gene regulation, and that's linked to how these gliomas develop. It's a real example of a Krebs enzyme mattering in cancer, and the full story is still being studied."},

{h:"MCAT level"},
{mcat:{passage:"Minced muscle tissue was supplied with oxygen and pyruvate. Malonate, a three carbon dicarboxylic acid that resembles succinate, was added to half of the samples. With malonate, oxygen use fell and succinate accumulated. Adding a large excess of succinate partly restored oxygen use. Adding fumarate also restored oxygen use. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which enzyme does malonate most likely inhibit, and how?",
  choices:["A. Aconitase, noncompetitively","B. Succinate dehydrogenase, competitively","C. Citrate synthase, irreversibly","D. Fumarase, competitively"],
  a:"B. Succinate builds up, so the block is at the enzyme that uses succinate. Excess succinate partly overcomes the block, the signature of competitive inhibition. Malonate's resemblance to succinate fits that too. D is wrong because fumarate, the product of the blocked step, bypasses the block, so fumarase must still work."},
 {q:"Why does fumarate restore oxygen use?",
  choices:["A. Fumarate enters the cycle after the blocked step, so the remaining steps can supply electrons","B. Fumarate is an electron acceptor in place of oxygen","C. Fumarate removes malonate from the enzyme","D. Fumarate is a four carbon molecule"],
  a:"A. Fumarate goes to malate and then oxaloacetate, and the malate step makes NADH that feeds the chain. B is wrong because oxygen use rises, so oxygen is still the final acceptor. D is the trap: true, but being four carbons doesn't explain why oxygen use recovers."},
 {q:"In the malonate samples, what happens to the FADH2 made by the cycle?",
  choices:["A. It rises, because succinate accumulates","B. It falls, because the step that reduces FAD is blocked","C. It stays the same, because FADH2 comes from glycolysis","D. It rises, because NADH is converted to FADH2"],
  a:"B. Succinate dehydrogenase is the step that reduces FAD to FADH2 in the cycle. Block it, and that FADH2 isn't made. A confuses a pile up of substrate with a pile up of product. C is wrong because glycolysis makes NADH, not FADH2."},
 {q:"Discrete question. How many NADH and FADH2 come from one glucose by the end of the Krebs cycle, counting glycolysis and pyruvate dehydrogenase?",
  choices:[],
  a:"10 NADH and 2 FADH2. Glycolysis gives 2 NADH. Pyruvate dehydrogenase gives 1 per pyruvate, so 2. The cycle gives 3 NADH and 1 FADH2 per turn, and one glucose makes two turns, so 6 NADH and 2 FADH2. Add them: 2 plus 2 plus 6 is 10 NADH."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what the Krebs cycle is doing.",
 a:"The Krebs cycle takes the two carbon pieces left over from sugar, fat and protein and finishes burning them down to carbon dioxide. Its real job is stripping electrons off those carbons and loading them onto carriers called NADH and FADH2. Those carriers take the electrons to the electron transport chain, which is where most of the cell's ATP is made. It runs as a circle because the molecule that picks up each new two carbon piece is rebuilt at the end. It stops without oxygen, because its carriers can't unload."},
{p:"<b>Notice what we did.</b> We stopped asking what each step is called and asked what happens to the carbons and where their electrons go. Follow the carbons out as CO<sub>2</sub>, follow the electrons onto the carriers, and the circle explains itself."}
]};
