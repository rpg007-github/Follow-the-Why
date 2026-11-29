window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q08 = {
title: "Why can't humans turn fat into glucose?",
blocks: [
{p:"You can turn glucose into fat. Eat extra carbohydrates and your liver does it every day. So why can't you run it backward? During a long fast, your brain and red blood cells still need glucose, and you're carrying pounds of stored fat. It would be very convenient to turn that fat into sugar. Yet your body breaks down muscle protein instead. A sprouting seed, on the other hand, turns its fat into sugar easily. What does the seed have that you don't? Let's reason it out."},

{h:"Fundamentals"},
{q:"What does fat break down into?",
 a:"A triglyceride breaks into one glycerol and three fatty acids. The fatty acids are cut by beta oxidation into two carbon pieces, acetyl CoA. So a fatty acid with 16 carbons becomes 8 acetyl CoA. Nearly all of fat's carbons end up as acetyl CoA."},
{q:"Glucose is made in the liver from what starting molecules?",
 a:"From pyruvate, lactate, certain amino acids, glycerol, and oxaloacetate and other Krebs cycle intermediates. These all can be turned into oxaloacetate or pyruvate and then built up into glucose. Notice what's missing from that list: acetyl CoA."},
{q:"Can acetyl CoA be turned back into pyruvate?",
 a:"No. Pyruvate dehydrogenase, the enzyme that makes acetyl CoA from pyruvate, releases a CO<sub>2</sub> and has a large negative ΔG. It's effectively irreversible, and there's no other enzyme in humans that makes pyruvate from acetyl CoA. That's a one way door."},
{q:"So which part of a fat molecule can become glucose?",
 a:"The glycerol. The liver converts glycerol to dihydroxyacetone phosphate, DHAP, an intermediate of glycolysis, and from there it can be built into glucose. But glycerol is three carbons out of a molecule with more than fifty. It's a small share. The common wrong answer is \"none of it.\" A little of it can, just not the fatty acids."},
{q:"Is this true for every organism?",
 a:"No. Plants, many bacteria and fungi can turn acetyl CoA into glucose. Germinating oil seeds, like sunflower and castor beans, do it to feed the young plant before it can photosynthesize. So the limit is about which enzymes an organism has, not about chemistry being impossible."},

{p:"So the one way door explains why acetyl CoA can't go back to pyruvate. But there's another route: acetyl CoA enters the Krebs cycle, and Krebs intermediates can make glucose. Why doesn't that work?"},

{h:"Connecting the courses"},
{q:"From Biology I, count the carbons. Two carbons of acetyl CoA enter the Krebs cycle each turn. How many leave as CO<sub>2</sub>?",
 a:"Two. Acetyl CoA's two carbons join four carbon oxaloacetate to make six carbon citrate. Two CO<sub>2</sub> are released, and four carbon oxaloacetate comes back. Two in, two out. There's no net gain of carbon, so the cycle can't make extra oxaloacetate from acetyl CoA."},
{q:"If you pulled oxaloacetate out of the cycle to make glucose, what would happen?",
 a:"The cycle would run short. Every oxaloacetate removed is one less molecule available to accept the next acetyl CoA. You'd be spending the cycle's carrier, not making new material. To make glucose, the cell needs a net supply of oxaloacetate, and acetyl CoA can't provide one in humans."},
{q:"Here's a trap. If you feed an animal acetyl groups with radioactive carbons, the label does appear in glucose. Doesn't that prove fat can become glucose?",
 a:"No. The labeled carbons get swapped into the cycle's intermediates, so some labeled oxaloacetate gets used for glucose. But for every labeled carbon that enters, an equal number of carbons left as CO<sub>2</sub>. The amount of glucose made doesn't increase. Label appearing is not the same as net synthesis. It's like swapping your coins for someone else's: the coins in your pocket change, but you don't have more money."},
{q:"How do plants and bacteria get around the carbon problem?",
 a:"The glyoxylate cycle. Two enzymes, isocitrate lyase and malate synthase, let them skip the two steps of the Krebs cycle that release CO<sub>2</sub>. Isocitrate is split into succinate and glyoxylate, and glyoxylate joins a second acetyl CoA to make malate. Two acetyl CoA in, one net four carbon molecule out, which can become oxaloacetate and then glucose. Humans don't have these two enzymes. Structure begets function: two missing enzymes, a whole different metabolism."},
{q:"Fatty acids with an odd number of carbons are an exception. Why?",
 a:"Beta oxidation of an odd chain fatty acid leaves a three carbon piece at the end, propionyl CoA, instead of acetyl CoA. Propionyl CoA is converted to succinyl CoA, a Krebs intermediate, which adds net carbon to the cycle and can become glucose. One step needs vitamin B12. Odd chain fatty acids are uncommon in the diet, so this route adds only a little glucose."},

{h:"Predicting new cases"},
{q:"During a long fast, your brain still needs fuel. Since fatty acids can't become glucose, where does the glucose come from after liver glycogen runs out?",
 a:"Mainly from amino acids released from muscle protein, plus glycerol from fat and lactate recycled from tissues like red blood cells. The amino acid carbons can become pyruvate or Krebs intermediates and then glucose. That's why prolonged starvation wastes muscle. As ketones rise, the brain uses less glucose, which slows the muscle loss."},
{q:"A person on a very low carbohydrate diet is still producing glucose and has a normal blood sugar. How, if fat can't become glucose?",
 a:"The liver makes glucose from amino acids from the diet and body protein, from glycerol from fat, and from recycled lactate. The fat is still useful: burning it provides the ATP and NADH that pay for making glucose. Fat powers gluconeogenesis even though it can't supply its carbons."},
{q:"Predict what would happen if you could add the glyoxylate cycle enzymes to human liver cells.",
 a:"In principle, the liver could make net glucose from fatty acids, because acetyl CoA could produce new four carbon molecules without losing both carbons as CO<sub>2</sub>. Muscle protein would be spared during fasting. This is a thought experiment, not a treatment, but it tests whether you really understand where the block is: the problem is two missing enzymes, not the chemistry of fat itself."},
{q:"Why can red blood cells never live on fat, even indirectly through ketones?",
 a:"Red blood cells have no mitochondria. Fatty acids are oxidized in mitochondria, and ketones are converted to acetyl CoA and burned in the Krebs cycle, also in mitochondria. Red blood cells can only use glucose through glycolysis. So the body must always keep some glucose available, and since fat can't provide it, protein, glycerol and lactate have to."},

{h:"MCAT level"},
{mcat:{passage:"Researchers fed fasted rats acetate labeled with radioactive carbon. Within hours, radioactive carbon appeared in blood glucose. However, the total amount of glucose produced by the liver did not increase compared with rats given unlabeled acetate. In a separate experiment, labeled glycerol was given; radioactive carbon appeared in glucose, and total glucose production increased. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains why labeled carbon from acetate appeared in glucose?",
  choices:["A. Acetate is converted directly to pyruvate","B. Labeled carbons were exchanged into Krebs cycle intermediates used for glucose synthesis","C. Rats have the glyoxylate cycle","D. Acetate is a three carbon molecule"],
  a:"B. Acetyl CoA's labeled carbons enter the cycle, and oxaloacetate drawn off for glucose can carry some label, even though no net oxaloacetate was made. A is wrong because no human or rat enzyme converts acetyl CoA to pyruvate. C is wrong because rats, like humans, lack those enzymes, which the lack of increased glucose supports. D is false: acetate has two carbons."},
 {q:"Why did glycerol increase total glucose production while acetate did not?",
  choices:["A. Glycerol is more soluble in water","B. Glycerol is converted to a glycolytic intermediate, providing net carbon for glucose","C. Glycerol is part of fat","D. Glycerol activates insulin release"],
  a:"B. Glycerol becomes DHAP, which goes straight into the gluconeogenic pathway and adds carbon. C is the trap: true, glycerol is part of fat, but that doesn't explain why it behaves differently from acetate. A is irrelevant to net synthesis. D would reduce glucose production, not increase it."},
 {q:"Which conclusion is best supported by the acetate experiment?",
  choices:["A. Acetate is converted into net glucose in rats","B. The appearance of label in a product doesn't prove net synthesis of that product","C. Fasting rats don't make glucose","D. Acetate blocks gluconeogenesis"],
  a:"B. The label shows carbon traveled, but the unchanged total shows no new glucose was made from acetate. A ignores the total glucose data. C contradicts the passage. D isn't supported, since glucose production didn't fall."},
 {q:"Discrete question. A triglyceride contains glycerol and three 16 carbon fatty acids. What fraction of its carbons can become net glucose in a human?",
  choices:[],
  a:"About 3 out of 51, roughly 6 percent. Glycerol has 3 carbons and the three fatty acids have 48. Only the glycerol carbons can contribute to net glucose, because fatty acids become acetyl CoA, and acetyl CoA can't make net oxaloacetate or pyruvate in humans."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why humans can't turn fat into glucose.",
 a:"When you burn fat, almost all of it is chopped into two carbon pieces. Those pieces can't be turned back into the three carbon molecule that glucose is built from, because the step that made them can only run one way. They can enter a recycling loop called the Krebs cycle, but that loop releases two carbons as carbon dioxide for every two that come in, so there's never any carbon left over to build sugar. Plants have two extra enzymes that skip those losses, which is how seeds turn their oil into sugar. Humans don't, so during a long fast we make glucose from protein and the small glycerol part of fat."},
{p:"<b>Notice what we did.</b> We counted carbons. When a question asks whether one molecule can become another, track the atoms in and the atoms out, and the answer usually becomes clear."}
]};
