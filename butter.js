window.LESSONS = window.LESSONS || {};
window.LESSONS.butter = {
title: "Why is butter solid and olive oil liquid?",
blocks: [
{p:"Butter sits solid on the counter. Olive oil pours. Both are fat, in the same kitchen, at the same temperature. Your textbook will say something like \"fatty acids with different structures have different melting points.\" Fine, but why? This is one you can reason through in about a minute if you ask the right question. And it explains why your membranes work, why trans fats were taken out of food and why fish in icy water are full of oil."},

{h:"Fundamentals"},
{q:"When a textbook says something differs, what's the question you should be asking yourself?",
 a:"What is it made of, and which of its parts can vary? If a property changes, something in the parts changed. So the first job is to know what a fat is made of."},
{q:"What is a fat made of?",
 a:"Mostly fatty acids. A typical fat is a triacylglycerol: a small backbone called glycerol with three fatty acids attached by ester bonds. So the behavior of the fat comes mostly from its fatty acids."},
{q:"A fatty acid is a carboxyl group at one end and a long chain of carbons covered in hydrogens. What can differ from one fatty acid to the next?",
 a:"Two things, really. How long the chain is, and whether it has double bonds, including how many, where they are and whether they're cis or trans. That's pretty much it, so the answer has to come from one of those."},
{q:"When a solid fat melts, what's being pulled apart?",
 a:"Not covalent bonds. Melting pulls whole molecules away from each other. What holds fat chains to each other is a weak attraction called van der Waals forces, which happen wherever molecules touch closely. Melting means adding enough heat to overcome those attractions."},

{h:"Connecting the courses"},
{q:"So which hold together better: long chains or short ones?",
 a:"Long ones. Longer chains lie side by side and touch along more of their length. More contact means more van der Waals attraction, so you need more heat to pull them apart, and the melting point is higher."},
{q:"From organic chemistry: a cis double bond and a trans double bond. What does each do to the shape of the chain?",
 a:"A cis double bond puts a fixed bend in the chain, because both parts of the chain are on the same side of the double bond and it can't rotate. A trans double bond keeps the chain nearly straight. Most double bonds in natural fats are cis."},
{q:"So what does a cis bend do to how chains pack?",
 a:"It keeps them from stacking. Picture straight pencils in a box: they pack tightly with lots of contact. Now picture bent straws: they can't stack neatly, so they touch less. Less contact means less attraction and a lower melting point. Olive oil is mostly bent, unsaturated chains, so it's liquid. Butter has far more straight, saturated chains, so it's solid."},
{q:"Use Gibbs free energy to say the same thing another way.",
 a:"Melting happens when the gain in disorder, the entropy term, outweighs the attractions holding the chains in place. Straight chains packed tightly have strong attractions, so you need a higher temperature before disorder wins. Bent chains have weaker attractions, so disorder wins at a lower temperature."},

{h:"Predicting new cases"},
{q:"Your cell membranes are built from phospholipids, and their tails are fatty acids. What does this mean for a membrane?",
 a:"The same rules set how fluid the membrane is. A membrane has to be fluid enough for its proteins to move and work, but not so loose that it leaks. More unsaturated, bent tails make it more fluid. More saturated, straight tails make it stiffer. Structure begets function."},
{q:"A bacterium is moved from warm water into the cold, and its membrane starts to stiffen. What should it do?",
 a:"Build its membrane with more unsaturated or shorter fatty acids, which stay fluid in the cold. Bacteria really do this. Fish that live in icy water are rich in unsaturated fats for the same reason, which is why fish oil stays liquid in the fridge."},
{q:"Cholesterol sits in animal cell membranes. What does it do there?",
 a:"It acts as a fluidity buffer. Cholesterol is a stiff, flat ring structure. When it's warm, it slots between the tails and restrains their motion, so the membrane doesn't get too loose. When it's cold, it gets in the way of tails packing tightly, so the membrane doesn't freeze solid. It keeps fluidity in a workable range."},
{q:"Trans fats have a double bond that keeps the chain nearly straight. Predict how they behave, and why they matter for health.",
 a:"They pack almost like saturated fats, so they're solid at room temperature. That's why food makers once partly hydrogenated liquid oils, which created trans fats, to make margarine and shelf stable baked goods. Trans fats raise LDL cholesterol and are linked to heart disease, which is why the United States moved to remove them from the food supply."},

{h:"MCAT level"},
{mcat:{passage:"Bacteria of the same strain are grown at 37 °C and at 15 °C. Researchers extract their membrane lipids and measure the fatty acid tails. Compared with the 37 °C cells, the 15 °C cells have a higher fraction of unsaturated fatty acids and slightly shorter average chain length. When membranes from both groups are tested at 15 °C, they show similar fluidity. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the best explanation for the change in the 15 °C cells?",
  choices:["A. Cold damages the enzymes that make saturated fatty acids","B. The cells adjust their fatty acids to keep their membranes fluid at the lower temperature","C. Unsaturated fatty acids provide more energy in the cold","D. Shorter chains make the membrane stiffer"],
  a:"B. Bent unsaturated chains and shorter chains both pack less tightly, which keeps the membrane fluid in the cold. The passage shows that the membranes end up with similar fluidity, which points to an adjustment, not damage. D has the effect backward."},
 {q:"If the 15 °C membranes were tested at 37 °C, how would their fluidity compare with the 37 °C membranes tested at 37 °C?",
  choices:["A. More fluid","B. Less fluid","C. The same","D. They couldn't form a membrane"],
  a:"A. Membranes built to stay fluid in the cold have looser packing, so at the higher temperature they'll be more fluid than membranes built for that temperature."},
 {q:"Which fatty acid would have the highest melting point?",
  choices:["A. 18 carbons, no double bonds","B. 18 carbons, one cis double bond","C. 18 carbons, two cis double bonds","D. 16 carbons, one cis double bond"],
  a:"A. Same long chain, no bends, so it packs most tightly. Each cis double bond adds a bend and lowers the melting point, and a shorter chain lowers it further. This is stearic acid, a major saturated fat in animal fats such as butter and beef fat."},
 {q:"Discrete question. A cell's membrane gets too fluid. Name two changes to the membrane that would make it stiffer.",
  choices:[],
  a:"Use more saturated, straight tails, and use longer tails. In an animal cell, adding cholesterol would also restrain the tails at higher temperature."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why butter is solid and olive oil isn't.",
 a:"Fats are made of long chains. Straight chains stack together like pencils in a box, and all that contact holds them in place, so the fat is solid. Some chains have a bend in them, and bent chains can't stack neatly. Less contact means they slide past each other, so the fat is a liquid. Butter has lots of straight chains and olive oil has mostly bent ones, and your cells use the same trick to keep their membranes from getting too stiff or too loose."},
{p:"<b>Notice what we did.</b> The question that unlocked it was: what is it made of, and what can vary? That one question works on almost anything a textbook says differs."}
]};
