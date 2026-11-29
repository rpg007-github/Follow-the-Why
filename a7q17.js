window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q17 = {
title: "What happens in diabetic ketoacidosis?",
blocks: [
{p:"A teenager comes to the emergency department breathing deep and fast, very thirsty, urinating constantly, vomiting, with a fruity smell on the breath. Blood glucose is very high, and the blood is acidic. This is diabetic ketoacidosis, often called DKA, and it can be the first sign that someone has type 1 diabetes. Here's the puzzle: the blood is overflowing with glucose, yet the body is burning fat so fast that it poisons itself with acid. How does too much sugar lead to starving cells? Let's reason it through, one organ at a time."},

{h:"Fundamentals"},
{q:"What's missing in DKA, and what's in excess?",
 a:"Insulin is missing, or nearly so. Glucagon and stress hormones like epinephrine and cortisol are high. Remember the messages: insulin says food is here, store it. Glucagon says food is gone, release it. In DKA, the body gets only the release message, even though plenty of glucose is in the blood."},
{q:"What are ketone bodies?",
 a:"Small water soluble fuels the liver makes from fat when fat breakdown runs high: acetoacetate and beta hydroxybutyrate, plus acetone, which forms from acetoacetate on its own and is breathed out. That's the fruity smell. Ketones are normal and useful in fasting, because the brain can burn them and spare glucose. The problem in DKA is the amount."},
{q:"Why does ketoacidosis make the blood acidic?",
 a:"Acetoacetate and beta hydroxybutyrate are acids. At the pH of blood they release their protons, H+. In normal fasting, the amount is small and the blood's buffers handle it. In DKA they're made so fast that they use up bicarbonate, the main buffer, and the pH falls."},
{q:"Why does the person urinate so much and get so thirsty?",
 a:"The kidney normally reabsorbs all filtered glucose, but its transporters have a limit, roughly 180 milligrams per deciliter of blood glucose. Above that, glucose spills into the urine. Water always wins: glucose in the urine holds water with it by osmosis, so the kidney loses large amounts of water. That's called osmotic diuresis. The person becomes dehydrated, which makes them thirsty and concentrates the blood even more."},

{q:"Why is the person in DKA losing weight even though their blood has so much fuel?",
 a:"Because without insulin, the fuel can't be stored, and the body keeps breaking down its own fat and muscle. Muscle and fat can't take up much glucose, so it spills out in the urine and those calories are lost. At the same time, fat is released and burned and muscle protein is broken down to make glucose. Starvation in the middle of plenty."},
{p:"Now let's follow the fat from the fat cell to the acid in the blood. This is where the courses connect."},

{h:"Connecting the courses"},
{q:"Step one is in adipose tissue. Why does fat pour out when insulin is missing?",
 a:"Insulin normally holds back hormone sensitive lipase, the enzyme that releases fatty acids from stored triglyceride. Without insulin, and with stress hormones high, that brake is gone. Fatty acids flood into the blood, carried by albumin, and the liver takes up huge amounts."},
{q:"Step two is in the liver. Why does the liver turn those fatty acids into ketones rather than burning them all in the Krebs cycle?",
 a:"Three reasons line up. With glucagon high, malonyl CoA falls, so CPT1, the door into the mitochondria, stays open and fatty acids rush in for beta oxidation. That makes enormous amounts of acetyl CoA. Meanwhile oxaloacetate is being pulled away to make glucose, so acetyl CoA can't all join oxaloacetate to enter the Krebs cycle. And the liver's NADH is high from all that beta oxidation, which slows the Krebs cycle further. The overflow of acetyl CoA gets packed into ketone bodies."},
{q:"Ketoacidosis tips the ratio toward beta hydroxybutyrate over acetoacetate. When hydrogen moves, count the electrons: why does high NADH push that way?",
 a:"Beta hydroxybutyrate is the reduced form. Acetoacetate accepts a hydride, two electrons, from NADH to become beta hydroxybutyrate. When NADH is abundant, more acetoacetate gets reduced. This matters in practice: some urine test strips detect acetoacetate but not beta hydroxybutyrate, so they can underestimate how many ketones are present."},
{q:"Why doesn't the liver burn its own ketones?",
 a:"It lacks an enzyme needed to activate acetoacetate back into acetyl CoA. That makes sense: the liver makes ketones to export to other tissues like brain, heart and muscle. If it could burn them, it would just eat its own product. The same design logic as glucose 6 phosphatase: the liver serves the rest of the body."},

{h:"Predicting new cases"},
{q:"The person in DKA breathes deep and fast. Predict why, using the bicarbonate buffer from General Chemistry.",
 a:"The buffer system links H+, bicarbonate and carbon dioxide: H+ plus bicarbonate makes carbonic acid, which makes water and carbon dioxide. Breathing out more carbon dioxide pulls that equilibrium toward using up H+, which raises the pH. So the body breathes deeply to blow off acid as carbon dioxide. This deep, rapid breathing is called Kussmaul breathing. It's compensation, not the cause."},
{q:"A patient in DKA has a blood potassium that's normal or even high. Yet the total potassium in the body is low. How can both be true?",
 a:"Potassium normally lives mostly inside cells. Insulin drives potassium into cells, and without insulin, potassium shifts out. Acidosis also shifts potassium out of cells. At the same time, the osmotic diuresis washes potassium out in the urine. So the blood level looks fine while the body's stores are drained. When insulin is given, potassium moves back into cells, and blood potassium can fall dangerously. That's why it's watched closely and replaced during treatment."},
{q:"After a long fast, healthy people also make ketones. Why don't they get ketoacidosis?",
 a:"Because they still have some insulin. Even low insulin keeps a partial brake on fat release, so fatty acid supply, and therefore ketone production, stays within what the body can use and buffer. In type 1 diabetes without insulin, there's no brake at all. Same pathway, very different rate. That's starvation ketosis versus ketoacidosis."},
{q:"A class of diabetes drugs, SGLT2 inhibitors, makes the kidney excrete glucose on purpose. They can occasionally cause DKA with blood glucose that's only mildly raised. Predict why the glucose doesn't climb as high.",
 a:"The drug keeps dumping glucose into the urine, so blood glucose stays lower than in classic DKA, even while insulin is low and ketones are rising. This is called euglycemic DKA, meaning DKA with near normal glucose. It's a reminder that DKA is defined by the ketones and the acid, not by the sugar."},
{q:"A person with type 1 diabetes gets a bad infection and eats very little, so they skip their insulin, thinking no food means no insulin needed. Predict the risk.",
 a:"DKA. Infection raises stress hormones like cortisol and epinephrine, which raise glucose and fat release. Insulin is still needed to hold back fat release and liver glucose output, even without food. Skipping it removes the brake entirely. This is one of the most common triggers of DKA, which is why people with diabetes are taught specific rules for sick days by their care team."},

{h:"MCAT level"},
{mcat:{passage:"A patient with untreated type 1 diabetes has high blood glucose, high blood ketones, low bicarbonate, low blood pH and low arterial carbon dioxide. After treatment with intravenous fluids and insulin, ketones fall, bicarbonate rises toward normal and blood potassium falls below normal unless replaced.",
 qs:[
 {q:"Why is arterial carbon dioxide low?",
  choices:["A. The patient is hyperventilating to compensate for metabolic acidosis","B. Ketone bodies are converted to carbon dioxide in the lungs","C. The patient's metabolism has stopped producing carbon dioxide","D. Low insulin prevents carbon dioxide transport"],
  a:"A. Deep, rapid breathing removes carbon dioxide, which pulls the bicarbonate buffer toward using up H+. B is tempting because acetone is breathed out, but that doesn't lower carbon dioxide. C is false, cells still make carbon dioxide. D isn't a real mechanism."},
 {q:"What best explains why ketones fall after insulin is given?",
  choices:["A. Insulin directly destroys ketone bodies","B. Insulin restores the brake on hormone sensitive lipase, cutting fatty acid supply to the liver","C. Insulin lowers blood glucose","D. Insulin raises bicarbonate"],
  a:"B. Less fat released means less acetyl CoA in the liver and less ketone production. C is true but doesn't answer the question: lowering glucose doesn't by itself explain why ketone production stops. A is false. D reverses cause and effect: bicarbonate rises because acid production falls."},
 {q:"Why does blood potassium fall during treatment?",
  choices:["A. Insulin moves potassium into cells, and total body potassium was already low","B. Fluids contain no water","C. Ketones bind potassium","D. Insulin causes the kidney to make potassium"],
  a:"A. The high or normal starting value hid a body wide deficit. Once insulin and correction of acidosis move potassium back into cells, the blood level drops. B, C and D aren't real mechanisms."},
 {q:"Discrete question. Acetoacetate has a carboxylic acid group with a pKa well below 7.4. At blood pH, is it mostly protonated or deprotonated, and what does that mean for blood acid?",
  choices:[],
  a:"Mostly deprotonated. When the pH is well above the pKa, the acid has given up its proton, from the Henderson Hasselbalch relationship. So each acetoacetate made adds about one H+ to the blood, which bicarbonate must soak up. Make ketones faster than the buffer and the lungs can handle, and pH falls."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what happens in diabetic ketoacidosis.",
 a:"When the body has almost no insulin, it acts as if it's starving even though the blood is full of sugar. Fat cells dump huge amounts of fat into the blood, and the liver turns it into ketones, which are acids. Too many acids overwhelm the blood's buffers, so the blood turns acidic and the person breathes deep and fast to blow off acid. Meanwhile the extra sugar pulls water out through the kidneys, causing severe dehydration. Treatment with fluids, insulin and potassium restores the brake on fat release."},
{p:"<b>Notice what we did.</b> We followed the fat from one organ to the next: adipose tissue, the liver, the blood, the lungs and the kidneys. A disease that looks chaotic becomes a single chain of cause and effect once you follow one molecule through the body."}
]};
