window.LESSONS = window.LESSONS || {};
window.LESSONS.a4q14 = {
title: "What is a phospholipid, and why does it form a membrane?",
blocks: [
{p:"Every cell you've ever studied, from a bacterium to a neuron, is wrapped in a membrane only two molecules thick. Nobody builds it brick by brick. Drop the right molecules into water and they assemble a membrane on their own, and if you poke a hole in it, it seals itself. How does a molecule \"know\" how to build a wall? It doesn't. Water does the building. Let's see how."},

{h:"Fundamentals"},
{q:"What is a phospholipid made of?",
 a:"Take it apart. Start with glycerol, the same three carbon backbone as in fat. Two of its carbons carry fatty acid tails attached by ester bonds. The third carbon carries a phosphate group, and the phosphate is usually linked to a small polar or charged molecule, like choline, ethanolamine, serine or inositol. So it's like a triacylglycerol with one tail swapped for a charged head."},
{q:"Which part of a phospholipid likes water, and which part doesn't?",
 a:"The head, with its charged phosphate and polar group, interacts happily with water. The two tails are long hydrocarbon chains, nonpolar, and can't hydrogen bond with water. A molecule with both a water loving part and a water avoiding part is called amphipathic. That split personality is the whole story."},
{q:"Put phospholipids in water. Why do the tails end up hidden together?",
 a:"Because of water, not because the tails attract each other much. Water molecules next to a nonpolar tail can't hydrogen bond with it, so they're forced into a more ordered cage around it. That costs entropy. When tails cluster together, fewer water molecules are trapped in cages, and water's entropy goes up. This is the hydrophobic effect. Water always wins: it pushes the nonpolar parts together to free itself."},
{q:"Why a bilayer, two layers back to back, rather than a ball?",
 a:"Shape. A phospholipid's head and two tails are about the same width, so the molecule is roughly a cylinder. Cylinders pack side by side into a flat sheet. To hide the tails on both sides, two sheets face tail to tail, with heads facing water on each side. A molecule with one tail is more like a cone, and cones pack into a ball called a micelle. Structure begets function: two tails make a sheet."},

{p:"Okay, so the bilayer forms itself. But a flat sheet still has edges, and edges expose tails to water. What does water do about that?"},

{h:"Connecting the courses"},
{q:"Why does a bilayer close into a sealed sphere, and why does a small tear seal itself?",
 a:"At the edge of a sheet, tails are exposed to water, which is unfavorable. Curving the sheet around until the edges meet removes the edge completely. That closed sphere is a vesicle. A tear exposes tails again, so the lipids flow back together to cover it. No enzyme or ATP needed, because the closed state is lower in free energy."},
{q:"From General Chemistry, ΔG equals ΔH minus TΔS. The lipids end up more ordered in a bilayer. How can forming a bilayer still be downhill?",
 a:"You have to count the whole system, including water. The lipids lose some freedom, but many more water molecules are released from their ordered cages. That gain in water's entropy is larger, so total ΔS is positive and ΔG is negative. The common wrong answer is that strong bonds hold the bilayer together. There are no covalent bonds between the lipids at all. It's held together by water pushing, plus weak van der Waals contacts between tails."},
{q:"What can cross a bilayer by itself, and what can't?",
 a:"Think about the oily middle. Small nonpolar molecules like oxygen and carbon dioxide dissolve into it and slip through. Water crosses slowly. Ions like sodium and potassium, and large polar molecules like glucose, are blocked, because pulling a charged ion out of water into the oily core costs too much energy. That's why cells need channels and transporters, which you met in Biology I."},
{q:"How do fatty acid tails affect how fluid a membrane is?",
 a:"Saturated tails are straight and pack tightly, making the membrane stiffer. Unsaturated tails with cis double bonds have kinks, which keep them from packing, so the membrane stays fluid. Shorter tails also mean fewer contacts and more fluidity. Many bacteria change their tail composition as temperature changes, adding more unsaturated tails in the cold, which keeps their membranes at a workable fluidity."},

{q:"Why are membrane proteins that cross the bilayer usually built with a stretch of nonpolar amino acids?",
 a:"The middle of the bilayer is oily, about as wide as a stretch of roughly twenty amino acids coiled into a helix. Nonpolar side chains face the lipid tails comfortably, while charged ones would be pushed out by the same hydrophobic effect that built the membrane. So you can often spot a membrane crossing segment just by reading the protein sequence."},

{h:"Predicting new cases"},
{q:"A red blood cell has no nucleus and no organelles. What does it tell you that it still has an intact membrane?",
 a:"The plasma membrane doesn't need internal machinery to hold its shape as a barrier. Once it's built, the bilayer stays sealed because of the hydrophobic effect. That's part of why red blood cell membranes were one of the first membranes studied in detail: you can break the cell open, let the contents leak out, and the membranes reseal as empty shells called ghosts."},
{q:"Phosphatidylserine is normally kept on the inner face of the plasma membrane. In a cell undergoing apoptosis, it appears on the outer face. Why would that matter?",
 a:"The two faces of a membrane aren't identical, and cells use enzymes to keep certain lipids on one side. When a cell is dying by apoptosis, phosphatidylserine on the outside acts as an \"eat me\" signal, and macrophages engulf the cell. Lipids aren't just a wall; where they sit can carry information."},
{q:"Many snake venoms contain phospholipase A2, an enzyme that cuts one fatty acid tail off a phospholipid. Predict what that does to cell membranes.",
 a:"Cutting off one tail turns a cylinder into a cone, a lysophospholipid. Cones prefer to form micelles, not sheets, so they act like detergent and destabilize the bilayer. Membranes of cells such as muscle and blood cells can break down. Change the shape, change the assembly."},
{q:"Premature babies often lack enough lung surfactant, a mixture rich in phospholipids, and they have trouble breathing. Why would a phospholipid help a lung?",
 a:"The air sacs of the lung are lined with a thin film of water. Water's surface tension pulls inward and tends to collapse the tiny sacs. Surfactant phospholipids sit at the air water surface with heads in the water and tails in the air, which lowers surface tension so the sacs stay open with less effort. That's neonatal respiratory distress syndrome, and it's treated in part by giving surfactant."},

{q:"Lipid nanoparticles are used to deliver mRNA vaccines. Why wrap mRNA in lipids at all?",
 a:"mRNA is large and covered in negatively charged phosphates, so it can't cross a cell membrane on its own, and enzymes outside cells break it down quickly. Packaging it in lipids protects it and lets the particle be taken into cells, where the mRNA is released. It's the same lesson again: charge can't cross oil, so you hide the charge."},

{h:"MCAT level"},
{mcat:{passage:"A student prepares three samples in water. Sample 1 contains a phospholipid with two 16 carbon tails. Sample 2 contains the same phospholipid after treatment with phospholipase A2, which removes one tail. Sample 3 contains a mixture of the phospholipid and a dye that is trapped only inside closed compartments. Sample 1 forms closed vesicles. Sample 2 forms small spherical particles with no internal water. In Sample 3, the dye stays trapped until a small amount of Sample 2 material is added, after which dye leaks out. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What structures most likely formed in Sample 2?",
  choices:["A. Micelles","B. Bilayer vesicles","C. Triacylglycerol droplets","D. Protein channels"],
  a:"A. One tailed lipids are cone shaped and pack into spheres with tails in the center and no water inside, which is a micelle. B is what two tailed lipids form. C is wrong because removing a tail doesn't make triacylglycerol."},
 {q:"Why did dye leak from Sample 3 after Sample 2 material was added?",
  choices:["A. One tailed lipids insert into the bilayer and disrupt its packing","B. Sample 2 material contains phosphate","C. The dye was degraded by phospholipase","D. Vesicles always leak over time"],
  a:"A. Cone shaped lipids don't fit a flat bilayer and act like detergent. B is the true but doesn't answer the question trap: lysophospholipids do contain phosphate, but so do the intact phospholipids, so phosphate can't explain the leak. C is wrong because phospholipase acts on lipids, not dye. D ignores that the dye stayed trapped until the addition."},
 {q:"Which force is chiefly responsible for vesicle formation in Sample 1?",
  choices:["A. The increase in entropy of water when tails cluster","B. Covalent bonds between neighboring lipids","C. Hydrogen bonds between fatty acid tails","D. Ionic bonds between tails"],
  a:"A. The hydrophobic effect is driven by water's entropy. B and D are wrong because the tails form no covalent or ionic bonds. C is tempting because hydrogen bonding sounds important, but hydrocarbon tails can't hydrogen bond."},
 {q:"Discrete question. Rank these from fastest to slowest at crossing a pure phospholipid bilayer: O2, glucose, Na+.",
  choices:[],
  a:"O2, then glucose, then Na+. Oxygen is small and nonpolar, so it dissolves into the oily core. Glucose is polar and large, so it crosses very slowly. Na+ is charged and tightly surrounded by water, so pulling it into the core costs the most energy. Charge is the biggest barrier of all."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a phospholipid is and why it forms a membrane.",
 a:"A phospholipid has a charged head that likes water and two oily tails that don't. In water, the tails get pushed together because water molecules are freer when they don't have to surround the oily parts. Because the molecule is shaped like a cylinder, the easiest way to hide the tails is two flat layers back to back, heads out and tails in. That sheet closes into a sealed bubble and heals small tears by itself. That's a cell membrane, built by water rather than by any machine."},
{p:"<b>Notice what we did.</b> We asked what water wants and then looked at the molecule's shape. The hydrophobic effect tells you the tails hide; the shape tells you whether they form a sheet or a ball."}
]};
