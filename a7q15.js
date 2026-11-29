window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q15 = {
title: "Why are NADH and NADPH two different carriers?",
blocks: [
{p:"NADH and NADPH look almost identical. Both carry a hydride, two electrons and a proton, on the same ring. Both are made from the same vitamin. They hold their electrons with about the same strength. The only difference is one extra phosphate stuck on a part of the molecule far away from where the electrons ride. So why would a cell bother keeping two versions of the same electron carrier? Wouldn't one be simpler? Let's reason out why two is better than one."},

{h:"Fundamentals"},
{q:"What does NAD+ do, in plain words?",
 a:"It's an electron shuttle. NAD+ picks up electrons from a molecule being broken down, becoming NADH, and later drops them off somewhere else. The electrons ride on a ring called nicotinamide. NAD+ catches a hydride, a proton with two electrons, and the other proton from the food molecule goes into solution as a plain H+. That's why you see NADH + H+ written in pathways."},
{q:"Take NADPH apart. What's different about it?",
 a:"One extra phosphate group, attached to the ribose of the adenosine half of the molecule. The nicotinamide ring, where the electrons sit, is the same. So the chemistry of carrying electrons is essentially identical. The phosphate is a label, not a change in the electron carrying part."},
{q:"If the phosphate doesn't change the chemistry, what does it change?",
 a:"Which enzymes will bind it. Structure begets function: enzymes that use NADPH have a binding pocket with positive amino acids that welcome the extra negative phosphate. Enzymes that use NADH have a pocket that fits the smaller molecule and often clashes with the phosphate. So the phosphate is like a different key cut on the same blank. It decides which locks it opens."},
{q:"What does each carrier mostly do?",
 a:"NADH mostly carries electrons away from fuel breakdown, in glycolysis, the Krebs cycle and beta oxidation, and delivers them to the electron transport chain to make ATP. NADPH mostly donates electrons for building molecules, like fatty acids and cholesterol, and for defense, like keeping glutathione active. Breaking down versus building up."},

{q:"NAD+ catches a hydride. What exactly is a hydride, and how is it different from H+?",
 a:"A hydride is a hydrogen nucleus, one proton, with two electrons. H+ is a proton with no electrons at all. When hydrogen moves, count the electrons: the hydride carries the two electrons, which carry the energy. The H+ carries none. So when NAD+ becomes NADH, the electrons came along with the hydride, not with the extra H+ written next to it."},
{p:"Okay, so they serve different jobs. But here's the part that really explains why two carriers exist. It's about ratios."},

{h:"Connecting the courses"},
{q:"In the cytosol, NAD+ is kept far more abundant than NADH. NADPH is kept far more abundant than NADP+. Why would a cell keep one carrier mostly empty and the other mostly full?",
 a:"Think back to General Chemistry and free energy. ΔG depends not just on the reaction but on the ratio of products to reactants. Keeping NAD+ high makes it easy for fuel molecules to hand electrons to NAD+, so breakdown reactions are pushed downhill. Keeping NADPH high makes it easy for NADPH to hand electrons to building reactions, so those are pushed downhill too. One carrier can't be both mostly empty and mostly full at the same time. Two carriers can."},
{q:"Here's an analogy. One bank account is kept nearly empty so it can always accept deposits. Another is kept nearly full so you can always spend from it. Where does that analogy stop working?",
 a:"It captures the idea of two separate pools kept at different levels. It stops working because money in a bank doesn't have a direction of its own. Electrons do: their movement is driven by free energy, and the ratio of loaded to empty carriers is what changes how downhill a transfer is. Also, the cell doesn't keep the pools apart with walls. It keeps them apart because each enzyme recognizes only one carrier."},
{q:"Where does the cell get its NADPH? Where did you learn these pathways?",
 a:"Biochemistry, building on glycolysis from Biology I. The pentose phosphate pathway is a major source: its first two steps each make an NADPH. Malic enzyme, which converts malate to pyruvate in the cytosol, also makes NADPH. So does a cytosolic form of isocitrate dehydrogenase. Notice they're mostly in the cytosol, where fatty acid synthesis happens."},
{q:"Fatty acid synthesis in the cytosol uses NADPH. Beta oxidation in the mitochondrion makes NADH and FADH2. Why is it smart to use different carriers for building fat and burning fat?",
 a:"It keeps the two pathways from running into each other. If both used the same carrier at the same ratio, the cell couldn't push building and burning in opposite directions at once. Different carriers, different compartments and different enzymes let the cell control each pathway separately and avoid a futile cycle that just wastes energy."},

{h:"Predicting new cases"},
{q:"Drinking alcohol raises the ratio of NADH to NAD+ in the liver, because the liver oxidizes ethanol and hands those electrons to NAD+. Predict what happens to gluconeogenesis.",
 a:"It slows. With NADH high, pyruvate gets reduced to lactate and oxaloacetate gets reduced to malate, so the starting materials for making glucose are pulled away. That's why heavy drinking without food can cause low blood sugar, and also lactate buildup. NADH ratio problems also push the liver toward storing fat, which contributes to fatty liver. Notice NADPH isn't the one affected. The two pools really are separate."},
{q:"A drug blocks the electron transport chain. Predict the effect on the NADH to NAD+ ratio, and on fatty acid synthesis directly.",
 a:"NADH can't unload its electrons, so NADH piles up and NAD+ runs short. Glycolysis and the Krebs cycle slow for lack of NAD+. Fatty acid synthesis isn't blocked directly, because it uses NADPH, which doesn't deliver electrons to the chain. The common wrong answer is that NADPH also feeds the electron transport chain. It doesn't. That's another sign the two pools are kept apart."},
{q:"White blood cells called neutrophils use an enzyme, NADPH oxidase, to make superoxide that kills bacteria. Why NADPH rather than NADH?",
 a:"NADPH is the cell's ready supply of electrons for jobs other than ATP. NADPH oxidase hands those electrons to oxygen to make superoxide, which is a deliberate weapon here. People who inherit a broken NADPH oxidase have chronic granulomatous disease, with repeated serious infections, because their neutrophils can't make that burst of oxidants."},
{q:"NAD+ and NADP+ are both made from niacin, vitamin B3. What would you predict from severe niacin deficiency?",
 a:"Broad trouble, because both energy production and building pathways depend on these carriers. Severe niacin deficiency causes pellagra, classically described by dermatitis, diarrhea and dementia. Tissues with high turnover or high energy demand, like skin, gut and brain, are hit hard. That fits a deficiency in a carrier used almost everywhere."},
{q:"The liver uses NADPH and cytochrome P450 enzymes to modify many drugs so they can be excreted. Why would that job use NADPH rather than NADH?",
 a:"Modifying a drug this way is a building or defense type job, not ATP production. P450 enzymes use electrons from NADPH to activate oxygen and add it to the drug, often making it more water soluble. Using NADPH keeps this work separate from the electron transport chain, and the cell's high NADPH supply makes the electrons readily available."},

{h:"MCAT level"},
{mcat:{passage:"Two purified enzymes are tested with NADH or NADPH as the electron donor. Enzyme 1, from a fatty acid synthesis pathway, reduces its substrate rapidly with NADPH and very slowly with NADH. Enzyme 2, lactate dehydrogenase, reduces pyruvate rapidly with NADH and very slowly with NADPH. Mutating two positively charged amino acids near Enzyme 1's cofactor site makes it work better with NADH than with NADPH. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains Enzyme 1's preference for NADPH?",
  choices:["A. NADPH holds its electrons more loosely than NADH","B. Positive amino acids in the binding site attract NADPH's extra phosphate","C. NADPH has a different electron carrying ring","D. NADH cannot donate a hydride"],
  a:"B. The mutation result shows the positive residues matter, and the extra phosphate is what's negative. A is tempting, but the two carriers have about the same reduction potential. C is false, the nicotinamide ring is the same. D is false, lactate dehydrogenase uses NADH as a hydride donor."},
 {q:"Why does the cell benefit from Enzyme 1 using NADPH rather than NADH?",
  choices:["A. NADPH is kept mostly reduced in the cytosol, which makes reductive building reactions favorable","B. NADPH is larger, so it binds more tightly","C. NADH is found only in mitochondria","D. Fatty acids contain phosphate"],
  a:"A. The high NADPH to NADP+ ratio pushes reductions downhill. C is false: glycolysis makes NADH in the cytosol. B and D are not supported."},
 {q:"Which statement best explains why the cell maintains two separate carriers?",
  choices:["A. NADH and NADPH are both made from niacin","B. Separate pools can be held at different ratios, so oxidation and reduction pathways can both be favorable at the same time","C. NADPH has an extra phosphate","D. Lactate dehydrogenase uses NADH"],
  a:"B. That's the reason two pools are useful. A, C and D are all true, but none answers the question. They describe the carriers without explaining why having two helps. That's the true but doesn't answer the question trap."},
 {q:"Discrete question. In the reduction of pyruvate to lactate by NADH, how many electrons move, and in what form does the hydrogen arrive at carbon?",
  choices:[],
  a:"Two electrons move. They arrive as a hydride, a hydrogen nucleus carrying two electrons, transferred from NADH to the carbonyl carbon of pyruvate. A separate H+, with no electrons, comes from solution and goes to the oxygen. When hydrogen moves, count the electrons: the hydride carries the energy, the H+ just balances the charge."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why cells have both NADH and NADPH.",
 a:"Both molecules carry electrons the same way, and they differ only by one phosphate that acts like a label. Enzymes read the label, so each carrier serves its own set of jobs. NADH carries electrons away from breaking down food so they can make ATP, and cells keep it mostly empty so it's always ready to take more. NADPH supplies electrons for building fats and for protecting cells, and cells keep it mostly full so it's always ready to give. Two pools let the cell break things down and build things up at the same time."},
{p:"<b>Notice what we did.</b> We stopped looking at the molecules and started looking at the ratios. Two things that look identical can do opposite jobs if the cell keeps them at different levels."}
]};
