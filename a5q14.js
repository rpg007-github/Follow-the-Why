window.LESSONS = window.LESSONS || {};
window.LESSONS.a5q14 = {
title: "How do statins lower cholesterol?",
blocks: [
{p:"Statins are among the most prescribed drugs in the world, and most people who take them would tell you they \"lower cholesterol.\" But here's the puzzle. A statin blocks an enzyme inside liver cells. The cholesterol that worries cardiologists is LDL cholesterol floating in the blood. How does slowing a factory inside the liver empty the blood? The answer isn't the enzyme at all. It's how the liver cell reacts when it notices it's running low."},

{h:"Fundamentals"},
{q:"Before we blame cholesterol for anything, why do cells need it at all?",
 a:"Cholesterol is a lipid with four fused rings, and it sits in cell membranes between the phospholipids, where it adjusts how fluid the membrane is. It's also the starting material for steroid hormones like cortisol, estrogen and testosterone, for bile acids that help you digest fat, and for vitamin D. So you can't live without it. The problem is too much of it carried in the blood in the wrong particles."},
{q:"Cholesterol is very hydrophobic. How does it travel through blood, which is mostly water?",
 a:"Water always wins: a greasy molecule can't dissolve in plasma, so it rides inside lipoproteins. These are particles with a coat of phospholipids and proteins, polar side facing the water, and a greasy core of cholesterol esters and triglycerides. LDL, low density lipoprotein, carries much of the cholesterol in the blood to tissues. High LDL over many years contributes to plaque in artery walls, which is why it's linked to heart attacks and strokes."},
{q:"Where does the cholesterol in your body come from?",
 a:"Two places: your diet, and your own cells making it, especially the liver. Many people assume nearly all of it comes from food. In fact, the body makes a large share of its own cholesterol, which is exactly why a drug that slows synthesis can matter so much."},
{q:"Cholesterol is built from many small two carbon pieces. Which enzyme controls how fast that happens?",
 a:"HMG CoA reductase. It converts HMG CoA into mevalonate, and it's the committed, rate limiting step of cholesterol synthesis. A rate limiting step is the slowest, most controlled step in a pathway, the narrow spot that decides the flow. If you want to slow the whole pathway, that's the step to target. Statins are competitive inhibitors of HMG CoA reductase."},

{q:"Why target the liver in particular?",
 a:"The liver is a major site of cholesterol synthesis, it packages cholesterol into lipoproteins for the blood, and it carries most of the body's LDL receptors. So it both makes cholesterol and clears it. A drug that changes what the liver does changes what's in the blood."},

{h:"Connecting the courses"},
{q:"HMG CoA reductase uses NADPH. Follow the electrons: who loses them, who catches them, and where do they end up?",
 a:"NADPH loses electrons. It donates a hydride, a proton with two electrons, and it does this twice, so two NADPH become two NADP+. The carbon of the thioester in HMG CoA catches them, and step by step it's reduced all the way to a primary alcohol in mevalonate, with coenzyme A released. When hydrogen moves, count the electrons: four electrons come in as two hydrides. That's a reductive, building step, which is why it uses NADPH, the cell's electron carrier for making things, rather than NADH, which mostly feeds the electron transport chain."},
{q:"Why does a statin fit into HMG CoA reductase?",
 a:"Part of every statin molecule resembles the HMG portion of the substrate, so it sits in the same active site, held by many of the same noncovalent contacts. The rest of the molecule is bulky and greasy and grips nearby pockets, so statins bind far more tightly than HMG CoA does. That tight binding matters, because substrate tends to build up behind a blocked enzyme and could otherwise push a weaker inhibitor out."},
{q:"Now the real question: how does the liver cell know it's short on cholesterol?",
 a:"It senses cholesterol in the membrane of the endoplasmic reticulum. A transcription factor called SREBP is held there, bound to a sensor protein. When cholesterol is low, the complex travels to the Golgi, where proteases cut SREBP free. The released piece goes to the nucleus and switches on genes, including the gene for the LDL receptor and the gene for HMG CoA reductase itself. When cholesterol is high, SREBP stays parked in the ER. That's a feedback loop built from Biology I parts: membranes, vesicle traffic, proteases and transcription."},
{q:"So how does that lower LDL in the blood?",
 a:"More LDL receptors on the liver cell surface grab more LDL particles from the blood and bring them in by receptor mediated endocytosis. The blood LDL falls because the liver is pulling it out. Notice the surprising part: the cell also makes more HMG CoA reductase, trying to fight the drug. The net effect still favors lower blood LDL, because the receptor increase is what clears the blood."},
{p:"So, the statin isn't really a vacuum cleaner for your arteries. It tricks liver cells into thinking they're starving for cholesterol, and they respond by pulling it out of the blood themselves."},

{h:"Predicting new cases"},
{q:"In familial hypercholesterolemia, people inherit faulty LDL receptor genes. Predict how well statins work for someone with one faulty copy versus two.",
 a:"With one working copy, statins usually help, because that copy can still be turned up by SREBP. With two nonfunctional copies, statins help much less, because the main way they lower blood LDL is by making more receptors, and there are no working receptors to make. That's a nice test of the mechanism: if statins worked only by lowering liver production, receptors wouldn't matter as much. They do matter, which supports the receptor story."},
{q:"A protein called PCSK9 binds LDL receptors and sends them to be destroyed in the lysosome. Predict what a drug that blocks PCSK9 does, and how it would combine with a statin.",
 a:"Blocking PCSK9 means receptors survive longer and recycle back to the surface, so more LDL is cleared and blood LDL falls. With a statin, the two work together: the statin increases how many receptors are made, and the PCSK9 blocker keeps them from being destroyed. Antibody drugs that block PCSK9 are used for people who need more LDL lowering than statins provide."},
{q:"Mevalonate isn't only used to make cholesterol. It also feeds the synthesis of coenzyme Q, an electron carrier in the electron transport chain, and lipid anchors that hold some proteins to membranes. What might that predict about side effects?",
 a:"Blocking the pathway early could lower those other products too, not just cholesterol. Statins can cause muscle aches in some people, and rarely serious muscle breakdown. Whether lower coenzyme Q explains the muscle symptoms is still debated and not proven. This is a good place to be honest: a reasonable hypothesis isn't the same as an established mechanism. Anyone with concerns about a medication should talk with their own clinician."},
{q:"Ezetimibe blocks cholesterol absorption in the intestine. Predict how the liver responds, and why it pairs well with a statin.",
 a:"Less dietary cholesterol reaches the liver, so liver cells sense a shortage, activate SREBP and make more LDL receptors. That lowers blood LDL. But the liver also ramps up its own synthesis to compensate, which a statin can block. One drug cuts the supply from outside, the other cuts the supply from inside, and both push the liver to clear LDL."},

{q:"Someone stops taking a statin. Predict what happens to their LDL level, and why.",
 a:"It tends to rise back toward where it was. When the enzyme is no longer blocked, liver cells make plenty of cholesterol again, SREBP goes back to being held in the ER, and fewer LDL receptors are made. The drug changed the cell's response, not its genes, so the effect lasts only while the drug is present."},

{h:"MCAT level"},
{mcat:{passage:"Cultured liver cells are grown in medium without lipoproteins. One group receives a statin. After 24 hours, the statin treated cells show more LDL receptor messenger RNA, more LDL receptor protein on the surface, and greater uptake of labeled LDL from the medium than untreated cells. The statin treated cells also show more HMG CoA reductase protein, although its activity in the cells remains low. When excess cholesterol is added to the medium of statin treated cells, the increase in LDL receptor messenger RNA disappears. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which mechanism best explains the increase in LDL receptor messenger RNA?",
  choices:["A. Statins stabilize LDL receptor protein at the surface","B. Low ER cholesterol releases SREBP, which activates transcription of the receptor gene","C. Statins bind directly to the LDL receptor gene","D. LDL particles in the medium stimulate receptor synthesis"],
  a:"B. The change is in messenger RNA, so it's at the level of transcription, and it disappears when cholesterol is added back, which points to a cholesterol sensing mechanism. A would raise protein, not messenger RNA. C isn't how statins work. D doesn't fit, because the medium had no lipoproteins to begin with."},
 {q:"Why is HMG CoA reductase protein higher while its activity stays low?",
  choices:["A. SREBP increases the enzyme's gene expression, but the statin occupies its active site","B. The statin denatures the enzyme","C. The enzyme is made but never leaves the nucleus","D. Higher protein always means higher activity"],
  a:"A. The cell makes more enzyme because it senses low cholesterol, but the drug still blocks the active site, so activity stays low. B is wrong because statins inhibit reversibly. D is false; enzyme amount and enzyme activity are different measurements, and this passage shows them moving apart."},
 {q:"Which observation most directly supports the claim that statins lower blood LDL by increasing clearance?",
  choices:["A. HMG CoA reductase protein increased","B. Statins are competitive inhibitors","C. Uptake of labeled LDL from the medium increased","D. Cholesterol is a precursor of steroid hormones"],
  a:"C. Taking LDL out of the medium is the clearance itself. B is the trap: statins really are competitive inhibitors, but that fact doesn't show clearance. D is true and doesn't answer the question either. A shows the feedback response, not clearance."},
 {q:"Discrete question. HMG CoA reductase reduces a thioester to a primary alcohol using two NADPH. How many electrons are transferred to the substrate, and in what form?",
  choices:[],
  a:"Four electrons, delivered as two hydrides. Each NADPH donates one hydride, which is a proton plus two electrons. Going from a thioester carbon to an alcohol carbon is two separate two electron reductions: first to an aldehyde level intermediate, then to the alcohol."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how statins lower cholesterol.",
 a:"Your liver makes a lot of your cholesterol, and one enzyme controls the speed of that process. A statin blocks that enzyme, so liver cells make less cholesterol. The cells sense the shortage and respond by putting more LDL receptors on their surface. Those receptors pull LDL cholesterol out of the blood, which is the number your doctor cares about. So the drug works partly by blocking an enzyme and partly by getting the liver to clean the blood for you."},
{p:"<b>Notice what we did.</b> We asked how the cell would react to the drug, not just what the drug blocks. Cells sense and compensate, and the response is often where the real effect lives."}
]};
