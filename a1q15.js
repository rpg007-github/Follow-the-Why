window.LESSONS = window.LESSONS || {};
window.LESSONS.a1q15 = {
title: "What makes a carbonyl group reactive?",
blocks: [
{p:"If you have diabetes, your doctor checks a number called A1c. It measures how much sugar has stuck to your hemoglobin. Wait, sugar sticks to protein? On its own, without an enzyme? It does, and the reason is one functional group: the carbonyl, a carbon double bonded to an oxygen. The same group is where your cells close sugar into rings, pass electrons to NADH and build fats. So what makes a carbonyl so ready to react?"},

{h:"Fundamentals"},
{q:"What is a carbonyl group?",
 a:"A carbon joined to an oxygen by a double bond, written C=O. If the carbon is at the end of a chain with a hydrogen on it, the molecule is an aldehyde. If the carbon is in the middle of a chain, with carbons on both sides, it's a ketone. The carbonyl also sits inside carboxyl groups, esters and amides."},
{q:"Oxygen and carbon share the double bond. Do they share it evenly?",
 a:"No. Oxygen is much more electronegative, so it pulls the shared electrons toward itself. The oxygen ends up partly negative and the carbon partly positive. Anything with electrons to offer is drawn to that carbon."},
{q:"What's a nucleophile, and why does it go after the carbonyl carbon?",
 a:"A nucleophile is a molecule or group with electrons to share, usually a lone pair or a negative charge. The name means nucleus loving: it seeks out positive spots, like the carbonyl carbon. Water, alcohols, amines and the hydride from NADH can all play this role."},
{q:"Why can the carbonyl accept that attack so easily?",
 a:"Two reasons. First, the carbon is flat, with its three groups spread in a plane, so there's open space above and below for an attacker to come in. Second, the double bond includes a pi bond, which is weaker than the single bond and can shift its electrons up onto the oxygen. Oxygen is happy holding a negative charge. A positive target plus a safe place for the electrons: that's why it reacts."},
{q:"Which is more reactive, an aldehyde or a ketone?",
 a:"Usually the aldehyde. A ketone's carbonyl carbon has two carbon groups crowding it, which block the attacker, and those carbon groups push a little electron density toward it, making it less positive. An aldehyde has a small hydrogen on one side, so it's more open and more positive."},

{h:"Connecting the courses"},
{q:"In Biology I you saw glucose drawn as a ring. In Organic Chemistry you learned that an alcohol can attack a carbonyl. Put those together: how does glucose form its ring?",
 a:"Glucose has an aldehyde at carbon 1 and a hydroxyl at carbon 5. The chain can bend so the hydroxyl oxygen, with its lone pair, attacks the carbonyl carbon. The carbonyl oxygen takes the electrons and picks up a proton, becoming a new hydroxyl. The result is a six membered ring called a hemiacetal. In water, almost all glucose is a ring, but a tiny open fraction still has a reactive aldehyde."},
{q:"Lactate dehydrogenase turns pyruvate into lactate. Pyruvate has a ketone. Follow the electrons.",
 a:"NADH donates a hydride, one proton with two electrons, to the ketone's carbonyl carbon. When hydrogen moves, count the electrons: this one brings two. The pi bond's electrons move onto the oxygen, and the oxygen picks up a plain H+, which brings no electrons, to become a hydroxyl. NADH loses the electrons, the carbonyl carbon catches them, and they end up in lactate."},
{q:"An amine can also attack a carbonyl. What does that make, and where does biology use it?",
 a:"The amine nitrogen attacks, then water is lost, and you get a carbon nitrogen double bond called an imine, also called a Schiff base. Biology uses this a lot. In your retina, retinal is attached to a lysine in rhodopsin by a Schiff base. Many enzymes that handle amino acids use a vitamin B6 cofactor that forms Schiff bases with them."},
{q:"Acetyl CoA holds its acetyl group with a thioester, a carbonyl bonded to a sulfur instead of an oxygen. Why is a thioester more reactive than an ordinary ester?",
 a:"In an ordinary ester, a lone pair on the oxygen next to the carbonyl spreads into it by resonance, which makes the carbonyl carbon less positive and more stable. Sulfur is a bigger atom, and its orbitals overlap poorly with carbon's, so that resonance is weak. The carbonyl stays more positive and more reactive. That's why acetyl CoA readily donates two carbon pieces."},

{h:"Predicting new cases"},
{q:"A carboxylate, a carboxyl group that has lost its proton, also has a carbonyl. Predict whether a nucleophile attacks it easily.",
 a:"No. The negative charge is spread over both oxygens by resonance, so the carbon isn't very positive. And the group is negative overall, which pushes away negatively charged attackers. The neighbors on the carbonyl carbon decide how reactive it is."},
{q:"Glucose sticks to hemoglobin without an enzyme. Predict which part of glucose and which part of hemoglobin react.",
 a:"The open chain aldehyde of glucose and an amino group on the protein, such as the free amino group at the start of a hemoglobin chain or a lysine side chain. The amine attacks the carbonyl and forms a Schiff base, which slowly rearranges into a more stable attachment. This is called glycation."},
{q:"Why does the A1c test reflect blood sugar over a couple of months, not just today?",
 a:"Once glucose is stably attached, it stays on the hemoglobin for the life of the red blood cell, which is about 120 days. So the fraction of glycated hemoglobin builds up in proportion to how high blood sugar has been, averaged over the lifespans of the red cells in circulation."},
{q:"Is glycation limited to hemoglobin?",
 a:"No. Any protein with exposed amino groups that's around long enough can be glycated. Long lived proteins like collagen and the lens proteins of the eye collect sugar damage over years, forming advanced glycation end products that can cross link proteins. This is one of the ways persistently high blood sugar is thought to damage blood vessels, kidneys, nerves and eyes in diabetes."},
{q:"Fructose is a ketone, and glucose is an aldehyde. Predict which forms more open chain form and reacts faster with proteins in a test tube.",
 a:"This one is genuinely tricky. A ketone is usually less reactive, but fructose actually spends more time in its open chain form than glucose does, and in test tube studies fructose glycates proteins faster. The general rule, aldehydes beat ketones, still holds for a single carbonyl, but how often the carbonyl is exposed matters too."},

{h:"MCAT level"},
{mcat:{passage:"Hemoglobin A1c forms when the open chain form of glucose reacts with the free amino group at the start of the beta chain of hemoglobin. The first product is a Schiff base that can still come apart. Over time it rearranges into a stable ketoamine. A researcher incubates red cell lysate with normal glucose or high glucose for several weeks and measures the stable product. High glucose samples show more stable product, and the difference grows with time. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which group on glucose is attacked to start this reaction?",
  choices:["A. The aldehyde carbonyl carbon in the open chain form","B. The hydroxyl on carbon 6","C. The ring oxygen","D. A phosphate on carbon 6"],
  a:"A. The carbonyl carbon is the positive target, and the amino nitrogen is the nucleophile. B and C have no positive carbon. D is wrong because blood glucose isn't phosphorylated."},
 {q:"Why does the difference between samples grow with time?",
  choices:["A. Glucose turns into fructose over time","B. The stable product builds up and doesn't come apart","C. Hemoglobin makes more amino groups","D. The red cells divide"],
  a:"B. The stable ketoamine accumulates, so more forms each week. D is wrong because mature red cells have no nucleus and don't divide. C is wrong: the number of amino groups is fixed."},
 {q:"Which statement is true but does not explain why higher glucose makes more product?",
  choices:["A. More glucose means more open chain molecules available to react","B. The rate depends on how often glucose meets the amino group","C. Red blood cells live about 120 days","D. Reaction rate rises with reactant concentration"],
  a:"C. True, and it explains why A1c reflects months of sugar levels, but it doesn't explain why more glucose gives more product. A, B and D all describe how concentration drives the rate."},
 {q:"Discrete question. Rank these from most to least reactive toward a nucleophile, and explain: an aldehyde, a ketone, a carboxylate.",
  choices:[],
  a:"Aldehyde, then ketone, then carboxylate. The aldehyde carbon is the most exposed and most positive. The ketone's two carbon neighbors crowd the carbon and make it slightly less positive. The carboxylate has its negative charge spread across both oxygens, so its carbon is barely positive, and the negative group repels incoming nucleophiles."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what makes a carbonyl group reactive.",
 a:"A carbonyl is a carbon double bonded to an oxygen, and the oxygen pulls the electrons toward itself. That leaves the carbon slightly positive, so anything with electrons to share is drawn to attack it. The carbon is flat and open, and the extra bond can shift its electrons onto the oxygen, which handles a negative charge well. That's how sugars close into rings, how NADH hands off electrons, and how sugar sticks to hemoglobin in diabetes."},
{p:"<b>Notice what we did.</b> We asked where the electrons sit in the bond, and the reactivity followed. When you want to know why a group reacts, find the spot that's short on electrons and the spot that can safely hold extra."}
]};
