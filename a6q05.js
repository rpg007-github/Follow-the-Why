window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q05 = {
title: "Why does the brain use so much ATP?",
blocks: [
{p:"Your brain is about 2 percent of your body weight, but at rest it uses roughly 20 percent of the oxygen you breathe and a similar share of your glucose. Gram for gram, that's about ten times its fair share. And it does this even when you're asleep. So what is the brain spending all that energy on? The answer isn't \"thinking hard.\" It's something much more basic, and once you see it, strokes, low blood sugar and even myelin make sense."},

{h:"Fundamentals"},
{q:"What does a neuron do that other cells don't do nearly as much?",
 a:"It sends electrical signals. A signal is a brief flow of ions across the membrane: sodium rushing in, then potassium rushing out. Those flows run downhill on gradients the cell built earlier. So every signal spends a little of a stored battery."},
{q:"Who recharges the battery, and what does it cost?",
 a:"The sodium potassium pump, which splits one ATP to push three sodium out and pull two potassium in. Every ion that crossed during signaling eventually has to be pumped back. Most estimates put ion pumping as the biggest single use of ATP in the brain. So the brain's energy bill is mostly a bill for resetting gradients."},
{q:"Here's the question you should be asking. Why is it so expensive in neurons in particular?",
 a:"Take a neuron apart. It has a long axon and a huge tree of dendrites, so it has an enormous amount of membrane for its size. Ions leak and flow across every bit of that membrane. More membrane means more leaks and more signaling, which means more pumping. Structure begets function, and here the shape that lets a neuron reach far away also makes it expensive."},
{q:"Does the brain store much fuel?",
 a:"Very little. It holds only a small amount of glycogen, mostly in support cells called astrocytes, enough for minutes rather than hours. It can't burn much fat directly for energy either. So it depends on a steady delivery of glucose and oxygen in the blood. That's why the brain is the first organ to get into trouble when blood flow stops."},
{q:"Does concentrating hard on an exam make your brain use a lot more energy than daydreaming?",
 a:"Only a little more. The surprising answer is that the brain's baseline cost is already high, because it's constantly firing, transmitting at synapses and pumping ions, even at rest. Focused tasks raise energy use in specific areas, but the total for the whole brain changes only modestly. The tempting wrong answer is \"a lot more,\" because hard thinking feels effortful."},

{p:"So the brain's ATP goes mostly into recharging ion batteries. Now let's follow where else that cost shows up."},

{h:"Connecting the courses"},
{q:"After a neuron releases the neurotransmitter glutamate at a synapse, it has to be cleared away. How does that cost ATP?",
 a:"Glutamate is pulled back into neurons and astrocytes by transporters that bring sodium in with it. That's secondary active transport: the transporter itself doesn't split ATP, but the sodium it brings in has to be pumped back out by the sodium potassium pump. Neurotransmitters also have to be packed into vesicles using a proton gradient, which another ATP using pump builds. Synapses are expensive at every step."},
{q:"How does myelin save energy?",
 a:"Myelin wraps the axon in layers of membrane that insulate it, so ions only flow across at small gaps called nodes of Ranvier. The signal jumps from node to node. Less membrane is involved in each signal, so fewer ions cross and less pumping is needed afterward. Myelin makes signals faster and cheaper at the same time."},
{q:"Why does the brain rely on glucose and oxygen together rather than glucose alone?",
 a:"Glycolysis alone gives only 2 ATP per glucose. Sending glucose's electrons all the way down to oxygen in the mitochondria gives roughly 30 or more. Energy in biology is electrons falling toward something that wants them more. Oxygen is that something, and only with it can the brain make enough ATP to keep pace with its pumps."},
{q:"During a long fast, glucose becomes scarce. What does the brain do?",
 a:"It shifts to using ketone bodies, made by the liver from fatty acids. Ketones cross into the brain and can be fed into the Krebs cycle. They can supply a large part of the brain's energy after several days of fasting, though the brain still needs some glucose. So the brain can't burn fat directly, but it can burn what the liver makes from fat."},
{q:"Is it true everywhere? Which other tissue spends a lot of ATP on ion pumping?",
 a:"The kidney. Kidney tubule cells reabsorb huge amounts of filtered sodium, and much of that work is powered by the sodium potassium pump. The heart, which pumps calcium and sodium with every beat, is another heavy user. The rule holds: tissues that move lots of ions spend lots of ATP."},

{h:"Predicting new cases"},
{q:"Blood flow to part of the brain stops in a stroke. Predict the order of events in the neurons.",
 a:"Oxygen runs out, so ATP falls within minutes. The pump stops. Sodium leaks in and potassium leaks out, so the membrane voltage collapses. Neurons depolarize and release glutamate, which overexcites their neighbors and lets calcium flood in. Calcium activates enzymes that damage the cell. Water follows sodium in, so cells swell. That chain is why treatment of stroke is so urgent."},
{q:"A person with diabetes takes too much insulin and blood glucose drops very low. Why are confusion and loss of consciousness among the early signs?",
 a:"The brain depends on a steady supply of glucose and stores little. When glucose falls, neurons can't make enough ATP to keep their ion gradients up, and they stop signaling properly. Other organs can lean on fat for a while. The brain can't, so it shows trouble first."},
{q:"In multiple sclerosis, the immune system damages myelin. Predict what happens to the energy cost of signaling along a damaged axon.",
 a:"It rises. Without insulation, ions cross along more of the axon's membrane, so more pumping is needed to reset after each signal. Signals also slow down or fail. Some researchers think this extra energy demand may contribute to axon damage over time, though that's still being studied."},
{q:"Brain scans that measure glucose uptake often show lower glucose use in certain regions in Alzheimer's disease. Is the low glucose use the cause or the result of the disease?",
 a:"Honestly, it's not fully settled, and it may be both. Fewer working synapses and neurons would use less energy, so lower uptake can be a result. But there is also evidence that problems with how the brain handles glucose and mitochondria appear early. This is a good example of a pattern you can measure clearly while the cause and effect question is still open."},

{h:"MCAT level"},
{mcat:{passage:"Thin slices of brain tissue are kept alive in oxygenated fluid with glucose. Researchers measure ATP use. When they add a drug that blocks voltage gated sodium channels, ATP use falls. When they add ouabain, which blocks the sodium potassium pump, ATP use falls even more, and over the next hour, sodium inside the cells rises and the cells swell. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does blocking sodium channels lower ATP use?",
  choices:["A. Less sodium enters, so the pump has less to push back out","B. Sodium channels themselves split ATP","C. Blocking channels increases glucose uptake","D. The drug blocks the pump directly"],
  a:"A. Fewer signals means less sodium entering, which means less pumping. B is wrong because channels don't use ATP: ions flow through them downhill. D confuses the two drugs in the passage."},
 {q:"Why do the cells swell after ouabain?",
  choices:["A. Sodium accumulates inside and water follows by osmosis","B. Ouabain is a large molecule that enters cells","C. Potassium accumulates inside","D. The cells divide"],
  a:"A. With the pump blocked, sodium keeps leaking in, and water always follows dissolved particles. C is backward, since potassium leaks out when the pump stops."},
 {q:"A student says, \"The brain uses a lot of ATP because it is 2 percent of body weight.\" How should you judge that statement?",
  choices:["A. The weight is about right, but weight doesn't explain the high ATP use","B. It is the correct explanation","C. False, because the brain is 20 percent of body weight","D. False, because the brain uses little ATP"],
  a:"A. The weight figure is roughly right, but being small would predict low energy use, not high. The real reason is ion pumping across a huge amount of membrane. C mixes up the weight and the energy share."},
 {q:"Discrete question. If the brain is 2 percent of body mass and uses 20 percent of resting energy, how much more energy per gram does it use than the average for the whole body?",
  choices:[],
  a:"About ten times. Its share of energy divided by its share of mass is 20 divided by 2, which is 10. Note that this compares it with the whole body average, not with any single organ."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why the brain uses so much ATP.",
 a:"Neurons send signals by letting sodium and potassium ions rush across their membranes. Every signal runs down a little of a stored ion battery, and a pump has to spend ATP to recharge it. Neurons have huge amounts of membrane, with long axons and branching dendrites, so there's a lot of recharging to do, even at rest. The brain stores very little fuel, so it needs a constant supply of glucose and oxygen. That's why a stroke or very low blood sugar causes trouble within minutes."},
{p:"<b>Notice what we did.</b> We asked where the ATP actually goes, and followed it to one protein, the pump. When an organ has a big energy bill, find the job it's doing nonstop, and you've found the cost."}
]};
