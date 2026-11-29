window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q09 = {
title: "How does the body make glucose during a fast?",
blocks: [
{p:"You went to bed at 11 and haven't eaten since dinner. By morning your blood sugar is still normal. Skip breakfast and lunch, and it's still normal. Your brain has been using glucose the whole time, and so have your red blood cells. So where is that glucose coming from? There's no meal going in. The real question is: how does the body keep making a fuel it isn't being fed? Let's follow the timeline."},

{h:"Fundamentals"},
{q:"In the first hours after a meal, where does blood glucose come from?",
 a:"Liver glycogen. Glycogen is a branched chain of glucose units stored in the liver and muscle. When blood sugar starts to fall, the liver breaks glycogen down and releases glucose into the blood. It's the fast, short term supply. Liver glycogen lasts roughly a day of fasting, depending on activity and how much was stored."},
{q:"Muscle has even more glycogen than the liver in total. Why can't muscle glycogen keep blood sugar up?",
 a:"Muscle lacks glucose 6 phosphatase, the enzyme that removes the phosphate from glucose 6 phosphate. Without it, glucose stays phosphorylated and trapped in the muscle cell, because the transporter won't carry the charged form out. So muscle glycogen fuels only the muscle itself. The liver, and to a smaller extent the kidney, have the enzyme and can release free glucose."},
{q:"After glycogen runs low, what process takes over?",
 a:"Gluconeogenesis, which literally means making new glucose. The liver builds glucose from smaller molecules that aren't carbohydrates. It's mostly in the liver, with the kidney contributing more during a long fast."},
{q:"What raw materials does the liver use?",
 a:"Lactate from red blood cells and muscle, amino acids, especially alanine, from muscle protein, and glycerol from fat. In the kidney, glutamine is important. Notice what's not on the list: fatty acids. Humans can't make net glucose from them."},
{q:"Which hormones run this switch?",
 a:"Glucagon rises and insulin falls when blood sugar drops. Glucagon tells the liver to break down glycogen and to turn up gluconeogenesis. Cortisol helps over longer periods by encouraging protein breakdown, which supplies amino acids. Epinephrine adds a quick push during stress."},

{p:"So that's the plan. Now the interesting part: is gluconeogenesis just glycolysis run backward?"},

{h:"Connecting the courses"},
{q:"Glycolysis is downhill overall. From General Chemistry, why can't the cell simply run it in reverse to make glucose?",
 a:"Because three steps of glycolysis have a large negative ΔG: hexokinase, phosphofructokinase and pyruvate kinase. Running those backward would be steeply uphill. The other seven steps are close to equilibrium and run either way. So gluconeogenesis reuses those seven and builds detours around the three steep ones, using different enzymes and spending energy to make each detour downhill."},
{q:"What are the detours?",
 a:"Around pyruvate kinase: pyruvate carboxylase adds a CO<sub>2</sub> to pyruvate to make oxaloacetate in the mitochondria, using ATP and biotin, then PEP carboxykinase turns oxaloacetate into phosphoenolpyruvate, using GTP. Around phosphofructokinase: fructose 1,6 bisphosphatase removes a phosphate. Around hexokinase: glucose 6 phosphatase, in the endoplasmic reticulum, removes the last phosphate. Two enzymes for the first detour, one each for the other two."},
{q:"Making one glucose from two pyruvates costs 4 ATP, 2 GTP and 2 NADH. During a fast, what pays for that?",
 a:"Fat. The liver burns fatty acids by beta oxidation, which provides plenty of ATP and NADH. So fat can't provide the carbons, but it provides the energy. Acetyl CoA from fat also activates pyruvate carboxylase, which nudges pyruvate toward glucose instead of being burned. It's an elegant division of labor."},
{q:"Why doesn't the liver run glycolysis and gluconeogenesis at full speed at the same time?",
 a:"It would be a futile cycle. Turning glucose to pyruvate and back would just burn ATP with nothing gained. The liver prevents it with reciprocal control. A signaling molecule, fructose 2,6 bisphosphate, activates phosphofructokinase and inhibits fructose 1,6 bisphosphatase. Glucagon lowers fructose 2,6 bisphosphate, so glycolysis slows and gluconeogenesis speeds up. One switch, two opposite effects."},
{q:"Muscle sends alanine to the liver. Why alanine, and what happens to its nitrogen?",
 a:"Muscle takes amino groups from breaking down amino acids and puts them on pyruvate, making alanine. Alanine travels to the liver, where the amino group is removed and becomes urea, and the leftover carbon skeleton is pyruvate, which becomes glucose. The glucose can go back to the muscle. That's the glucose alanine cycle. It moves nitrogen to the liver safely and delivers carbons for glucose at the same time."},

{h:"Predicting new cases"},
{q:"In von Gierke disease, glucose 6 phosphatase is missing. Predict what happens when a child with this disease fasts for several hours.",
 a:"Blood sugar falls sharply. The liver can break glycogen down and run gluconeogenesis, but it can't release the final free glucose. Glucose 6 phosphate builds up in the liver and gets pushed into other routes, so the liver enlarges with glycogen and fat, and lactate rises. Frequent feeding, often with slowly digested starch, is part of how it's managed."},
{q:"Heavy drinking without eating can cause low blood sugar. Why?",
 a:"Breaking down alcohol in the liver makes lots of NADH. High NADH pushes pyruvate toward lactate and oxaloacetate toward malate, which pulls both away from gluconeogenesis. If glycogen is already used up, the liver can't keep up with glucose demand, and blood sugar falls. This is a real reason alcohol plus fasting can be dangerous."},
{q:"Metformin, a common type 2 diabetes drug, lowers the amount of glucose the liver releases. Why would reducing liver glucose output lower blood sugar?",
 a:"In type 2 diabetes, the liver often keeps making glucose even when blood sugar is already high, partly because its response to insulin is weak. Reducing that output lowers fasting blood sugar. Exactly how metformin does this is still being studied, and several mechanisms have been proposed. It's a good case where a drug's effect is clear even though its full mechanism isn't."},
{q:"After a few days of fasting, the brain uses less glucose and more ketones. Predict how that changes gluconeogenesis and muscle loss.",
 a:"Gluconeogenesis slows, because the brain needs less glucose. Since amino acids from muscle are a main source of carbons, less muscle has to be broken down. Ketones are protein savers. Red blood cells still need glucose, but they return lactate, which the liver recycles."},

{h:"MCAT level"},
{mcat:{passage:"A child is tested for a suspected liver enzyme disorder. After an overnight fast, blood glucose is low and blood lactate is high. Glucagon is injected. In a healthy child, glucagon would raise blood glucose within minutes. In this child, blood glucose rises very little, but blood lactate increases further. Liver imaging shows the liver is enlarged. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which enzyme is most likely missing?",
  choices:["A. Glycogen phosphorylase","B. Glucose 6 phosphatase","C. Muscle glycogen phosphorylase","D. Pyruvate kinase"],
  a:"B. Glucagon triggers glycogen breakdown, but if the final step that frees glucose is missing, glucose 6 phosphate is diverted into glycolysis instead, which raises lactate. A would prevent glycogen breakdown altogether, so lactate wouldn't rise as glycogen is mobilized. C affects muscle, not blood glucose. D is not involved in releasing glucose."},
 {q:"Why does lactate rise after glucagon?",
  choices:["A. Glucagon is converted to lactate","B. Trapped glucose 6 phosphate enters glycolysis and is converted to pyruvate and then lactate","C. Lactate is made in the brain","D. Glucagon increases glycogen breakdown"],
  a:"B. The glucose from glycogen can't leave the liver, so it's pushed down glycolysis, and much of the pyruvate becomes lactate. D is the trap: true, glucagon does increase glycogen breakdown, but that alone doesn't explain why lactate, rather than glucose, is the product. A is nonsense chemically."},
 {q:"Which feeding strategy would best prevent low blood sugar overnight?",
  choices:["A. A high fat meal before bed","B. Slowly digested starch given regularly","C. A high protein meal before bed","D. Fasting longer to build tolerance"],
  a:"B. Slowly digested starch provides a steady supply of glucose from the gut, which doesn't depend on the missing liver enzyme. A and C depend on the liver making and releasing glucose, which is exactly what's broken. D would worsen hypoglycemia."},
 {q:"Discrete question. Count the high energy phosphates spent to make one glucose from two pyruvates, and compare with the ATP gained from glycolysis.",
  choices:[],
  a:"Six spent: 2 ATP at pyruvate carboxylase, 2 GTP at PEP carboxykinase and 2 ATP at phosphoglycerate kinase, two of each because there are two pyruvates. Glycolysis gains only 2. So making glucose costs 3 times what breaking it down yields, which is why the two pathways are controlled so they don't run together."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how your body keeps making glucose while you're fasting.",
 a:"For the first several hours, your liver breaks down its stored sugar, glycogen, and releases glucose into your blood. As that runs low, the liver starts building brand new glucose from leftovers: lactate, amino acids from muscle protein, and the glycerol part of fat. It can't just run sugar breakdown backward, because three steps are too steeply downhill, so it uses special detour enzymes and spends energy to make them work. That energy comes from burning fat, even though fat itself can't become glucose. After a few days, your brain switches partly to ketones, so you need less new glucose and save muscle."},
{p:"<b>Notice what we did.</b> We asked whether a pathway can simply run backward, then found the steps where ΔG says no. Spotting the irreversible steps tells you where the cell has to build detours and where it can control the flow."}
]};
