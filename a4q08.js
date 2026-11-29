window.LESSONS = window.LESSONS || {};
window.LESSONS.a4q08 = {
title: "What is a fatty acid?",
blocks: [
{p:"Butter, olive oil, the membrane around every one of your cells, and the energy that keeps you going overnight all depend on one kind of molecule. It's simple to draw: a long tail of carbons with an acid at one end. Yet that simple shape does three very different jobs: it stores energy, it builds walls, and in some forms it sends signals. So the question isn't just \"what is it.\" It's \"what about this shape lets it do all of that?\""},

{h:"Fundamentals"},
{q:"Take a fatty acid apart. What two parts does it have?",
 a:"A carboxylic acid group, COOH, at one end, and a long hydrocarbon tail, a chain of carbons with hydrogens attached, usually 12 to 24 carbons long. Palmitic acid has 16 carbons and stearic acid has 18. The acid end likes water and the tail avoids it."},
{q:"What is the acid end like at the pH of your body?",
 a:"The carboxylic acid group gives up its proton at body pH, because the pH is well above the group's pKa. So in the body it's mostly a carboxylate, a COO group carrying a negative charge. That's why you'll see names like palmitate instead of palmitic acid. Same molecule, the form that matches body pH."},
{q:"What does saturated mean, and what does unsaturated mean?",
 a:"Saturated means every carbon in the tail has as many hydrogens as it can hold: only single bonds between carbons. Unsaturated means the tail has one or more carbon carbon double bonds, so some hydrogens are missing. Oleic acid, the main fatty acid in olive oil, has 18 carbons and one double bond."},
{q:"Why are most animal fats solid at room temperature while most plant oils are liquid?",
 a:"Shape. A saturated tail is straight, so tails pack tightly side by side, held by many weak van der Waals contacts, like pencils in a box. Natural double bonds are usually cis, which puts a kink in the tail. Kinked tails can't pack tightly, so they're held together less well and melt at lower temperatures. Butter is rich in saturated tails, and olive oil in kinked ones. Structure begets function."},

{p:"So far that's the structure. Now the big claim you've heard: fat holds more than twice as much energy per gram as sugar. Let's see if the structure explains it."},

{h:"Connecting the courses"},
{q:"From General Chemistry, carbon and hydrogen have similar electronegativity, while oxygen pulls electrons hard. Use that to explain why fat holds about 9 kilocalories per gram and sugar about 4.",
 a:"In a fatty acid tail, nearly every carbon is bonded only to carbon and hydrogen, so its electrons are shared fairly evenly and sit high in energy. In glucose, every carbon already has an oxygen pulling on its electrons; the sugar is already partly oxidized. When either fuel is burned, electrons fall toward oxygen. Energy in biology is electrons falling toward something that wants them more, and a fatty acid's electrons have farther to fall. Fat is also stored with little water, which helps the per gram comparison too."},
{q:"How are fatty acids stored, and what bond holds them?",
 a:"As triglycerides, also called triacylglycerols: three fatty acids attached to one glycerol through ester bonds. Each ester forms when a fatty acid's COOH joins an OH on glycerol, releasing a water, a dehydration reaction like those in Biology I. The charged acid ends are hidden in the ester bonds, so a triglyceride is almost entirely nonpolar and clumps into oil droplets in fat cells."},
{q:"Why are fatty acids almost always an even number of carbons long?",
 a:"Because cells build them two carbons at a time. Fatty acid synthesis adds two carbon units, starting from acetyl CoA and using malonyl CoA as the donor. And beta oxidation, in the mitochondria, takes them apart two carbons at a time, as acetyl CoA. Two in, two out."},
{q:"Each round of beta oxidation makes one FADH<sub>2</sub> and one NADH. Follow the electrons: where do they come from and where do they go?",
 a:"They come from the carbon hydrogen bonds of the tail. In the first oxidation, FAD catches two hydrogen atoms, two protons and two electrons, forming a double bond in the tail. In the second, NAD+ catches a hydride, a proton with two electrons, and another proton is released as H+. When hydrogen moves, count the electrons. Both carriers then hand their electrons to the electron transport chain, and they end up on oxygen, making water."},

{q:"Why does the body store fatty acids as triglycerides instead of as free fatty acids?",
 a:"Free fatty acids have a charged head and an oily tail, so they act like detergents and can disrupt membranes at high levels. Tying all three acid groups into ester bonds makes a neutral, nonpolar triglyceride that packs into a droplet without harming the cell. Storage is safer when the reactive end is capped."},

{h:"Predicting new cases"},
{q:"Fatty acids are poorly soluble in water. How do they travel in the blood, then?",
 a:"Free fatty acids ride bound to albumin, a blood protein with pockets that hold the tails. Triglycerides travel packaged inside lipoprotein particles, such as chylomicrons after a meal, with a coat of phospholipids and proteins around an oily core. Water always wins, so anything oily in the blood needs a carrier or a package."},
{q:"Your cell membranes are made of phospholipids, each with two fatty acid tails. Predict how a membrane made of more unsaturated tails would behave.",
 a:"It would be more fluid. Kinked tails pack loosely, so the membrane stays flexible and its proteins can move. More saturated, straighter tails pack tightly and make a stiffer membrane. That's why fatty acid composition matters for how membranes work, not just for nutrition."},
{q:"Soap is made by boiling fat with a strong base. Using what you know, predict what soap molecules are.",
 a:"The base breaks the ester bonds of triglycerides, a reaction called saponification, releasing glycerol and fatty acid salts, the carboxylate form. Those salts are soap. In water they form micelles, with tails pointing inward around grease and charged heads facing out toward the water. That's how soap lifts oil off your hands. Bile salts in your gut work in a similar way on dietary fat."},
{q:"Is it true everywhere? Can a red blood cell burn fatty acids for energy?",
 a:"No. Beta oxidation happens in mitochondria, and red blood cells have none. They rely entirely on glycolysis. Even the brain gets little of its energy from fatty acids directly. Fat is a huge energy store, but only cells with mitochondria and enough oxygen can use it."},

{q:"Medium chain fatty acids, about 8 to 12 carbons long, can enter mitochondria without the carnitine shuttle that long chain fatty acids need. Predict why that matters for someone with a carnitine transport defect.",
 a:"Long chain fatty acids need carnitine to cross the inner mitochondrial membrane, so a carnitine defect blocks their beta oxidation and can cause low blood glucose and muscle weakness during fasting. Medium chain fatty acids bypass that step, so they can still be burned. That's the reasoning behind using medium chain fats in some of these disorders, under medical care."},

{h:"MCAT level"},
{mcat:{passage:"Bacteria are grown at two temperatures, 37 degrees Celsius and 15 degrees Celsius. After growth, the fatty acids in their membrane phospholipids are analyzed. Bacteria grown at 15 degrees have a higher proportion of unsaturated fatty acids and slightly shorter average chain length than bacteria grown at 37 degrees. Membrane fluidity measured at each growth temperature is similar for the two cultures. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the most likely purpose of the change in fatty acids at 15 degrees?",
  choices:["A. To store more energy","B. To keep the membrane fluid at a lower temperature","C. To make the membrane less permeable to water","D. To increase the number of ester bonds"],
  a:"B. Cold makes membranes stiffer. More kinked, unsaturated tails and shorter tails pack less tightly, which offsets the cold and keeps fluidity similar, as the data show. A is tempting because fatty acids do store energy, but membrane fatty acids aren't the cell's energy store here."},
 {q:"Why do shorter fatty acid tails increase fluidity?",
  choices:["A. They have more double bonds","B. They make fewer van der Waals contacts with neighboring tails","C. They are more acidic","D. They are more soluble in water"],
  a:"B. Shorter tails have less length along which to contact neighbors, so they're held together less strongly. A confuses chain length with unsaturation, which are separate variables in the passage."},
 {q:"Which statement about the 15 degree bacteria is true but does NOT explain the result?",
  choices:["A. Unsaturated tails have cis kinks","B. Shorter tails pack less tightly","C. Fatty acids are made two carbons at a time","D. Kinked tails lower the membrane's melting temperature"],
  a:"C. It's true that fatty acids are built two carbons at a time, but that says nothing about why the cold grown bacteria change their tails. A, B and D each help explain the higher fluidity."},
 {q:"Discrete question. Palmitate has 16 carbons. How many rounds of beta oxidation does it take, and how many acetyl CoA, FADH<sub>2</sub> and NADH result?",
  choices:[],
  a:"Seven rounds. Each round cuts off two carbons, but the last round splits a four carbon piece into two acetyl CoA, so 16 carbons need 7 cuts. That gives 8 acetyl CoA, 7 FADH<sub>2</sub> and 7 NADH. A common wrong answer is 8 rounds, from dividing 16 by 2 without noticing that the last cut makes two products."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a fatty acid is.",
 a:"A fatty acid is a long chain of carbons covered in hydrogens, with an acid group at one end. The tail avoids water and the acid end likes it, so fatty acids can line up to build cell membranes. Straight, saturated tails pack tightly and make solid fats like butter, while kinked, unsaturated tails make liquid oils. Because their carbons carry so many hydrogens and so little oxygen, fatty acids hold more than twice the energy of sugar per gram. Your body stores them three at a time on glycerol as triglycerides, and breaks them down two carbons at a time in mitochondria."},
{p:"<b>Notice what we did.</b> We took the molecule apart into a polar head and a nonpolar tail, then asked which part could vary: length and double bonds. Those two variables explained melting, membranes and energy."}
]};
