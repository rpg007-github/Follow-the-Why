window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q10 = {
title: "Why do neurons need myelin?",
blocks: [
{p:"Touch a hot stove and your hand jerks back before you even feel the pain. The signal went from your fingertip to your spinal cord and back to your arm muscles, about two meters of wiring, in a small fraction of a second. Now here's the problem: nerve signals aren't electricity flowing down a copper wire. They're ions crossing membranes, which is slow and leaky. So how does a nervous system built from leaky, watery tubes send signals so fast? A big part of the answer is a fatty wrapping called myelin."},

{h:"Fundamentals"},
{q:"Remind yourself: what is an action potential, and how does it move along an axon?",
 a:"An action potential is a quick flip in the voltage across the membrane. Voltage gated sodium channels open, sodium rushes in, and the inside becomes positive. Then potassium channels open and the voltage goes back. The sodium that comes in spreads a little way along the inside of the axon and pushes the next patch of membrane to threshold, so the action potential regenerates there. It moves like a line of falling dominoes, each patch triggering the next."},
{q:"What is myelin, physically?",
 a:"It's a cell membrane wrapped around the axon many times, like tape wound around a wire. In the brain and spinal cord, cells called oligodendrocytes make it, and one oligodendrocyte can wrap pieces of several axons. In the rest of the body, Schwann cells make it, each wrapping one segment of one axon. Myelin is mostly lipid, which is why tracts of myelinated axons look white, the white matter of the brain."},
{q:"Myelin isn't continuous. What are the gaps, and why do they matter?",
 a:"The gaps are called nodes of Ranvier. That's where voltage gated sodium channels are packed densely. Under the myelin, there are very few sodium channels and almost no ions cross the membrane. So the action potential regenerates only at the nodes. The signal effectively jumps from node to node, which is called saltatory conduction, from the Latin word for leaping."},
{q:"So why is that faster? Isn't jumping just skipping steps?",
 a:"It's faster because between nodes, the signal travels as a passive spread of charge inside the axon, which is very fast, and regeneration, which is slower, only happens at the nodes. In an unmyelinated axon, every patch has to regenerate. Myelin lets the passive spread carry the signal much farther before it fades, so fewer regeneration steps are needed. The common wrong answer is that the impulse literally jumps through the air between nodes. It doesn't. The current flows inside the axon. It just skips the slow step."},
{q:"Does every axon in your body have myelin?",
 a:"No. Many small axons, including some that carry slow, dull pain and temperature, and many in the autonomic nervous system, are unmyelinated. They conduct slowly, roughly a meter per second or less. That's why you feel the sharp first pain of a stubbed toe quickly and the dull ache a moment later: different fibers, different speeds."},
{p:"Okay, so now the real question: why does wrapping fat around an axon let charge travel farther? That's physics."},

{h:"Connecting the courses"},
{q:"Think of the axon as a leaky garden hose. What two things would let water travel farther before it leaks out?",
 a:"Plug the leaks, or make the hose wider so water flows more easily inside. Myelin plugs the leaks: it raises the resistance of the membrane, so less current escapes outward. A wider axon lowers the internal resistance, so current flows more easily along the inside. In physics terms, the distance a signal spreads depends on the ratio of membrane resistance to internal resistance. Where the analogy stops working: a real axon also stores charge on its membrane, which the hose doesn't."},
{q:"What does storing charge have to do with it? Name the physics.",
 a:"Physics, capacitors. A membrane separates charges with a thin insulating layer, which is a capacitor. Before the voltage across a patch of membrane can change, charge has to flow on or off that capacitor, and that takes time and current. Many wrapped layers of membrane make the insulator much thicker, which lowers capacitance. Less charge is needed to change the voltage, so the signal spreads faster and wastes less current. Myelin raises resistance and lowers capacitance at the same time."},
{q:"Why is myelin made of lipid, not protein? Use structure begets function.",
 a:"Lipids are nonpolar, and ions are charged. Charged ions can't cross a thick layer of nonpolar tails, which is exactly what you want in an insulator. That's the same reason the plain lipid bilayer is a barrier to ions in Biology I. Myelin stacks many bilayers to make a much better barrier. It does contain specific proteins that hold the layers together, but the lipid does the insulating."},
{q:"Does myelin save energy as well as time?",
 a:"Yes. Every sodium ion that enters during an action potential has to be pumped back out by the Na+/K+ ATPase, which spends ATP. In a myelinated axon, ions cross mainly at the nodes, so far fewer sodium ions enter per signal, and far less ATP is spent restoring the gradient. Your brain uses a large share of your body's energy, and much of that goes to running these pumps, so saving ions matters."},

{q:"Why are the sodium channels clustered at the nodes and not spread out evenly?",
 a:"Putting channels under the myelin would waste them, because the insulation keeps ions from flowing there anyway. Concentrating them at the nodes makes each node a strong regeneration point that can reliably reach threshold. Structure begets function: the cell places the channels exactly where the physics needs them."},

{h:"Predicting new cases"},
{q:"Squid have a giant axon, roughly a millimeter across, and they don't have vertebrate style myelin. Why would a giant axon solve the same problem?",
 a:"A wider axon has lower internal resistance, so charge spreads farther along the inside before leaking out, and the signal moves faster. That's the squid's escape reflex. The catch is space. To get fast conduction from width alone, axons have to be huge. Myelin gets similar speed in a much thinner axon, which is why a vertebrate nervous system can pack millions of fast axons into a spinal cord. The squid giant axon is also why we know so much about action potentials: it was big enough to put electrodes inside."},
{q:"In multiple sclerosis, the immune system attacks myelin in the brain and spinal cord. Predict what happens to signals in affected axons.",
 a:"Where myelin is lost, current leaks out through membrane that has few sodium channels. The spread fades before it reaches the next node, so conduction slows or fails. Symptoms depend on which tracts are hit: vision problems if the optic nerve is involved, weakness, numbness or trouble with balance. Symptoms can come and go, partly because inflammation rises and falls and some repair can happen. Notice that it's a disease of the central nervous system because it targets myelin made by oligodendrocytes."},
{q:"Guillain Barre syndrome often involves an immune attack on myelin in peripheral nerves. Predict how its symptoms would differ from multiple sclerosis.",
 a:"Peripheral myelin is made by Schwann cells, so the nerves to muscles and from the skin are affected rather than the brain and spinal cord. A common pattern is weakness that rises from the legs upward, sometimes reaching the breathing muscles, which is why it can be an emergency. Many people recover over weeks to months because Schwann cells can remyelinate peripheral nerves fairly well. Same physics, different cell type, different disease."},
{q:"Some symptoms of demyelination get worse when a person is overheated, such as in a hot shower. Can you reason out why?",
 a:"Warmth speeds up the opening and closing of channels, including sodium channel inactivation, so each action potential is briefer and carries less current. In a healthy axon, there's plenty of safety margin, so that doesn't matter. In a demyelinated axon, conduction was already barely making it to the next node, so a little less current tips it into failure. When the person cools down, conduction can recover. Be honest that this is a simplified explanation of a complicated effect, but the safety margin idea is the core."},

{h:"MCAT level"},
{mcat:{passage:"Researchers measure conduction speed in three types of axons. Axon 1 is small and unmyelinated. Axon 2 has the same diameter as Axon 1 but is myelinated. Axon 3 is unmyelinated but has a much larger diameter. Axon 2 conducts much faster than Axon 1. Axon 3 also conducts faster than Axon 1. When a toxin that blocks voltage gated sodium channels is applied only at the nodes of Axon 2, conduction stops. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does blocking sodium channels only at the nodes stop conduction in Axon 2?",
  choices:["A. Under the myelin, there are few sodium channels, so the nodes are where the signal regenerates","B. The toxin dissolves the myelin","C. Sodium channels in myelin carry the current","D. The toxin blocks potassium channels"],
  a:"A. Regeneration happens at the nodes. Without it, the passive spread fades. C is backwards: myelin is an insulator. B and D aren't described."},
 {q:"Why does Axon 3 conduct faster than Axon 1?",
  choices:["A. Larger diameter lowers internal resistance","B. Larger axons have myelin","C. Larger axons have higher membrane capacitance, which speeds signals","D. Larger axons have fewer sodium channels"],
  a:"A. Less resistance inside lets charge spread farther and faster. B contradicts the passage. C is tempting because capacitance matters, but higher capacitance would slow a signal, not speed it."},
 {q:"Which statement best explains why Axon 2 conducts faster than Axon 1, even though they have the same diameter?",
  choices:["A. Axon 2 uses sodium and potassium channels","B. Myelin increases membrane resistance and lowers capacitance, so current spreads farther between regeneration sites","C. Action potentials in Axon 2 are larger","D. Myelin is made by Schwann cells or oligodendrocytes"],
  a:"B. That's the physical basis of saltatory conduction. A is true but doesn't answer the question: both axons use those channels. D is also true but explains who makes myelin, not how it speeds conduction. C isn't supported."},
 {q:"Discrete question. A signal must travel 1 meter. A myelinated axon conducts at 50 meters per second and an unmyelinated axon at 1 meter per second. How long does each take?",
  choices:[],
  a:"Time equals distance divided by speed. For the myelinated axon, 1 divided by 50 is 0.02 seconds, or 20 milliseconds. For the unmyelinated axon, 1 divided by 1 is 1 second, fifty times longer. These are round practice numbers, but they're in the realistic range, and they show why fast reflexes and fine motor control depend on myelin."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why neurons need myelin.",
 a:"A nerve signal is ions crossing the membrane, patch by patch, which is slow and leaks charge. Myelin is a fatty wrapping that insulates the axon, so charge can travel farther along the inside without leaking out. That means the signal only has to be renewed at small gaps between wrappings, so it seems to leap from gap to gap. This makes signals many times faster and saves the energy the cell would spend pumping ions back. When myelin is damaged, as in multiple sclerosis, signals slow down or fail."},
{p:"<b>Notice what we did.</b> We treated the axon as a leaky cable and asked what physics would let a signal go farther. Myelin stopped being a fact to remember and became the obvious engineering solution."}
]};
