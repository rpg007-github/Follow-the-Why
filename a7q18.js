window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q18 = {
title: "Why does blood sugar stay steady whether you ate or fasted?",
blocks: [
{p:"Eat a big stack of pancakes, and an hour later your blood glucose is up, but only modestly. Skip breakfast and lunch, and your blood glucose drifts down, but only a little. In a healthy person it stays in a narrow range, roughly 70 to 100 milligrams per deciliter when fasting and not much higher after meals. Your intake swings from feast to nothing, but the level barely moves. How? Something is adding and removing glucose to match. The question to ask is: who adds glucose, who removes it, and who decides?"},

{h:"Fundamentals"},
{q:"Why does the body care so much about keeping blood glucose steady?",
 a:"Because some tissues depend on it. The brain burns glucose constantly and stores very little. Red blood cells have no mitochondria, so they can only use glucose, through glycolysis. If glucose falls too low, the brain is the first to suffer: confusion, then seizures, then loss of consciousness. Too high for too long is also harmful, damaging blood vessels, nerves, kidneys and eyes over years, as in diabetes."},
{q:"After a meal, where does extra glucose go?",
 a:"Insulin rises, and glucose gets stored. Muscle and fat take it up through GLUT4 transporters. The liver builds glycogen and, when glycogen is full, converts the extra into fat. So the level rises a bit, then storage pulls it back down."},
{q:"Between meals and overnight, where does glucose come from?",
 a:"Mostly from the liver. Insulin falls and glucagon rises, so the liver breaks down its glycogen and releases glucose. Liver glycogen is the short term reserve, and it's largely used up after roughly a day without food."},
{q:"What happens when liver glycogen runs low?",
 a:"The liver switches to making new glucose, called gluconeogenesis, from lactate, amino acids, mostly from muscle protein, and glycerol from fat. The kidney helps too, especially in a long fast. So the source changes over time, but the output to the blood stays roughly the same."},

{q:"What actually senses blood glucose?",
 a:"The islets of the pancreas. Beta cells sense rising glucose by how much ATP they can make from it, and release insulin. Alpha cells respond to falling glucose by releasing glucagon. The brain also senses glucose and can trigger epinephrine release when glucose drops. The sensors are built into the same cells that send the signals."},
{p:"So the liver is the buffer. It absorbs glucose when there's too much and releases it when there's too little. Let's see what makes the liver suited for that job."},

{h:"Connecting the courses"},
{q:"Think of a thermostat that controls both a heater and an air conditioner. How does that fit blood glucose control, and where does the analogy stop working?",
 a:"It fits the idea of negative feedback from Biology II: a sensor detects a change and triggers a response that opposes it. Insulin is the air conditioner, lowering glucose. Glucagon is the heater, raising it. Where it stops working: a thermostat flips on and off, but these hormones change gradually, and both are present in different amounts at the same time. The ratio of insulin to glucagon is what really matters. And there are backup heaters: epinephrine, cortisol and growth hormone all raise glucose too."},
{q:"The liver uses glucokinase, which has a high Km for glucose. Why is that ideal for a buffer organ?",
 a:"A high Km means the enzyme only speeds up when glucose is high. So the liver traps and stores glucose mainly after meals, when there's extra, and leaves it alone during fasting, so the brain gets it. The liver also has GLUT2, a transporter that lets glucose move in or out freely depending on concentration. Structure begets function: the enzymes are tuned to make the liver a sensor."},
{q:"Why can the liver release glucose when muscle can't?",
 a:"The liver has glucose 6 phosphatase, which removes the phosphate from glucose 6 phosphate so free glucose can leave the cell. Muscle lacks it. So muscle glycogen is for the muscle. Liver glycogen is for the whole body."},
{q:"Can the body turn fat into glucose? Think through what you know from the Krebs cycle.",
 a:"Not from the fatty acid chains. Beta oxidation turns them into acetyl CoA, two carbon pieces. The step from pyruvate to acetyl CoA can't be reversed, and in the Krebs cycle, two carbons come in as acetyl CoA and two leave as carbon dioxide. So there's no net carbon left over to build glucose. The glycerol backbone of fat can become glucose, though. That's a small amount, but it counts."},

{h:"Predicting new cases"},
{q:"Fasting goes on for days. Muscle protein is a major source of carbons for new glucose. Why doesn't the body simply keep breaking down muscle until it's gone?",
 a:"Because the brain adapts. As the fast continues, the liver makes ketone bodies from fat, and their levels rise high enough that the brain starts using them for a large share of its fuel. The brain then needs less glucose, so less muscle protein has to be broken down to make it. Ketones are a way to feed the brain with fat indirectly, since fat can't be turned into glucose."},
{q:"Someone with type 1 diabetes takes too much insulin. Predict what happens and what the body tries to do.",
 a:"Glucose falls because tissues take it up and the liver stops releasing it. The body fires its backup systems: glucagon, and epinephrine, which causes shakiness, sweating and a racing heart. Those warning symptoms are the body's alarm. If glucose keeps falling, the brain is affected. Glucose by mouth or glucagon can correct it."},
{q:"Glycogen storage disease type I, also called von Gierke disease, is a deficiency of glucose 6 phosphatase. Predict the symptoms.",
 a:"The liver can't release free glucose, either from glycogen or from gluconeogenesis, since both end at glucose 6 phosphate. So the person has severe low blood sugar after even a short fast. The trapped glucose 6 phosphate backs up into glycogen, enlarging the liver, and into glycolysis, raising lactate. The tempting wrong answer is that only glycogen breakdown is affected. Gluconeogenesis needs the same final enzyme, so it's blocked too."},
{q:"A red blood cell takes up glucose with GLUT1, a transporter that doesn't depend on insulin. Why does that make sense?",
 a:"Red blood cells need glucose all the time and have no other fuel option. If their glucose uptake depended on insulin, they would starve between meals. The brain is similar. So the tissues that must always be fed have insulin independent transporters, and the tissues that store, muscle and fat, are the ones insulin controls."},
{q:"During a race, muscle burns glucose fast, yet blood glucose stays fairly steady for a long time. Predict how.",
 a:"As muscles use glucose, insulin falls and glucagon and epinephrine rise. The liver releases more glucose from glycogen and makes more from lactate, which the muscles are producing, and from glycerol released from fat. Muscle also shifts toward burning more fat. Output rises to match use, so the level holds until liver glycogen runs low."},

{h:"MCAT level"},
{mcat:{passage:"Researchers measure blood glucose and its sources in healthy volunteers during a 3 day fast. In the first hours, most glucose released into the blood comes from liver glycogen. By the end of the first day, gluconeogenesis supplies most of it. By day 3, blood ketones are much higher than at the start, and urinary nitrogen, a marker of protein breakdown, is lower than on day 1. Blood glucose falls only slightly over the 3 days. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does the source of blood glucose shift from glycogen to gluconeogenesis?",
  choices:["A. Liver glycogen is limited and is largely used up by about a day","B. Gluconeogenesis is faster than glycogen breakdown","C. Insulin rises during a fast","D. Muscle begins releasing glucose"],
  a:"A. Liver glycogen is a small reserve. B is tempting but backward: glycogen breakdown is the faster response. C is false, insulin falls. D is false, muscle lacks glucose 6 phosphatase."},
 {q:"Why does urinary nitrogen fall between day 1 and day 3?",
  choices:["A. The brain uses more ketones, so less muscle protein is broken down for glucose","B. The kidneys stop filtering","C. Amino acids become ketones","D. Protein synthesis stops"],
  a:"A. Ketones spare glucose, which spares muscle protein. C is tempting, since some amino acids can make ketone bodies, but that wouldn't lower nitrogen loss. B and D aren't supported by the passage."},
 {q:"Which statement best explains why blood glucose falls only slightly over the 3 days?",
  choices:["A. The brain uses glucose","B. The liver adjusts its output to match use, switching sources as needed, while ketones reduce the brain's demand","C. Red blood cells lack mitochondria","D. Fat contains more energy than glucose"],
  a:"B. Supply is matched to demand, and demand drops as ketones rise. A, C and D are all true but don't answer the question. They explain why glucose matters or describe fuels, not why the level stays steady."},
 {q:"Discrete question. Fatty acids with an even number of carbons cannot provide net carbons for glucose. Which part of a triglyceride can, and where does it enter gluconeogenesis?",
  choices:[],
  a:"Glycerol, the three carbon backbone. The liver phosphorylates it and oxidizes it to dihydroxyacetone phosphate, a glycolysis intermediate, which can then run up the gluconeogenesis pathway to glucose. The fatty acid chains become acetyl CoA, and since pyruvate dehydrogenase is irreversible and the Krebs cycle loses two carbons for every two it takes in, acetyl CoA provides no net glucose."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why blood sugar stays steady whether you ate or fasted.",
 a:"Your liver acts as a buffer, soaking up sugar when there's extra and releasing it when there isn't. After a meal, insulin tells the liver, muscle and fat to store the sugar. Between meals, glucagon tells the liver to release stored sugar, and when that runs out, to make new sugar from protein, lactate and the backbone of fat. In a long fast, the liver also makes ketones from fat, so the brain needs less sugar. The result is a steady supply to the brain and red blood cells, which can't go without it."},
{p:"<b>Notice what we did.</b> We asked who adds glucose and who removes it. A steady level always means inputs and outputs are being matched, so find the organs on each side and the signals between them."}
]};
