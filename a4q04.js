window.LESSONS = window.LESSONS || {};
window.LESSONS.a4q04 = {
title: "Why do cells store glycogen instead of free glucose?",
blocks: [
{p:"After a big pasta dinner, your liver takes in a flood of glucose and saves it for later. You'd think the simplest plan would be to keep it as glucose, the exact molecule it'll need. Instead, the liver spends energy stringing tens of thousands of glucose units into one giant branched molecule, glycogen, and then spends more energy taking it apart later. Why pay twice? There has to be a problem with free glucose. Let's find it."},

{h:"Fundamentals"},
{q:"What is glycogen, in plain words?",
 a:"Glycogen is the animal storage form of glucose: one very large, highly branched molecule made of many thousands of glucose units. The chains are linked by alpha 1,4 glycosidic bonds, with alpha 1,6 bonds at the branch points. It's stored mainly in the liver and in skeletal muscle, as granules in the cytosol."},
{q:"From Biology I, what does osmosis depend on: the size of dissolved particles or the number?",
 a:"The number. Osmotic pressure depends on how many dissolved particles there are, not how big each one is. One glucose counts as one particle. One glycogen molecule with twenty thousand glucose units also counts as one particle."},
{q:"So what would happen if the liver stored all that glucose free in the cytosol?",
 a:"The solute concentration inside the cell would soar, and water would rush in by osmosis. Water always wins. The cell would swell and could burst. Packing the same glucose into a few big glycogen molecules stores the energy with almost no osmotic effect."},
{q:"Is osmosis the only problem with free glucose in the liver?",
 a:"No. Liver cells have GLUT2 transporters that let glucose move in and out freely, following its gradient. Free glucose wouldn't stay put; it would leak back out whenever blood glucose dropped a little. Glycogen can't cross the membrane, so it stays where it's stored until the cell decides to release it."},

{p:"So glycogen solves two problems at once: it keeps water from flooding the cell, and it keeps the glucose from leaking away. Now look at the shape, because the branches aren't decoration."},

{h:"Connecting the courses"},
{q:"Glycogen phosphorylase removes glucose units only from the nonreducing ends of chains. Why does heavy branching matter, then?",
 a:"Every branch adds another nonreducing end. A highly branched glycogen molecule has many ends, so many enzymes can chew at once, releasing glucose quickly when it's needed. An unbranched chain the same size would have just one end to work on. Branching also makes glycogen more soluble. Structure begets function."},
{q:"Phosphorylase breaks the bond with phosphate instead of water, releasing glucose 1 phosphate. Why is that a smart move?",
 a:"Glucose 1 phosphate is easily converted to glucose 6 phosphate, which enters glycolysis directly. If the cell used water instead, it would get free glucose and then have to spend an ATP at hexokinase to put a phosphate back on. Using phosphate saves that ATP, and the charged sugar phosphate can't leak out of the cell."},
{q:"Liver glycogen feeds the blood. Muscle glycogen feeds only the muscle. What enzyme makes the difference?",
 a:"Glucose 6 phosphatase. The liver has it, so it can remove the phosphate and release free glucose into the blood to keep blood glucose steady between meals. Muscle lacks it, so its glucose 6 phosphate stays trapped inside and goes straight into glycolysis to power contraction. Same storage molecule, different jobs, set by one enzyme."},
{q:"Why not store everything as fat, which holds more than twice the energy per gram?",
 a:"Fat is a better long term store, and glycogen is heavy because it's hydrated, carrying several grams of water per gram. But glycogen has advantages fat can't match. It releases glucose fast. Its glucose can make ATP by glycolysis without oxygen. And the liver can release it as glucose for the brain and red blood cells. In animals, fatty acids can't be converted into a net amount of glucose. So the body keeps a fast, modest glucose reserve in glycogen and a large slow reserve in fat."},

{q:"Building glycogen uses UDP glucose, made with energy from UTP. Why does linking glucose units cost energy at all?",
 a:"Making a glycosidic bond directly from two free sugars is uphill, because hydrolysis, the reverse, is downhill. So the cell first activates glucose by attaching it to UDP, and the pyrophosphate released in that step is broken down, which pulls the whole process downhill. If a step is uphill, ask what pays for it. Here it's a nucleotide triphosphate."},

{h:"Predicting new cases"},
{q:"A child has a deficiency of glucose 6 phosphatase, called von Gierke disease. Predict what happens a few hours after a meal.",
 a:"The liver can make glycogen and break it to glucose 6 phosphate, but it can't release free glucose. So blood glucose drops dangerously during fasting. Glucose 6 phosphate builds up inside liver cells and gets pushed into glycogen storage and glycolysis, so the liver enlarges with glycogen and lactate rises in the blood."},
{q:"Someone with McArdle disease lacks the muscle form of glycogen phosphorylase. Predict their symptoms.",
 a:"Their muscles can't break down glycogen for quick fuel, so brief intense exercise causes early fatigue, pain and cramps. Their blood glucose stays normal while fasting, because the liver has its own phosphorylase. And during exercise, lactate in the blood barely rises, since muscle glycogen isn't feeding glycolysis."},
{q:"Is glycogen storage true everywhere? What does a potato do?",
 a:"Plants use starch instead, stored in plastids such as amyloplasts in a potato. Starch solves the same osmotic problem in the same way: pack many glucose units into big polymers. Many bacteria and fungi store glycogen too. Different organisms, same physics."},
{q:"Insulin promotes glycogen synthesis, and glucagon tells the liver to break it down. Why should glucagon act on the liver but not on muscle?",
 a:"Glucagon's job is to raise blood glucose when it's low. Only the liver can release glycogen's glucose into the blood, because only the liver has glucose 6 phosphatase. Muscle glycogen breakdown is triggered instead by epinephrine and by contraction itself, matching muscle's job of fueling its own work."},

{q:"In Pompe disease, a lysosomal enzyme that breaks down glycogen is missing. Predict where the problem shows up.",
 a:"Cells normally send a small amount of glycogen to lysosomes for breakdown. Without that enzyme, glycogen builds up inside lysosomes, especially in muscle, including heart muscle in the infant form. Unlike von Gierke disease, fasting blood glucose is usually not the main problem, because the cytosolic pathway still works. Where the enzyme lives decides what the disease looks like."},

{h:"MCAT level"},
{mcat:{passage:"Two adults perform a brief, intense hand grip exercise. Blood lactate and blood ammonia are measured before and after. In a healthy volunteer, both lactate and ammonia rise after exercise. In a patient with suspected glycogen storage disease, ammonia rises normally but lactate barely changes. The patient's fasting blood glucose is normal. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which enzyme is most likely deficient in the patient?",
  choices:["A. Liver glucose 6 phosphatase","B. Muscle glycogen phosphorylase","C. Lactate dehydrogenase in red blood cells","D. Pancreatic amylase"],
  a:"B. The muscle can't break down glycogen, so glycolysis during exercise has little fuel and makes little lactate. A is ruled out because fasting glucose is normal, while glucose 6 phosphatase deficiency causes fasting hypoglycemia. D digests dietary starch and has nothing to do with stored glycogen."},
 {q:"Why does ammonia rise normally in the patient?",
  choices:["A. Ammonia comes from glycogen","B. Ammonia production during exercise doesn't depend on glycogen breakdown","C. The patient's liver is failing","D. Ammonia replaces lactate"],
  a:"B. In exercising muscle, ammonia comes mainly from breakdown of AMP during heavy ATP use, not from glycogen. A normal ammonia rise shows the patient really did exercise hard, which makes the flat lactate meaningful. That's why both are measured."},
 {q:"Why does the patient have normal fasting blood glucose?",
  choices:["A. Muscle glycogen is the main source of blood glucose","B. The liver uses a separate phosphorylase and has glucose 6 phosphatase","C. Glycogen is stored only in muscle","D. Glycogen is a branched polymer"],
  a:"B. The liver form of the enzyme is made from a different gene and still works, and the liver can release free glucose. A is wrong because muscle can't release glucose into the blood. D is a true statement that doesn't answer the question: branching speeds breakdown, but it says nothing about why the liver still works."},
 {q:"Discrete question. A cell holds 200,000 glucose units of stored energy. Compare the number of dissolved particles if they're stored as free glucose versus as glycogen molecules of 20,000 units each.",
  choices:[],
  a:"Free glucose gives 200,000 particles. As glycogen, 200,000 divided by 20,000 gives 10 particles. That's a 20,000 fold drop in particle number for the same stored glucose, and osmotic pressure depends on particle number, so the osmotic load almost disappears."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why cells store glycogen instead of free glucose.",
 a:"Water moves toward wherever there are more dissolved particles, and every free glucose counts as one. If a liver cell stored all its sugar as free glucose, water would rush in and the cell could swell and burst, and the glucose could leak back out. Linking thousands of glucose units into one big glycogen molecule stores the same fuel as just one particle. Glycogen is heavily branched, so enzymes can pull glucose off many ends at once when you need it fast. The liver uses its glycogen to feed the blood, and muscles keep theirs for themselves."},
{p:"<b>Notice what we did.</b> When the cell seemed to be doing extra work for nothing, we asked what would go wrong with the simple plan. Osmosis, from Biology I, answered it. When a design looks wasteful, look for the problem it solves."}
]};
