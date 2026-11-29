window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q11 = {
title: "What happens to the nitrogen in protein?",
blocks: [
{p:"When you burn sugar or fat, the leftovers are carbon dioxide and water. Easy: you breathe one out and pee or sweat the other. But protein is different. Every amino acid carries at least one nitrogen, and nitrogen can't leave as CO<sub>2</sub>. If you eat a big steak, your body has a nitrogen problem to solve. And the simplest form of waste nitrogen, ammonia, is toxic to the brain. So the real question is: how does the body get rid of nitrogen without poisoning itself along the way?"},

{h:"Fundamentals"},
{q:"Where is the nitrogen in an amino acid?",
 a:"In the amino group, attached to the alpha carbon, the carbon next to the carboxylic acid. Some amino acids have extra nitrogen in their side chains, like lysine, arginine, glutamine and histidine. When an amino acid is burned for energy, that amino group has to come off first."},
{q:"What happens to the carbon skeleton left after the nitrogen is removed?",
 a:"It's used for fuel or building material. Depending on the amino acid, the skeleton becomes pyruvate, a Krebs intermediate, or acetyl CoA. Skeletons that become pyruvate or Krebs intermediates can make glucose, so those amino acids are called glucogenic. Skeletons that become acetyl CoA or acetoacetate can make ketones, so those are ketogenic. Leucine and lysine are purely ketogenic."},
{q:"What's the main form in which humans get rid of waste nitrogen?",
 a:"Urea, made in the liver and excreted by the kidneys in urine. Urea is small, water soluble and not toxic at normal levels. It carries two nitrogens per molecule, so it's an efficient package."},
{q:"Why not just get rid of ammonia directly?",
 a:"Ammonia is toxic, especially to the brain, at levels well below what you'd need to excrete it directly. Fish can release ammonia because it diffuses straight out across their gills into a huge volume of water. Land animals don't have that luxury, so they convert it to something safer first. Birds and reptiles make uric acid, which saves water. Mammals make urea. Is it true everywhere? No, and the differences track how much water each animal has to spare."},
{q:"Where in the body is urea made?",
 a:"In the liver. The first two steps happen in the mitochondrial matrix, and the rest happen in the cytosol. That split matters, because transporters have to move intermediates across the inner membrane. Other organs send nitrogen to the liver rather than making urea themselves."},

{p:"Okay, so the liver makes urea. But nitrogen comes off amino acids all over the body. How does it get collected and moved safely?"},

{h:"Connecting the courses"},
{q:"From Organic Chemistry, transamination moves an amino group from an amino acid to a keto acid. What's the usual acceptor, and what's the result?",
 a:"Alpha ketoglutarate is the usual acceptor, and it becomes glutamate. The original amino acid becomes a keto acid, its carbon skeleton. An aminotransferase enzyme does this using a cofactor made from vitamin B6, pyridoxal phosphate, which holds the amino group temporarily. No ammonia is released. It's a swap: the nitrogen is moved onto glutamate, which acts as a collection point."},
{q:"How does nitrogen leave glutamate to enter the urea cycle?",
 a:"Two ways. In liver mitochondria, glutamate dehydrogenase removes the amino group as ammonium and regenerates alpha ketoglutarate. That reaction also hands electrons to NAD+ or NADP+. Follow the electrons: glutamate loses them, the carrier catches them, and the carbon goes back to alpha ketoglutarate. Glutamate can also hand its nitrogen to oxaloacetate by transamination, making aspartate. The urea cycle uses both, so each urea gets one nitrogen from ammonium and one from aspartate."},
{q:"Walk through the urea cycle in plain steps.",
 a:"In the mitochondria, ammonium and bicarbonate are joined into carbamoyl phosphate by carbamoyl phosphate synthetase I, using two ATP. Carbamoyl phosphate is added to ornithine to make citrulline. Citrulline moves to the cytosol and joins aspartate to make argininosuccinate, using ATP. That splits into arginine and fumarate. Finally arginase cuts arginine into urea and ornithine, and ornithine goes back into the mitochondria. Three ATP are used, but four high energy bonds are spent, because one ATP is split all the way to AMP."},
{q:"Fumarate leaves the urea cycle. Where have you seen fumarate before?",
 a:"In the Krebs cycle. Fumarate can be converted to malate and then oxaloacetate, which can be transaminated to aspartate for the next round of urea synthesis. The two cycles are linked. Some people call this the aspartate argininosuccinate shunt. It's a reminder that metabolism isn't a set of separate posters. It's one connected network."},
{q:"Most tissues don't make urea. How do they send nitrogen to the liver safely?",
 a:"As glutamine and alanine, which are nontoxic. Glutamine synthetase adds ammonium to glutamate, making glutamine, which carries two nitrogens. Muscle also puts nitrogen on pyruvate to make alanine, which goes to the liver, gives up its nitrogen and becomes pyruvate again, then glucose. The kidney also uses glutamine, releasing ammonium into urine, which helps the body get rid of excess acid."},

{h:"Predicting new cases"},
{q:"In severe liver disease, like cirrhosis, predict what happens to blood ammonia and why the brain is affected.",
 a:"Blood ammonia rises, because the liver can't make enough urea, and blood can bypass the liver through other vessels. The brain has no urea cycle, so its main defense is glutamine synthetase in astrocytes, a type of brain support cell. Making lots of glutamine draws water into astrocytes, which swell. That's one leading explanation for the confusion and drowsiness of hepatic encephalopathy, though the full mechanism involves more than ammonia and is still being studied. Treatments aim to lower ammonia, for example with lactulose, which helps trap ammonia in the gut."},
{q:"Blood tests called ALT and AST measure two aminotransferases. Why would high levels suggest liver damage?",
 a:"These enzymes normally sit inside cells, especially liver cells. When liver cells are injured, they leak their contents into the blood, so enzyme levels rise. ALT is more concentrated in the liver than AST, which is also found in heart and muscle, so ALT is more specific to the liver. The test reports the leak, not the urea cycle working or failing."},
{q:"A person switches to a very high protein diet. Predict what happens to urea production.",
 a:"It goes up. More dietary amino acids means more amino groups to remove, more ammonium, and more urea. The urea cycle enzymes are adjusted to match protein intake over time. The kidneys then excrete more urea, which is one reason high protein diets increase water needs."},
{q:"N acetylglutamate activates carbamoyl phosphate synthetase I, the first urea cycle enzyme. Arginine helps make N acetylglutamate. Why is that a smart design?",
 a:"It's a sensor for amino acid levels. When protein intake is high, glutamate and arginine rise, more N acetylglutamate is made, and the urea cycle speeds up just when more nitrogen needs handling. It's feed forward control: the input itself signals the cycle to get ready."},

{h:"MCAT level"},
{mcat:{passage:"Two newborns develop vomiting, drowsiness and very high blood ammonia within days of starting feeds. Infant 1 has very high urinary orotic acid, an intermediate in pyrimidine synthesis. Infant 2 has normal urinary orotic acid. Carbamoyl phosphate is a substrate for both the urea cycle in mitochondria and pyrimidine synthesis in the cytosol. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which enzyme is most likely deficient in Infant 1?",
  choices:["A. Carbamoyl phosphate synthetase I","B. Ornithine transcarbamylase","C. Arginase","D. Glutamine synthetase"],
  a:"B. If ornithine transcarbamylase is missing, carbamoyl phosphate can't be added to ornithine, so it builds up, leaks into the cytosol and feeds pyrimidine synthesis, raising orotic acid. A would mean carbamoyl phosphate isn't made, so orotic acid wouldn't rise, which fits Infant 2. C causes high arginine, usually with less severe ammonia problems in the newborn period."},
 {q:"Why does Infant 2 have normal orotic acid despite high ammonia?",
  choices:["A. Infant 2 has a defect before carbamoyl phosphate is made","B. Infant 2 doesn't make pyrimidines","C. Orotic acid is made from urea","D. Ammonia is toxic to the brain"],
  a:"A. If carbamoyl phosphate synthetase I or its activator is missing, no carbamoyl phosphate accumulates to spill into pyrimidine synthesis. D is the trap: true, but it explains the symptoms, not the orotic acid result. B is wrong because all growing cells make pyrimidines. C has no support."},
 {q:"Why did symptoms appear only after feeding began?",
  choices:["A. Milk contains ammonia","B. Dietary protein supplies amino acids whose nitrogen must be removed, overwhelming the blocked cycle","C. Before birth, the fetus doesn't need a urea cycle at all, because it has no protein","D. Feeding activates arginase"],
  a:"B. Protein intake raises the amount of nitrogen that must be disposed of. With the cycle blocked, ammonia accumulates. Before birth, the placenta and the mother's liver clear the fetus's waste nitrogen, so C has the wrong reason: the fetus does make and use protein. A and D aren't supported."},
 {q:"Discrete question. Where do the two nitrogens and the carbon of urea come from?",
  choices:[],
  a:"One nitrogen comes from free ammonium, through carbamoyl phosphate. The other comes from aspartate, added at the argininosuccinate step. The carbon comes from bicarbonate, also through carbamoyl phosphate. A common wrong answer is that both nitrogens come from ammonium, which forgets aspartate's role."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what happens to the nitrogen in protein.",
 a:"When your body breaks down protein for energy, it first has to remove the nitrogen from each amino acid. That nitrogen is handed off from molecule to molecule and carried to the liver in safe forms, because free ammonia is toxic to the brain. In the liver, a set of reactions called the urea cycle packages two nitrogens at a time into urea, a small, harmless molecule. Your kidneys then put urea in your urine. If the liver fails or one of those enzymes is missing, ammonia builds up and causes confusion and can be life threatening."},
{p:"<b>Notice what we did.</b> We asked what was different about protein compared with sugar and fat, and the answer was one atom, nitrogen. Following that single atom from the amino acid to the urine explained transamination, the urea cycle and liver disease."}
]};
