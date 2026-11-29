window.LESSONS = window.LESSONS || {};
window.LESSONS.a4q02 = {
title: "Why does glucose close into a ring?",
blocks: [
{p:"In your textbook, glucose shows up two ways. Sometimes it's a straight chain with an aldehyde at the top. Sometimes it's a hexagon. Most students just assume they're two drawings of the same thing, like a front view and a side view. They're not. They're two different molecules that turn into each other in water, and the ring wins almost every time. So what's the question you should be asking? Why would a perfectly good straight molecule bite its own tail? Let's work it out with chemistry you already know."},

{h:"Fundamentals"},
{q:"Take open chain glucose apart. What functional groups does it have?",
 a:"Six carbons. Carbon 1 is an aldehyde, a carbon double bonded to oxygen with a hydrogen attached. Carbons 2 through 6 each carry an OH, a hydroxyl group. So one molecule holds an aldehyde and five alcohols. That combination is the whole story."},
{q:"From Organic Chemistry II, what happens when an alcohol meets an aldehyde?",
 a:"The alcohol oxygen, which has lone pairs, attacks the carbonyl carbon, which is partly positive because oxygen pulls electrons away from it. The product is a hemiacetal: a carbon holding both an OH and an OR group. The reaction is reversible. In glucose, the alcohol and the aldehyde are on the same molecule, so the reaction closes a ring."},
{q:"Which OH does the attacking, and why that one?",
 a:"Mostly the OH on carbon 5. Count the atoms in the ring it makes: carbons 1 through 5 plus the ring oxygen, six atoms. Six membered rings can fold into a chair with almost no strain, the same reason cyclohexane is so comfortable. The OH on carbon 4 can attack too, making a five membered ring, and a small amount does form, but for glucose the six membered ring is more stable. A six membered sugar ring is called a pyranose."},
{q:"So in water, how much glucose is a ring?",
 a:"Nearly all of it. At equilibrium the open chain form is well under one percent. The ring and chain constantly interconvert, but at any instant almost every glucose is closed."},

{p:"Okay, so the chemistry says rings form. But why does the equilibrium lean so hard toward the ring? Let's ask Gibbs."},

{h:"Connecting the courses"},
{q:"From General Chemistry, two separate molecules joining usually costs entropy. Why is it much easier when the alcohol and aldehyde are on the same molecule?",
 a:"When two separate molecules have to find each other, joining them loses a lot of freedom, so entropy fights the reaction. When both groups are tethered on one chain, they're already close, and much less freedom is lost by closing the ring. Chemists call this the effective concentration: the OH on carbon 5 is always nearby. So the ΔG for ring closing is favorable, while the same reaction between two separate molecules mostly isn't."},
{q:"Closing the ring makes carbon 1 a new stereocenter. What are the two possibilities?",
 a:"The new OH on carbon 1 can point to either side. In the usual Haworth drawing of D glucose, alpha has that OH pointing down, opposite the CH<sub>2</sub>OH on carbon 5, and beta has it pointing up, on the same side. Carbon 1 is called the anomeric carbon, and alpha and beta are anomers. Students often think alpha and beta are fixed forever. In water they aren't: the ring opens and recloses, and each time it can close either way."},
{q:"At equilibrium, beta glucose outnumbers alpha by roughly two to one. Use the chair to explain why.",
 a:"In the chair form of beta glucose, every substituent, including the OH on carbon 1, sits equatorial, pointing outward around the ring's edge where there's room. In alpha glucose, the carbon 1 OH is axial, sticking straight up or down and crowding the axial hydrogens on the same face. Less crowding means lower energy, so beta wins. It doesn't win completely, because an electronic effect at the ring oxygen, called the anomeric effect, partly favors alpha."},
{q:"Fructose is a ketose: its carbonyl is on carbon 2, not carbon 1. Predict what ring it makes in sucrose.",
 a:"The OH on carbon 5 attacks carbon 2, making a ring with carbons 2 through 5 plus the ring oxygen. That's five atoms, a furanose ring. Same reaction, different starting carbonyl, different ring size. In sucrose, fructose is locked in that five membered form. Free fructose in water forms a mix of five and six membered rings."},

{q:"Could the OH on carbon 6 attack carbon 1 instead?",
 a:"In principle, but it would make a seven membered ring, carbons 1 through 6 plus the oxygen. Seven membered rings are less comfortable than six membered chairs, and the two ends are less likely to meet, so that ring is not a significant form of glucose. Ring size decides which OH wins."},

{h:"Predicting new cases"},
{q:"A glycosidic bond links carbon 1 of one glucose to an oxygen on another sugar. Can that glucose still open into a chain?",
 a:"No. The hemiacetal has become an acetal, with two OR groups on carbon 1 and no OH. An acetal doesn't open on its own in water. That's how starch, glycogen and cellulose stay locked as rings, and why they can be alpha or beta permanently. The glycosidic bond freezes the anomer."},
{q:"Only the open chain form has an aldehyde. If less than one percent of glucose is open, why does glucose react fully in a test that needs an aldehyde?",
 a:"Le Chatelier's principle from General Chemistry II. As the test uses up the small amount of open chain glucose, more rings open to restore the equilibrium, and those get used up, and so on. A tiny fraction at any instant can still feed a complete reaction over time."},
{q:"Why does it matter to your health that glucose spends so little time open?",
 a:"The open chain aldehyde can react with amino groups on proteins without any enzyme, a process called glycation. That's how glucose sticks to hemoglobin, the basis of the A1c test, and how long term high blood sugar damages proteins in the eyes, kidneys and nerves in diabetes. The ring form is the safer form. A sugar that stayed open more would do more damage at the same concentration."},
{q:"Is it true everywhere? Would a three carbon sugar like glyceraldehyde close into a ring?",
 a:"Not into a stable one. Glyceraldehyde has an aldehyde and only two OH groups. Its farthest OH could make at most a three or four membered ring, and those rings are badly strained, so it stays open. Ring formation needs enough chain length to reach a comfortable ring size, which is why five and six carbon sugars are the ones that close."},

{q:"Ribose, the sugar in RNA, has five carbons with an aldehyde at carbon 1. Predict the ring it forms in RNA.",
 a:"The OH on carbon 4 attacks carbon 1, giving a ring of carbons 1 through 4 plus the oxygen: a five membered furanose ring. In RNA, ribose is locked in that furanose form in the beta orientation, with carbon 1 bonded to the base. Same chemistry, a shorter chain, a smaller ring."},

{h:"MCAT level"},
{mcat:{passage:"Glucose can be crystallized as pure alpha or pure beta. A freshly made solution of pure alpha D glucose rotates plane polarized light strongly, and over about an hour the rotation falls to a steady intermediate value. A freshly made solution of pure beta D glucose starts with a much smaller rotation, which rises over time to the same steady value. Adding a trace of acid or base makes both changes happen faster. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What explains the change in rotation over time?",
  choices:["A. The ring opens and recloses, converting each anomer into a mixture of both","B. Glucose is broken down into smaller molecules","C. The light slowly heats the solution","D. D glucose converts into L glucose"],
  a:"A. This is mutarotation: each anomer opens to the chain and recloses as either alpha or beta until the equilibrium mixture forms. Both solutions reach the same value because they reach the same mixture. D is a trap for anyone mixing up anomers with enantiomers: only carbon 1 changes, while carbon 5, which sets D or L, never does."},
 {q:"Why does a trace of acid or base speed up the change?",
  choices:["A. It shifts the equilibrium toward alpha","B. It catalyzes the opening and closing of the hemiacetal","C. It removes water from the solution","D. It makes glucose more soluble"],
  a:"B. Hemiacetal formation and breakdown are acid and base catalyzed in Organic Chemistry. A catalyst speeds both directions and gets to equilibrium faster without changing where equilibrium sits, so A is wrong."},
 {q:"A student dissolves methyl alpha D glucoside, in which carbon 1 is bonded to an OCH<sub>3</sub> group instead of OH. What will its rotation do?",
  choices:["A. Fall to the same value as glucose","B. Stay constant, because the acetal can't open","C. Rise to the same value as glucose","D. Stay constant, because it's a sugar"],
  a:"B. With OCH<sub>3</sub> on carbon 1, the anomeric carbon is an acetal, so the ring can't open and the anomer can't change. D is the true but doesn't answer the question trap: the compound is a sugar derivative, but plain glucose is a sugar too and it does mutarotate, so that fact explains nothing."},
 {q:"Discrete question. Suppose pure alpha glucose rotates light by 112 degrees, pure beta by 19 degrees, and the equilibrium mixture by 53 degrees. Estimate the percent beta at equilibrium.",
  choices:[],
  a:"Treat the mixture as a weighted average. Let x be the fraction beta: 19x + 112(1 minus x) = 53. That gives 112 minus 93x = 53, so 93x = 59 and x is about 0.63. Roughly 63 percent beta and 37 percent alpha, which fits the chair argument that beta is more stable."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why glucose closes into a ring.",
 a:"Glucose has an aldehyde at one end and alcohol groups along its chain, and alcohols naturally attack aldehydes. Because both groups are on the same molecule, the one on carbon 5 can reach back and bond to carbon 1, closing a six membered ring that's shaped like a comfortable chair. That ring is so stable that almost all glucose in water is closed at any moment. The ring can close two ways, called alpha and beta, which matters later because starch uses alpha and cellulose uses beta. Staying closed also keeps glucose's reactive end hidden, so it sticks to proteins less."},
{p:"<b>Notice what we did.</b> We took the molecule apart into its functional groups, then asked what those groups do in Organic Chemistry. The ring isn't a new fact to learn. It's an aldehyde and an alcohol doing what they always do."}
]};
