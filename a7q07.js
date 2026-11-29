window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q07 = {
title: "What are ketone bodies, and why does the liver make them?",
blocks: [
{p:"Ketones show up everywhere: keto diets, breath meters, a dangerous emergency in people with type 1 diabetes. Here's the puzzle. The liver spends its time during a fast burning fat, and then it takes some of the products and packages them into new molecules that it doesn't use itself. It ships them out to other organs. Why would an organ make a fuel it refuses to burn? That's the question worth asking. Let's reason it out."},

{h:"Fundamentals"},
{q:"What are the ketone bodies?",
 a:"Three small molecules: acetoacetate, beta hydroxybutyrate and acetone. Acetoacetate is a four carbon molecule with a ketone group and a carboxylic acid. Beta hydroxybutyrate is the same molecule with the ketone reduced to an alcohol, so strictly speaking it isn't a ketone at all. Acetone forms when acetoacetate loses a carbon as CO<sub>2</sub> on its own, and it's mostly breathed out."},
{q:"What are they made from, and where?",
 a:"From acetyl CoA, in the mitochondria of liver cells. Two acetyl CoA join, a third is added to make HMG CoA, and HMG CoA is split into acetoacetate and acetyl CoA. The net result is two acetyl CoA in, one acetoacetate out. Notice that HMG CoA also shows up in cholesterol synthesis, but that happens in the cytosol. Same intermediate, different compartment, different fate."},
{q:"When does the liver make a lot of them?",
 a:"When fat burning is high and carbohydrate is low: long fasts, very low carbohydrate diets, prolonged exercise, and uncontrolled type 1 diabetes. In all of these, insulin is low, so fat cells release lots of fatty acids, and the liver turns them into acetyl CoA faster than it can burn it."},
{q:"Why can ketones travel freely in blood when fatty acids can't?",
 a:"They're small and water soluble. Fatty acids are long and mostly nonpolar, so they need albumin as a carrier. Ketone bodies have only four carbons and polar groups, so they dissolve in plasma. Water always wins, and these little molecules get along with water just fine."},
{q:"So why does the liver make them? What's the short answer?",
 a:"To feed the brain and other tissues with fat during a long fast. The brain can't run on fatty acids directly, and glucose is limited. Ketone bodies let fat energy reach the brain in a form it can use. The liver is acting as a fuel processor for the rest of the body."},

{p:"Okay, but why doesn't the liver just send its acetyl CoA into its own Krebs cycle? That's where the connection to your other courses comes in."},

{h:"Connecting the courses"},
{q:"From Biology I, acetyl CoA enters the Krebs cycle by joining oxaloacetate. During a fast, the liver is also making glucose from oxaloacetate. What happens?",
 a:"Oxaloacetate is pulled away to make glucose, so there's less of it to accept acetyl CoA. Meanwhile beta oxidation is pouring out acetyl CoA. With the cycle's entry point running low, acetyl CoA backs up, and the liver diverts it into ketone bodies. The common wrong answer is that the Krebs cycle stops completely. It slows relative to the acetyl CoA supply, but it keeps running."},
{q:"The liver makes ketones, but it can't use them. Why not?",
 a:"It lacks one enzyme, a transferase that moves CoA from succinyl CoA onto acetoacetate. Without that enzyme, the liver can't reactivate acetoacetate into acetyl CoA. Other tissues, like heart, muscle and brain, have it. So ketones flow one way, from the liver outward. It's a clean design: the producer can't eat its own product, so the product goes where it's needed."},
{q:"Acetoacetate and beta hydroxybutyrate interconvert. Follow the electrons.",
 a:"Going from acetoacetate to beta hydroxybutyrate, NADH loses electrons, acetoacetate catches them, and they end up on what was the ketone carbon, now an alcohol. When hydrogen moves, count the electrons: NADH gives a hydride, two electrons with one proton. In the liver during a fast, NADH is high from beta oxidation, so much of the output is beta hydroxybutyrate. That form carries extra electrons, so it delivers a bit more energy when the receiving tissue converts it back and oxidizes it."},
{q:"From General Chemistry II, acetoacetic acid and beta hydroxybutyric acid are acids. What happens to blood pH if they pile up?",
 a:"It falls. At blood pH both are mostly deprotonated, which means each released a proton into the blood. Normally bicarbonate buffers those protons. If ketone production is extreme, the buffer gets used up, and blood becomes acidic. That's ketoacidosis. The body tries to compensate by breathing deeply and quickly to blow off CO<sub>2</sub>, which removes acid in the form of carbonic acid."},
{q:"How does the brain's fuel use change over a long fast?",
 a:"In the first day, the brain runs on glucose, from liver glycogen and then from gluconeogenesis. As the fast goes on, ketone levels rise and the brain takes up more of them, so it needs less glucose. That spares muscle protein, because protein is a major source of carbons for new glucose. Ketones are a protein saving strategy as much as an energy one."},

{h:"Predicting new cases"},
{q:"In someone with untreated type 1 diabetes, insulin is essentially absent. Predict ketone levels and why they get dangerous.",
 a:"Ketones rise very high. Without insulin, nothing restrains fat breakdown, so fatty acids flood the liver, and glucagon drives ketone production. Ketones can be made far faster than tissues use them, so acids accumulate and blood pH drops. That's diabetic ketoacidosis, a medical emergency. A fasting person also makes ketones, but some insulin remains, which keeps the level far lower. The difference between nutritional ketosis and ketoacidosis is a matter of control."},
{q:"Why does someone in diabetic ketoacidosis sometimes have breath that smells fruity?",
 a:"Acetone. Acetoacetate breaks down on its own into acetone and CO<sub>2</sub>. Acetone is volatile and leaves through the lungs, so it can be smelled on the breath. It's a side product, not a fuel."},
{q:"A common urine test strip detects acetoacetate but not beta hydroxybutyrate. In severe ketoacidosis, beta hydroxybutyrate is usually the main ketone. What problem could that cause?",
 a:"The strip can underestimate how many ketones are present. And during treatment, as beta hydroxybutyrate is converted back to acetoacetate, the strip can read higher even while the patient is improving. That's why blood beta hydroxybutyrate is often measured instead. It's a good reminder: know what a test actually measures."},
{q:"Ketogenic diets, very high in fat and very low in carbohydrate, have long been used to help some children with epilepsy. What does the diet do to fuel use in the brain?",
 a:"It pushes the body into steady ketone production, so the brain uses more ketones and less glucose. How that reduces seizures isn't fully understood. Several ideas are being studied. It's an honest example of a treatment that works for some patients while the mechanism is still being worked out."},

{h:"MCAT level"},
{mcat:{passage:"A patient with type 1 diabetes arrives with rapid deep breathing, high blood glucose, low blood pH and low bicarbonate. A urine strip that detects acetoacetate shows a moderate result, but blood beta hydroxybutyrate is very high. The patient is treated with insulin and fluids. Over the next several hours, blood beta hydroxybutyrate falls, while the urine strip result temporarily increases. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why is beta hydroxybutyrate higher than acetoacetate at arrival?",
  choices:["A. The liver lacks the enzyme to make acetoacetate","B. High NADH in the liver shifts acetoacetate toward beta hydroxybutyrate","C. Beta hydroxybutyrate is made in muscle","D. Acetoacetate is converted to glucose"],
  a:"B. Rapid beta oxidation produces a lot of NADH in liver mitochondria, which pushes the reduction of acetoacetate to beta hydroxybutyrate. A is wrong because acetoacetate is made first. D is wrong because humans can't make net glucose from ketone bodies."},
 {q:"Why does the urine strip result rise during treatment?",
  choices:["A. Insulin increases ketone production","B. Beta hydroxybutyrate is being converted to acetoacetate as the NADH ratio shifts and ketones are used","C. The strip measures glucose","D. Acetone is made from acetoacetate"],
  a:"B. As treatment works, the balance shifts back toward acetoacetate, which the strip detects, so the reading rises even while total ketones fall. D is the trap: it's true, but making acetone doesn't explain a rising strip result. A is backward, since insulin suppresses ketone production."},
 {q:"Why is the patient breathing rapidly and deeply?",
  choices:["A. To bring in more oxygen for beta oxidation","B. To exhale acetone","C. To blow off CO<sub>2</sub>, which raises blood pH","D. Because ketones block oxygen binding to hemoglobin"],
  a:"C. Breathing off CO<sub>2</sub> shifts the bicarbonate buffer equilibrium and removes acid, partly compensating for the ketoacidosis. B is tempting because acetone is exhaled, but that's a side effect, not the reason for the breathing pattern. D is not supported."},
 {q:"Discrete question. Why can't the liver supply itself with energy from the ketone bodies it makes?",
  choices:[],
  a:"It lacks the transferase that moves CoA from succinyl CoA to acetoacetate, the step that turns acetoacetate back into usable acetyl CoA. Without that enzyme, ketones can't be reactivated in the liver, so they're exported to tissues that have it, such as heart, muscle and brain."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what ketone bodies are and why the liver makes them.",
 a:"Ketone bodies are small, water soluble fuel molecules the liver makes from fat when carbohydrate is low, like during a long fast. The liver is burning so much fat that it has more two carbon pieces than it can use, especially since it's also busy making glucose. It packages the extra pieces as ketones and sends them out, because it can't burn them itself. The brain, which can't use fat directly, switches to ketones, which saves the body's protein. Without insulin, as in untreated type 1 diabetes, ketone production runs out of control and the blood becomes dangerously acidic."},
{p:"<b>Notice what we did.</b> We started from a puzzle, an organ making something it won't use, and asked who the product is for. Asking where a molecule goes, and who can use it, often explains why it exists."}
]};
