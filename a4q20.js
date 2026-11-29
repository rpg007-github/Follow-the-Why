window.LESSONS = window.LESSONS || {};
window.LESSONS.a4q20 = {
title: "What is a micelle?",
blocks: [
{p:"You wash a greasy pan. Plain water just rolls off the grease. Add a drop of dish soap and the grease lifts away. What happened? The soap didn't break the grease into new chemicals. It hid the grease inside tiny structures that water is happy to carry. Those structures are micelles, and the same idea explains how you absorb fat, how lab detergents break open cells, and why soap works against some viruses. Let's build one from scratch."},

{h:"Fundamentals"},
{q:"What kind of molecule makes a micelle?",
 a:"An amphipathic one, meaning part of it likes water and part doesn't. A soap molecule is a good example: a fatty acid salt with a long hydrocarbon tail and a charged carboxylate head. The head interacts with water. The tail is nonpolar and can't hydrogen bond with water."},
{q:"What does a micelle look like?",
 a:"A tiny sphere, a few nanometers across. The tails point inward, packed together in an oily core. The heads point outward, touching the water. There's no water inside. The common wrong answer is that a micelle is a little bubble with water inside. That's a vesicle, made of a bilayer. A micelle is oily all the way to the center."},
{q:"Why do the tails cluster in the middle?",
 a:"Because of water. Water next to a nonpolar tail is forced into an ordered cage around it, which lowers water's entropy. When tails gather into a core, fewer water molecules are caged, and water's entropy goes up. The hydrophobic effect drives the whole assembly. Water always wins. The tails aren't strongly attracted to each other; they're pushed together."},
{q:"How does a micelle remove grease?",
 a:"Grease is nonpolar, so it dissolves into the oily core of the micelle. The charged heads on the outside keep the micelle happy in water. Now the grease is wrapped up in a water friendly package, and rinsing carries it away. Soap doesn't change the grease chemically. It hides it."},

{p:"So far so good. But why do some molecules make micelles and others, like the phospholipids in your membranes, make bilayers? The answer is shape."},

{h:"Connecting the courses"},
{q:"A soap has one tail. A phospholipid has two. Why does that change what they build?",
 a:"Structure begets function. A single tailed molecule has a big head relative to its tail, so it's shaped like a cone. Cones pack together naturally into a sphere, points inward. A two tailed phospholipid is about as wide at the tail end as at the head, roughly a cylinder. Cylinders pack into flat sheets, which form bilayers. So one tail tends toward micelles; two tails tend toward bilayers."},
{q:"If you add soap to water a little at a time, micelles don't form right away. Why not?",
 a:"At very low concentrations, soap molecules stay as single molecules, some sitting at the water surface with tails sticking into the air. Only above a certain concentration, called the critical micelle concentration, do they start assembling into micelles. Above it, any additional soap mostly goes into new micelles, while the amount of single molecules stays about the same. Each detergent has its own critical micelle concentration."},
{q:"How do bile salts use micelles to absorb fat?",
 a:"After lipase breaks down fat in the small intestine, the products, free fatty acids and monoacylglycerols, are still oily. Bile salts combine with them into mixed micelles. Those micelles carry the fat products across the watery layer next to the intestinal wall, where the products leave the micelle and enter the cells. Vitamins A, D, E and K ride along too, which is why bile problems can cause vitamin deficiencies."},
{q:"In the lab, detergents like SDS are used to break open cells and to run proteins on gels. Why does a detergent dissolve a membrane?",
 a:"Detergent molecules are cone shaped and insert into the bilayer. At high enough levels, they pull the membrane lipids and membrane proteins into mixed micelles, and the sheet falls apart. SDS also binds along unfolded proteins and coats them with negative charge, so in SDS PAGE they separate mainly by size. Milder detergents can pull membrane proteins out while keeping them folded, so scientists can study them."},

{q:"Why is a fatty acid a good soap at high pH but a poor one at low pH?",
 a:"At high pH, the carboxylic acid head loses its proton and becomes a charged carboxylate, which water loves. At low pH, it keeps its proton, so the head is neutral and much less water loving. The molecule then behaves more like an oil than a detergent. When hydrogen moves, count the electrons: here a bare H+ leaves, carrying no electrons, and leaves a negative charge behind."},

{h:"Predicting new cases"},
{q:"Soap works poorly in hard water, which contains a lot of calcium and magnesium ions, and leaves a scum. Why?",
 a:"Calcium and magnesium are positively charged ions with a charge of two plus. Each can bind two soap heads, bridging them into a salt that doesn't dissolve. That insoluble salt is the scum. Those soap molecules are no longer free to form micelles, so less is available to lift grease. Water softeners swap those ions for sodium, whose salts of fatty acids stay soluble."},
{q:"Why is handwashing with soap effective against enveloped viruses, such as influenza and coronaviruses?",
 a:"An enveloped virus is wrapped in a lipid bilayer taken from the host cell. Soap molecules insert into that bilayer and pull it apart into micelles, much like a lab detergent does. Without its envelope, the virus can't infect cells. Soap also helps lift viruses off skin so water can rinse them away. Is it true for every virus? No: viruses without an envelope are not destroyed this way, though washing still helps remove them."},
{q:"Some drug molecules are so nonpolar that they barely dissolve in blood. How could micelles help deliver them?",
 a:"A nonpolar drug can be dissolved in the oily core of a micelle, and the water friendly outside keeps the whole package suspended in water. That way the drug can be carried in an IV solution. The tradeoff is that a micelle can only carry nonpolar cargo in its core. For a water soluble drug, you'd need a vesicle with a watery inside instead."},
{q:"If you put soap in oil instead of water, what would you expect?",
 a:"The arrangement flips. In oil, the tails are happy, but the charged heads aren't. So the heads cluster in the center, often around a tiny droplet of water, and the tails point out into the oil. That's called a reverse micelle. The rule never changes: whatever doesn't fit the surroundings gets hidden in the middle."},

{q:"Why does a single tailed lysophospholipid cause trouble in a cell membrane, while a normal phospholipid doesn't?",
 a:"Removing one tail turns the cylinder into a cone, and cones prefer micelles over sheets. So lysophospholipids act like built in detergents, loosening the bilayer. Cells keep them at low levels, and some venoms work in part by making them. Same rule: shape decides the structure."},

{h:"MCAT level"},
{mcat:{passage:"A student adds increasing amounts of a single tailed detergent to water and measures surface tension and how much of a nonpolar dye dissolves. At low detergent levels, surface tension falls as detergent is added, and almost no dye dissolves. Above a certain detergent level, surface tension stops changing, and dye solubility increases sharply as more detergent is added. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What happens at the detergent level where surface tension stops changing?",
  choices:["A. Micelles begin to form","B. The detergent precipitates","C. A bilayer forms across the surface","D. The dye reacts with the detergent"],
  a:"A. This is the critical micelle concentration. Above it, new detergent mostly forms micelles instead of crowding the surface, so surface tension levels off. B is wrong because solubility of the dye increases rather than drops. C is unlikely for a single tailed detergent."},
 {q:"Why does dye solubility jump above that level?",
  choices:["A. The nonpolar dye dissolves into the oily cores of micelles","B. The detergent makes water more polar","C. The detergent is amphipathic","D. The dye becomes charged"],
  a:"A. Micelle cores give the dye a nonpolar place to go. C is the true but doesn't answer the question trap: the detergent is amphipathic, but that's true at all concentrations, so it doesn't explain the sudden jump. B and D aren't supported."},
 {q:"If the experiment were repeated with a two tailed phospholipid instead, what would most likely form at high concentrations?",
  choices:["A. Bilayer vesicles","B. Micelles identical to those of the detergent","C. A single large oil droplet","D. Nothing; phospholipids are fully water soluble"],
  a:"A. Two tails give a roughly cylindrical shape, which packs into sheets that close into vesicles. B ignores the shape difference. D is wrong because phospholipid tails are nonpolar."},
 {q:"Discrete question. A micelle and a vesicle are both spheres made of amphipathic molecules. Which one could carry a water soluble drug inside it, and why?",
  choices:[],
  a:"The vesicle. A vesicle is a bilayer enclosing a watery interior, so a water soluble drug can be trapped inside. A micelle has an oily core with no water, so it can only carry nonpolar cargo. Same ingredients in spirit, very different insides."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a micelle is.",
 a:"A micelle is a tiny ball made of molecules that have one end that likes water and one end that doesn't, like soap. In water, the water avoiding tails huddle together in the middle and the water loving heads face out. Grease and other oily things can hide in that oily middle, which is how soap lifts grease off a pan. Your body uses micelles made from bile to absorb fat from food. They form because water pushes the oily parts together, not because the oily parts attract each other."},
{p:"<b>Notice what we did.</b> We asked what water wants and then looked at the molecule's shape. Those two questions together predict whether you get a micelle, a bilayer or a reverse micelle."}
]};
