window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q18 = {
title: "Why does your body make heat?",
blocks: [
{p:"Sit in a room full of people and it gets warm. Each person gives off roughly as much heat as a bright light bulb, just by being alive. You didn't decide to make that heat, and you're not exercising. So where does it come from? Is it a side effect, a waste, or a job your body is doing on purpose? The answer is a little of all three, and following it explains brown fat, fevers and a dangerous weight loss drug."},

{h:"Fundamentals"},
{q:"When your cells burn food, does all the energy end up in ATP?",
 a:"No. Less than half of the energy in glucose is captured as ATP; the rest is released as heat. This isn't sloppy design. It's the second law of thermodynamics from General Chemistry II: no real energy conversion is perfectly efficient, and every transfer releases some energy as heat, raising the entropy of the surroundings."},
{q:"And when the ATP is used, where does its energy go?",
 a:"Mostly to heat too, eventually. When ATP powers a pump or a muscle, some energy does work, but that work ends up as heat. Pumped ions leak back. Muscles move and friction warms them. So almost all the energy from your food ends up as body heat, sooner or later."},
{q:"Why is that heat useful to you?",
 a:"You're a warm blooded animal, so you keep your body temperature near 37 degrees C. Enzymes work best in a narrow range, and keeping the temperature steady keeps your chemistry fast and predictable. Much of the heat that comes free with metabolism goes toward holding that temperature."},
{q:"How does the body sense and control its temperature?",
 a:"The hypothalamus in the brain acts like a thermostat. When you're too warm, it widens blood vessels in your skin and triggers sweating, so heat leaves. When you're too cold, it narrows skin blood vessels and can trigger shivering. It's a classic negative feedback loop from Biology II."},

{p:"So heat is unavoidable. But here's the question you should be asking: can the body make extra heat on purpose, and if so, how does it do it at the level of molecules?"},

{h:"Connecting the courses"},
{q:"When you shiver, why do you get warmer?",
 a:"Shivering is rapid, small muscle contractions that don't move you anywhere. Each contraction splits ATP, and the energy all becomes heat. Your muscles are doing work with no useful motion, which makes them a fast heater."},
{q:"Brown fat contains a protein called UCP1, or thermogenin. What does it do in the mitochondria?",
 a:"It lets protons leak back into the matrix without going through ATP synthase. Follow the electrons: NADH still hands electrons to the chain, they still fall step by step to oxygen, and protons are still pumped out. But then the protons flow back through UCP1 instead of turning ATP synthase. The energy from the falling electrons comes off as heat instead of ATP. That's why brown fat is so rich in mitochondria and looks brown."},
{q:"Who has brown fat, and why?",
 a:"Newborns have a lot of it, especially around the neck and upper back. Babies have a large surface area for their size, so they lose heat fast, and they can't shiver well. Brown fat warms them without shivering. Adults have smaller amounts, and research into how much it matters for adult metabolism is still ongoing."},
{q:"Thyroid hormone raises the body's basal metabolic rate. Predict how a person with an overactive thyroid feels.",
 a:"Warm, often intolerant of heat, and may sweat and lose weight. With more metabolism, more fuel is burned and more heat is released. An underactive thyroid tends to do the opposite: feeling cold, tired and gaining weight. It's a real, common clinical example of metabolism turning directly into body temperature."},

{q:"Why do you feel hot during and after exercise?",
 a:"Working muscle splits ATP very fast, and the mitochondria speed up to rebuild it. Both steps release heat, so heat production can rise many times over the resting level. Your body dumps the extra heat by sending more blood to the skin and by sweating, since evaporating water carries heat away."},

{h:"Predicting new cases"},
{q:"In the 1930s, dinitrophenol was sold as a weight loss drug. It carries protons across the inner mitochondrial membrane. Predict why people lost weight, and why some died.",
 a:"It's an uncoupler, like a chemical version of UCP1, but with no control. The proton gradient leaks, ATP production drops, and the chain runs as fast as it can to keep up, burning fat and sugar. Weight drops because fuel is burned without making much ATP. But all that energy comes off as heat, and at high doses body temperature can climb uncontrollably. People died of hyperthermia. That's why it was banned for use as a drug."},
{q:"Malignant hyperthermia is a rare inherited condition. In susceptible people, certain anesthetic gases cause muscle cells to release calcium uncontrollably. Why does body temperature skyrocket?",
 a:"Calcium triggers muscle contraction, and pumping calcium back into storage costs ATP. With calcium constantly released, muscles contract and pumps run nonstop, splitting ATP as fast as it can be made. All that ATP use releases heat. The mitochondria race to keep up, consuming oxygen and making carbon dioxide. The drug dantrolene treats it by blocking the calcium release. It's an emergency in which energy use itself becomes the danger."},
{q:"During a fever, you feel cold and shiver even though your temperature is rising. Why?",
 a:"Infection triggers signals that raise the hypothalamus's set point. Your body now thinks normal temperature is too cold, so it shivers and narrows skin blood vessels to heat you up to the new set point. Drugs like aspirin and ibuprofen lower fever partly by blocking the enzymes that make prostaglandins, which are one of those signals."},
{q:"Is it true everywhere? A lizard on a cold morning moves slowly. Why doesn't it make heat like you do?",
 a:"Lizards are cold blooded, meaning their body temperature mostly follows their surroundings. They make heat from metabolism too, but their metabolic rate is much lower, and they don't have mechanisms like brown fat. They warm up by basking. Cold slows their enzymes, so the whole animal slows down. Same chemistry, different strategy."},

{q:"Why does a small animal like a mouse need to eat far more for its size than an elephant?",
 a:"Heat is lost through the surface, but heat is made by the volume of tissue. Smaller animals have much more surface for their volume, so they lose heat faster and must burn fuel faster to stay warm. That's the same reason newborns need brown fat."},

{h:"MCAT level"},
{mcat:{passage:"Brown fat cells and white fat cells are compared in culture. Both are given the same fuel and oxygen. Brown fat cells use oxygen faster but make less ATP per molecule of oxygen used. When a drug that blocks UCP1 is added, brown fat cells use oxygen more slowly and make more ATP per oxygen. White fat cells are unaffected by the drug. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains why brown fat cells make less ATP per oxygen used?",
  choices:["A. UCP1 lets protons return to the matrix without passing through ATP synthase","B. Brown fat cells lack an electron transport chain","C. Brown fat cells cannot use oxygen","D. Brown fat contains more fat than white fat"],
  a:"A. Protons leaking through UCP1 bypass ATP synthase, so the same electron flow to oxygen makes less ATP. B and C are contradicted by the higher oxygen use. D is the trap: even if true, the amount of fat stored doesn't explain the ATP per oxygen result."},
 {q:"Why are white fat cells unaffected by the UCP1 blocker?",
  choices:["A. White fat cells contain little UCP1","B. White fat cells have no mitochondria","C. The drug can't enter white fat","D. White fat cells don't use oxygen"],
  a:"A. A drug can only change a process its target is part of. White fat has little UCP1, so blocking it changes nothing. B and D are false: white fat cells have mitochondria and use oxygen. C is possible in principle but less likely than A and isn't needed."},
 {q:"In brown fat cells without the drug, where does most of the energy released by electrons falling to oxygen end up?",
  choices:["A. In ATP","B. As heat","C. In NADH","D. In glucose"],
  a:"B. The energy stored in the proton gradient is released as heat when protons leak through UCP1. Electrons go from NADH to oxygen, which becomes water, so C runs the wrong way."},
 {q:"Discrete question. A process captures about 33 percent of the energy in glucose as ATP. If a mole of glucose releases about 2870 kJ when fully oxidized, about how much energy is released as heat right away?",
  choices:[],
  a:"About 1920 kJ. If one third, about 950 kJ, is captured as ATP, then the remaining two thirds, roughly 2870 times 0.67, comes off as heat. And most of the captured part becomes heat later, when the ATP is used."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why your body makes heat.",
 a:"Your cells get energy by pulling electrons off food and letting them fall to oxygen, and no energy conversion is perfect, so a lot comes off as heat. Even the energy that's captured as ATP ends up as heat once it's used to pump ions or move muscles. Your body uses that heat to stay at a steady temperature, where its enzymes work best. When you need extra heat, you shiver, which burns ATP without moving anything, and babies use brown fat, which lets the energy go straight to heat instead of ATP. That's why uncouplers and some rare muscle disorders can be dangerous: they turn too much energy into heat."},
{p:"<b>Notice what we did.</b> We followed the energy from food to the very end and asked where it lands. Once you see that it all becomes heat eventually, brown fat and fevers stop being separate facts and become one story."}
]};
