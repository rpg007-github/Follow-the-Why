window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q19 = {
title: "How do negative feedback loops work?",
blocks: [
{p:"A thermostat turns the furnace on when the room gets cold and off when it gets warm. Simple. Your body runs on hundreds of loops like that, from blood sugar to thyroid hormone to the enzymes in a pathway. But students often memorize which hormone goes up and which goes down without seeing the logic. Here's the real question: what makes a loop negative, and once you know, can you predict what a lab result means in a patient? You can. Let's build it."},

{h:"Fundamentals"},
{q:"What makes a feedback loop negative?",
 a:"The response opposes the change. If the variable rises, the loop pushes it down, and if it falls, the loop pushes it up. Negative doesn't mean bad, and it doesn't mean things always go down. It means the output works against the deviation from the set point. That's what keeps a variable steady."},
{q:"What does a loop need to know in order to respond?",
 a:"The difference between where the variable is and where it should be. A sensor measures the variable, and a control center compares it with the set point. That difference is often called the error signal. The bigger the error, the stronger the response, in many loops. No error, no response."},
{q:"How is a positive feedback loop different?",
 a:"The response amplifies the change. A small push leads to a bigger push. During childbirth, the baby's head stretches the cervix, which triggers oxytocin release, which strengthens contractions, which stretches the cervix more. Blood clotting works similarly, with each activated clotting factor activating more. Positive loops don't hold things steady. They drive a process to completion, and something outside the loop has to end it, like delivery of the baby."},
{q:"Why can a negative feedback loop overshoot or oscillate?",
 a:"Because of delay. The sensor takes time to detect a change, and the effector takes time to act. If you keep heating until the thermostat reads warm, the heat already in the system pushes the room a bit past the target. Then it cools past it the other way. Loops with long delays tend to swing more. That's why your blood glucose rises and falls a little around its set point rather than sitting perfectly flat."},
{q:"Do feedback loops exist inside single cells, or only in whole bodies?",
 a:"Inside cells too. In many metabolic pathways, the final product binds an enzyme near the start of the pathway and slows it down. That's called feedback inhibition. When the cell has enough product, the pathway slows. When product is used up, the inhibitor falls off and the pathway speeds up. The binding is usually at an allosteric site, a spot other than the active site, which changes the enzyme's shape. Structure begets function."},

{p:"So a negative loop senses a deviation and pushes against it. Now let's look at the hormone loops where this logic does the most work, and where it lets you diagnose a problem."},

{h:"Connecting the courses"},
{q:"The thyroid loop runs through three levels: the hypothalamus releases TRH, the pituitary releases TSH and the thyroid releases thyroid hormone. Where is the negative feedback?",
 a:"Thyroid hormone, the end product, travels back to the pituitary and hypothalamus and reduces TSH and TRH release. Lots of thyroid hormone means less TSH. Little thyroid hormone means more TSH. So TSH acts as a reporter: it tells you what the pituitary thinks about the thyroid hormone level."},
{q:"A person's thyroid gland is damaged and makes too little hormone. Predict their TSH, and explain why.",
 a:"TSH is high. With little thyroid hormone, the brake on the pituitary is released, so it pours out TSH trying to push the thyroid harder. The thyroid can't respond, so hormone stays low and TSH stays high. Low hormone with high TSH points to a problem in the thyroid itself. That's called primary hypothyroidism, and Hashimoto's thyroiditis, an autoimmune attack on the thyroid, is a common cause. The common wrong answer is that low thyroid hormone must come with low TSH."},
{q:"Cortisol follows a similar loop: CRH from the hypothalamus, ACTH from the pituitary, cortisol from the adrenal glands. Why is the loop built with three levels instead of one?",
 a:"Each level amplifies and adds control points. A small amount of releasing hormone triggers more pituitary hormone, which triggers much more end hormone. And each level can take inputs, like stress signals into the hypothalamus, or a daily rhythm. Feedback from the end hormone at two levels keeps the whole cascade in check."},
{q:"Insulin and glucagon form a pair. How is that more powerful than a single hormone?",
 a:"Two hormones pushing in opposite directions give control both ways. When glucose rises, insulin rises and glucagon falls, and glucose comes down. When glucose falls, the reverse. It's like a car with both a gas pedal and a brake, instead of only a gas pedal and waiting for friction to slow you down. The response is faster and sharper in both directions."},
{q:"Feedback inhibition in a metabolic pathway is often on the first committed step. Why there?",
 a:"The committed step is the first one that leads only to that product. Blocking there stops the cell from wasting energy and material making intermediates it doesn't need. Blocking a later step would let intermediates pile up. It's like turning off a factory at the front door instead of letting half built parts stack up on the floor."},

{h:"Predicting new cases"},
{q:"A person takes high doses of a cortisol like steroid drug for months. Predict what happens to their ACTH and to their own adrenal glands.",
 a:"ACTH falls, because the drug acts like cortisol on the hypothalamus and pituitary and shuts down their signals. Without ACTH, the adrenal glands' cortisol making tissue shrinks from lack of stimulation. If the drug is stopped suddenly, the adrenals can't make enough cortisol right away, which can be dangerous. That's why doctors taper these drugs gradually. The loop can't tell the difference between the body's cortisol and the drug."},
{q:"In Graves' disease, antibodies bind and activate the TSH receptor on the thyroid. Predict thyroid hormone and TSH levels.",
 a:"Thyroid hormone is high, because the antibodies stimulate the thyroid regardless of TSH. TSH is low, because the high hormone strongly suppresses the pituitary. This is the opposite of a pituitary tumor making too much TSH, where both TSH and hormone would be high. Comparing the end hormone with the upstream signal tells you where in the loop the problem sits."},
{q:"A pituitary problem causes too little TSH. Predict thyroid hormone, and how it differs from primary hypothyroidism.",
 a:"Thyroid hormone is low, because the thyroid isn't being told to make it. But TSH is low too, or inappropriately normal, instead of high. That combination, low hormone without high TSH, points upstream to the pituitary or hypothalamus. It's called secondary or central hypothyroidism. Same low hormone, different cause, and the upstream signal tells them apart."},
{q:"Glucose builds up in the blood of a person with type 2 diabetes, even though they make insulin. Where in the loop is the problem?",
 a:"Mainly at the effectors. Muscle, fat and liver respond weakly to insulin, which is called insulin resistance. The pancreas senses high glucose and makes more insulin, so early on insulin levels can be high. Over time beta cells may tire and insulin output can fall. The loop's sensor and signal are working, but the target tissues don't respond enough."},

{h:"MCAT level"},
{mcat:{passage:"Three patients have their thyroid hormone and TSH measured. Patient 1 has low thyroid hormone and high TSH. Patient 2 has high thyroid hormone and low TSH. Patient 3 has low thyroid hormone and low TSH. Thyroid hormone normally suppresses TSH release from the pituitary. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Where is Patient 1's problem most likely located?",
  choices:["A. The thyroid gland","B. The pituitary","C. The hypothalamus","D. There is no problem"],
  a:"A. Low hormone has released the brake, and TSH is high, so the pituitary is responding correctly. The thyroid isn't answering. B is wrong because a failing pituitary would give low TSH."},
 {q:"Which condition fits Patient 2?",
  choices:["A. A thyroid that is overactive on its own or stimulated by something other than TSH","B. A pituitary tumor releasing excess TSH","C. A damaged thyroid","D. Iodine deficiency"],
  a:"A. High hormone suppressing TSH means the thyroid is making hormone without being driven by TSH, as in Graves' disease. B is the classic trap: it would raise hormone too, but TSH would be high, not low."},
 {q:"What best describes how thyroid hormone affects TSH?",
  choices:["A. Positive feedback","B. Negative feedback","C. Feedforward control","D. Thyroid hormone is made in the pituitary"],
  a:"B. The end product reduces the upstream signal, which opposes change. D is false. A is wrong because positive feedback would mean more hormone causes more TSH."},
 {q:"Discrete question. Explain Patient 3's results, and where you would look next.",
  choices:[],
  a:"Low hormone should release the brake and raise TSH. Since TSH is low too, the pituitary isn't responding as it should, or the hypothalamus isn't signaling it. That points to a central problem, in the pituitary or hypothalamus. The next step would be to test those levels, for example by checking whether the pituitary responds to TRH, or imaging the pituitary."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how a negative feedback loop works.",
 a:"A negative feedback loop keeps something steady by pushing back against any change. A sensor measures the variable, a control center compares it with a target and an effector pushes it back toward the target. It works like a thermostat: too cold turns on the heat, too warm turns it off. In hormone systems, the final hormone often tells the brain to release less of the signal that made it. That's why doctors can find where a problem is by comparing the hormone with the signal above it."},
{p:"<b>Notice what we did.</b> We asked which way each part of the loop should move, then compared that with what actually happened. When a result doesn't fit the loop, the mismatch points to the broken part."}
]};
