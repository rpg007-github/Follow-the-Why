window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q12 = {
title: "How does insulin change metabolism?",
blocks: [
{p:"You just ate a bowl of pasta. Within an hour, a flood of glucose hits your blood. Where does it all go? Your blood can only hold a few grams of glucose at a time, so something has to tell your tissues to pull it out and put it away. That something is insulin. Most students learn insulin as the hormone that lowers blood sugar. True, but that's the headline, not the story. Insulin is really the body's signal that says food is here, so store it. Let's take that apart."},

{h:"Fundamentals"},
{q:"What is insulin made of, and where is it made?",
 a:"Insulin is a small protein, a peptide hormone, made by the beta cells of the pancreatic islets. Because it's a protein, it can't simply cross a cell membrane. It's water soluble and the membrane's interior is oily, so it has to bind a receptor on the outside of the cell. That's also why insulin can't be swallowed as a pill: your digestive enzymes would break it down like any other protein in your meal."},
{q:"What tells the beta cell to release insulin?",
 a:"Rising blood glucose. Glucose enters the beta cell and gets broken down, so ATP goes up. That extra ATP closes potassium channels that are sensitive to ATP. Potassium normally leaks out and keeps the inside of the cell negative, so closing those channels makes the membrane depolarize. Depolarization opens voltage gated calcium channels, calcium rushes in, and calcium triggers the vesicles of insulin to fuse with the membrane. So the beta cell measures glucose by measuring how much ATP it can make from it."},
{q:"So if insulin is the store it signal, what does it tell the body to store, and in what form?",
 a:"Glucose gets stored as glycogen in liver and muscle. Extra fuel gets stored as fat, mostly triglyceride in adipose tissue. Amino acids get built into protein. Notice the pattern: insulin pushes cells toward building big molecules from small ones. Building is uphill, so it costs energy, and right after a meal is exactly when the cell has energy to spare."},
{q:"Does insulin act on every tissue the same way?",
 a:"No, and this is a common mistake. Muscle and fat need insulin to take up much glucose, because insulin moves glucose transporters called GLUT4 from inside the cell up to the membrane. The brain and red blood cells don't depend on insulin for glucose entry. That makes sense: the brain has to get fuel whether you just ate or not. The liver is in between. Glucose gets into the liver freely, but insulin changes what the liver does with it."},

{q:"After a meal, insulin is high. Is that a good time for the body to burn stored fat?",
 a:"No, and insulin makes sure it doesn't. With fresh glucose arriving, the sensible move is to burn some glucose and store the rest. Burning fat at the same time as storing it would waste energy. So insulin turns fat release down. The flip side is that fat burning rises when insulin falls, between meals and overnight."},
{p:"Okay, so insulin is a signal. But a signal only matters if it changes enzymes. Let's follow it into the cell."},

{h:"Connecting the courses"},
{q:"Insulin binds its receptor on the outside of the cell. How does that change anything inside? Where did you learn the type of receptor?",
 a:"From Biology I cell signaling. The insulin receptor is a receptor tyrosine kinase. When insulin binds, the receptor adds phosphate groups to tyrosines on itself and on docking proteins inside the cell. That sets off a cascade of kinases. One branch moves GLUT4 vesicles to the membrane. Another branch changes which enzymes are phosphorylated. Structure begets function: adding a phosphate, with its negative charge, changes an enzyme's shape and so changes whether it works."},
{q:"Glucagon and epinephrine work by raising cAMP and turning on a kinase called PKA, which phosphorylates enzymes. How does insulin push the opposite way?",
 a:"Insulin lowers cAMP by activating an enzyme that breaks cAMP down, and it activates a protein phosphatase that removes phosphates. So many enzymes that glucagon turned on by phosphorylation, insulin turns off by dephosphorylation, and the reverse. Glycogen synthase is the classic case: it's active when dephosphorylated, so insulin turns glycogen building on. Glycogen phosphorylase is active when phosphorylated, so insulin turns glycogen breakdown off."},
{q:"In the liver, insulin turns glycolysis up and gluconeogenesis down. Why would the cell want both switches thrown together?",
 a:"Because they run in opposite directions. If the liver made glucose and broke it down at the same time, it would just spin in a circle and burn ATP for nothing. That's called a futile cycle. Insulin raises a molecule called fructose 2,6 bisphosphate, which activates PFK1, the key glycolysis enzyme, and inhibits the opposing gluconeogenesis enzyme. One signal, two switches, no wasted cycling."},
{q:"How does insulin make you store fat, and keep stored fat from leaking out?",
 a:"Two moves. In the liver, insulin activates acetyl CoA carboxylase, the first committed step in building fatty acids. In adipose tissue, insulin turns on lipoprotein lipase on the blood vessel walls, which frees fatty acids from circulating triglycerides so fat cells can take them up. At the same time, insulin shuts down hormone sensitive lipase inside the fat cell, the enzyme that releases stored fat. Store it, and don't let it out."},

{h:"Predicting new cases"},
{q:"In type 1 diabetes, the immune system destroys the beta cells. Predict what happens to blood glucose, fat breakdown and protein in muscle.",
 a:"Without insulin, muscle and fat can't pull much glucose in, and the liver keeps making glucose as if you were fasting, so blood glucose climbs. Hormone sensitive lipase is no longer held back, so fat pours out of adipose tissue. Protein breakdown in muscle increases, feeding amino acids to the liver for more glucose. The body behaves as if it's starving while blood sugar is sky high. That's why untreated type 1 diabetes causes weight loss."},
{q:"In type 2 diabetes, insulin is usually present, at least early on. So why is glucose high?",
 a:"The tissues respond less to it, which is called insulin resistance. The beta cells compensate by making more insulin, and for a while that works. Over time the beta cells can't keep up, and glucose rises. The tempting wrong answer is that type 2 means no insulin. Early on, insulin levels can actually be higher than normal."},
{q:"Doctors sometimes give insulin together with glucose to a patient with dangerously high blood potassium. Why would insulin lower potassium?",
 a:"Insulin stimulates the sodium potassium pump, which pushes potassium into cells. That moves potassium out of the blood and into tissues. The glucose is given so the patient's blood sugar doesn't fall too low. It's a reminder that insulin does more than handle sugar."},
{q:"Exercise moves GLUT4 to the muscle membrane even without insulin. Why does that matter for someone with insulin resistance?",
 a:"It gives muscle a second door. Contraction itself triggers GLUT4 to move to the surface through a different signal, so working muscle can pull glucose out of the blood even when insulin signaling is weak. That's part of why exercise helps control blood glucose in type 2 diabetes."},
{q:"Someone with type 1 diabetes skips an insulin dose but eats a normal meal. Predict what happens to their blood glucose after the meal compared with a person without diabetes.",
 a:"It climbs much higher and stays high much longer. Without insulin, muscle and fat can't open their GLUT4 doors, the liver keeps releasing glucose as if fasting, and glycogen building stays low. In a person without diabetes, insulin release after the meal pulls glucose back toward normal within a few hours."},

{h:"MCAT level"},
{mcat:{passage:"Isolated pancreatic islets are bathed in low or high glucose, with or without Drug S. Drug S binds and closes the ATP sensitive potassium channel in beta cells. In low glucose without Drug S, little insulin is released. In high glucose without Drug S, insulin release rises sharply. In low glucose with Drug S, insulin release rises. A second set of islets is given high glucose plus a blocker of voltage gated calcium channels, and insulin release stays low. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does Drug S increase insulin release even in low glucose?",
  choices:["A. It mimics the effect of high ATP by closing potassium channels, depolarizing the cell","B. It increases glucose entry into the beta cell","C. It opens potassium channels, making the cell more negative","D. Beta cells release more insulin whenever glucose is low"],
  a:"A. High ATP normally closes these channels. Drug S closes them directly, so the cell depolarizes and releases insulin without needing extra glucose. B is tempting, but the passage says Drug S acts on the channel, not on glucose transport. C has the direction backward: opening potassium channels would hyperpolarize the cell and reduce release. D is simply false."},
 {q:"Why does the calcium channel blocker prevent insulin release in high glucose?",
  choices:["A. It prevents glucose from entering the cell","B. Calcium entry is the step that triggers vesicle fusion","C. It lowers ATP in the beta cell","D. Beta cells make insulin only when calcium channels are closed"],
  a:"B. Glucose still enters, ATP still rises and the cell still depolarizes, but without calcium entering, the vesicles don't fuse with the membrane. A and C place the block too early in the chain. The blocker acts downstream of glucose metabolism."},
 {q:"A student concludes that Drug S could lower blood glucose in a patient. Which statement best supports that conclusion?",
  choices:["A. Insulin is a peptide hormone made in beta cells","B. Drug S increases insulin release, and insulin moves GLUT4 to muscle and fat membranes","C. The brain takes up glucose without insulin","D. Insulin binds a receptor tyrosine kinase"],
  a:"B. It links the drug's effect to a mechanism that removes glucose from the blood. A and D are true but don't answer the question: they describe insulin without connecting Drug S to lower glucose. C is true too, but it describes glucose uptake that doesn't depend on insulin at all, so it can't explain the drug's effect. Drugs that work like Drug S, the sulfonylureas, are a real class used in type 2 diabetes, and they only work if the patient still has working beta cells."},
 {q:"Discrete question. Beta cells make insulin from a precursor, proinsulin, which is cut into insulin plus a fragment called C peptide, released in equal amounts. Injected insulin has no C peptide. A patient has very high blood insulin and very low C peptide. What does that suggest?",
  choices:[],
  a:"The insulin is coming from outside the body, from an injection, not from the patient's own beta cells. If the beta cells were overproducing insulin, as with an insulin secreting tumor, C peptide would be high too, because the two are cut from the same precursor one to one. C peptide is a fingerprint of the body's own insulin."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how insulin changes metabolism.",
 a:"Insulin is a hormone your pancreas releases when blood sugar rises after a meal. It tells your body that food is here, so store it. Muscle and fat open more doors for glucose, the liver stops making new glucose, and the body builds glycogen, fat and protein. It also shuts off the release of stored fat. When insulin is missing or ignored, as in diabetes, the body acts as if it's starving even though blood sugar is high."},
{p:"<b>Notice what we did.</b> We stopped treating insulin as a sugar lowering hormone and asked what message it carries. Once you know the message is store it, you can predict what it does to almost every pathway."}
]};
