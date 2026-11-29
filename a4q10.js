window.LESSONS = window.LESSONS || {};
window.LESSONS.a4q10 = {
title: "What makes a trans fat different?",
blocks: [
{p:"Here's a strange fact. A trans fat and the oleic acid in olive oil can have exactly the same formula: same 18 carbons, same hydrogens, same single double bond in the same place. Yet one was common in heart healthy diets and the other was removed from the food supply in the United States because it raised heart disease risk. Same atoms, same bonds. So what's the difference? The question to ask is: if the formula is the same, what else can vary?"},

{h:"Fundamentals"},
{q:"From Organic Chemistry I, why can't atoms rotate freely around a carbon carbon double bond?",
 a:"A double bond has a sigma bond plus a pi bond. The pi bond is formed by side by side overlap of p orbitals, and twisting the bond would break that overlap. So the groups on each end are locked in place. That's why two distinct arrangements, cis and trans, can exist and don't interconvert at body temperature."},
{q:"What do cis and trans mean for a fatty acid tail?",
 a:"At a cis double bond, the two hydrogens on the double bonded carbons are on the same side, so the chain continues on the same side too, which bends the tail into a kink. At a trans double bond, the hydrogens are on opposite sides, and the chain continues on opposite sides, so the tail stays nearly straight. Same atoms, different shape."},
{q:"Most natural unsaturated fats from plants have which kind of double bond?",
 a:"Cis. The enzymes that put double bonds into fatty acids, called desaturases, make cis double bonds. So olive oil, canola oil and other plant oils are rich in kinked, cis unsaturated fatty acids."},
{q:"A trans fat is unsaturated. Does it behave more like an unsaturated oil or a saturated fat?",
 a:"More like a saturated fat, and this is the key surprise. Because the trans tail is nearly straight, it packs tightly with its neighbors, like a saturated tail. So trans fats tend to be solid or semisolid at room temperature. The common wrong answer is that any unsaturated fat acts like an oil. It's the shape, not just the presence of a double bond, that decides. Structure begets function."},

{p:"So where did trans fats come from in the first place, if plants don't make them? The answer is a factory process with a side effect."},

{h:"Connecting the courses"},
{q:"Partial hydrogenation adds hydrogen to some double bonds in vegetable oil, using a metal catalyst. Follow the electrons: is hydrogenation an oxidation or a reduction?",
 a:"A reduction. Each double bond that's hydrogenated gains two hydrogen atoms, which means two protons and two electrons. When hydrogen moves, count the electrons. The fatty acid catches the electrons from H<sub>2</sub>, so it's reduced, and a double bond becomes a single bond. Fully hydrogenated oil becomes saturated fat."},
{q:"Why would partial hydrogenation create trans bonds?",
 a:"On the metal catalyst surface, hydrogen can add to a double bond and then come back off before the job is finished. When the double bond reforms, it can reform in the more stable trans arrangement, sometimes at a shifted position. Trans is lower in energy than cis because the bulky chains are farther apart. So the downhill direction from Gibbs free energy favors trans once the bond is allowed to break and reform."},
{q:"Why did food makers want partially hydrogenated oils?",
 a:"They turned cheap liquid oils into solid or semisolid fats, useful for margarine, shortening and baked goods. And with fewer double bonds, the oils were less prone to going rancid, because double bonds are where oxygen attacks fats. So the process improved texture and shelf life. The health cost wasn't clear until later research."},
{q:"Does full hydrogenation make trans fat?",
 a:"No. If every double bond is reduced, there's no double bond left to be cis or trans, and the result is saturated fat. Trans fats come from partial hydrogenation, where some double bonds survive and some of them have isomerized. This is a common trap."},

{q:"On a United States nutrition label, a food can list 0 grams of trans fat. Does that mean it has none?",
 a:"Not necessarily. Labels may round amounts below half a gram per serving down to zero. So a food can contain small amounts and still read zero. The ingredient list is more telling: partially hydrogenated oil would be the source. This is about reading the label carefully, not a reason to worry about a single food."},

{h:"Predicting new cases"},
{q:"Your membranes take up some of the fatty acids you eat. Predict how trans fatty acids would change membrane fluidity.",
 a:"They'd make the membrane less fluid, like saturated fatty acids do, because their straight tails pack tightly. Cis fatty acids in the same position would keep the membrane more fluid. Same formula, opposite effect on the membrane."},
{q:"Industrial trans fats raise LDL cholesterol and lower HDL cholesterol in the blood. Why does that matter?",
 a:"LDL carries cholesterol to tissues, and high LDL contributes to plaque building up in artery walls, atherosclerosis. HDL helps carry cholesterol back to the liver. Raising one and lowering the other is a double hit, which is why industrial trans fats were linked to more coronary heart disease. The exact molecular reasons for those effects are still being studied, so stick to the measured outcome."},
{q:"Is it true everywhere that trans fats are artificial?",
 a:"No. Bacteria in the rumen of cows and sheep partially hydrogenate the fats the animals eat, and some trans fatty acids end up in milk, butter and meat. These ruminant trans fats are present in small amounts. Whether they have the same effects as industrial trans fats at the amounts people usually eat is less clear, so be cautious about strong claims either way."},
{q:"Here's a twist. Beta oxidation and fatty acid synthesis both pass through a trans double bond as a normal step. How is that not harmful?",
 a:"Those trans intermediates are made by enzymes, held on carrier molecules, and used up within the next step. They're short lived and controlled. Dietary trans fats, by contrast, are whole fatty acids that get built into membranes and lipoproteins and stay there. The bond itself isn't toxic. What matters is where the molecule ends up and for how long. Your cells even have an isomerase enzyme that shifts the position and geometry of certain cis double bonds during beta oxidation, so they fit the pathway."},

{q:"Many solid spreads today are made by blending fully hydrogenated fat with liquid oil. Predict their trans fat content.",
 a:"Low. The fully hydrogenated fat has no double bonds left, so it's saturated, not trans. The liquid oil keeps its natural cis double bonds. Blending the two gives a spreadable texture without the partial hydrogenation step that made trans bonds. Same goal, a route that avoids the side effect."},

{h:"MCAT level"},
{mcat:{passage:"Three 18 carbon fatty acids are compared. Stearic acid has no double bonds. Oleic acid has one cis double bond at carbon 9. Elaidic acid has one trans double bond at carbon 9. Melting points are measured. Stearic acid melts at the highest temperature, elaidic acid next, and oleic acid at the lowest, below room temperature. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does elaidic acid melt at a higher temperature than oleic acid?",
  choices:["A. It has more carbons","B. Its trans double bond keeps the chain nearly straight, so chains pack more tightly","C. It forms more hydrogen bonds through its tail","D. It is saturated"],
  a:"B. The trans geometry avoids the kink, so tails stack closer and have more van der Waals contacts, which takes more heat to break. A is false, since both have 18 carbons. C is wrong because hydrocarbon tails don't hydrogen bond. D is wrong because elaidic acid has a double bond."},
 {q:"Why does stearic acid still melt higher than elaidic acid?",
  choices:["A. Stearic acid is fully straight and flexible enough to pack most tightly","B. Stearic acid has a cis bond","C. Elaidic acid is more polar","D. Stearic acid has a lower molecular weight"],
  a:"A. A trans double bond is nearly straight, but it still slightly changes the chain's shape and stiffness compared with a fully saturated chain, so packing is a little less perfect. B is false. D is a trap: stearic acid has two more hydrogens, so its molecular weight is slightly higher, not lower, and the tiny difference wouldn't explain the melting point anyway."},
 {q:"Which statement is true but does NOT explain why oleic acid is liquid at room temperature?",
  choices:["A. Its cis double bond creates a kink","B. Kinked chains pack loosely","C. Its double bond cannot rotate","D. Loosely packed chains need less heat to separate"],
  a:"C. Restricted rotation is true and is why cis and trans isomers exist at all, but by itself it doesn't say whether the chain is bent or straight. A, B and D form the actual explanation: kink, loose packing, low melting point."},
 {q:"Discrete question. How many hydrogen atoms must be added to fully hydrogenate one molecule of a triglyceride whose three fatty acids each have two double bonds? How many electrons does that represent?",
  choices:[],
  a:"Three fatty acids times two double bonds gives six double bonds. Each needs one H<sub>2</sub>, or two hydrogen atoms, so 12 hydrogen atoms in all. Each hydrogen atom carries one electron, so the triglyceride gains 12 electrons and is reduced. Count the electrons, not just the hydrogens."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what makes a trans fat different.",
 a:"Fats with double bonds can have them in two shapes, cis, which bends the chain, and trans, which keeps it straight. Most natural plant oils have the bent cis shape, which is why they're liquid. Trans fats were mostly made when factories partly hydrogenated oils to make them solid and longer lasting, and some double bonds flipped to the straight shape along the way. Straight trans chains pack and behave like saturated fat, and industrial trans fats raise LDL cholesterol and lower HDL, increasing heart disease risk. So a trans fat has the same atoms as a healthy oil but a different shape, and the shape changes everything."},
{p:"<b>Notice what we did.</b> When two molecules had the same formula, we asked what else could vary, and the answer was geometry. A locked double bond turned one shape change into a different melting point, a different membrane and a different disease risk."}
]};
