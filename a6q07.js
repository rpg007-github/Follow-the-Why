window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q07 = {
title: "How does an action potential work?",
blocks: [
{p:"Stub your toe and you feel it almost instantly, even though the signal has to travel about a meter and a half up to your brain. The signal is carried by ions moving across a membrane, and ions in water drift slowly. So how does a message made of slow ions travel that fast, stay the same size the whole way, and never run backward? The answer is a beautifully timed set of doors. Let's open them one at a time."},

{h:"Fundamentals"},
{q:"Start with the resting neuron. What's the voltage, and which ions are where?",
 a:"About minus 70 millivolts inside. Sodium is high outside, potassium is high inside, and at rest the membrane mostly lets potassium leak out. The sodium potassium pump built those gradients ahead of time. So the neuron is a loaded battery, waiting."},
{q:"An action potential is a brief flip of the voltage. What has to happen to make the inside positive?",
 a:"Positive charge has to come in. Sodium is the ion that would do it: it's high outside, and the negative inside pulls it in. Both forces push sodium inward. So if sodium channels open, sodium rushes in and the inside swings positive, heading toward sodium's equilibrium potential of about plus 60."},
{q:"What opens the sodium channels?",
 a:"Voltage. These are voltage gated sodium channels. When a stimulus makes the inside a little less negative, reaching a threshold around minus 55, the channels open. Sodium rushes in, which makes the inside even less negative, which opens more channels. That's positive feedback, a loop that feeds itself. It's why the rise is explosive."},
{q:"Here's the question you should be asking. If positive feedback keeps opening sodium channels, what stops it?",
 a:"Two things, both timed. First, the sodium channels inactivate on their own about a millisecond after opening. A part of the protein swings in and plugs the pore, even though the voltage is still high. Second, voltage gated potassium channels, which open more slowly, finally open. Potassium rushes out, carrying positive charge out, and the inside swings back negative. The voltage peaks around plus 30 or so, short of sodium's full value, because the stopping steps kick in."},
{q:"Why does the voltage dip below resting for a moment afterward?",
 a:"The voltage gated potassium channels close slowly, so for a moment extra potassium channels are still open. With potassium's vote even stronger than at rest, the voltage moves toward potassium's minus 89. That dip is called the undershoot, or afterhyperpolarization. Then the extra channels close and the cell returns to rest."},

{p:"So: sodium in, sodium plugs, potassium out, a small dip. Now let's see how that one event becomes a signal that travels."},

{h:"Connecting the courses"},
{q:"Why is an action potential called all or none?",
 a:"Because once threshold is reached, the positive feedback takes over and the spike runs to its full height every time. A bigger stimulus doesn't make a bigger spike. So how does the brain tell a light touch from a hard stub? By frequency. A stronger stimulus makes the neuron fire more spikes per second. The message is in the rate, not the size."},
{q:"How does the spike travel down the axon?",
 a:"Sodium rushing in at one spot spreads positive charge along the inside of the axon. That makes the next patch of membrane reach threshold, its sodium channels open, and the spike happens again there. It's like a line of dominoes, except each domino stands back up a moment later. Because each patch makes a fresh full spike, the signal doesn't fade with distance."},
{q:"Why doesn't the spike travel backward toward where it came from?",
 a:"Because the patch behind it is in its refractory period. Its sodium channels are still inactivated and can't reopen until the voltage has returned close to rest. So the only membrane ready to fire is ahead. The plug on the sodium channel is what makes the signal one way."},
{q:"How does myelin make signals faster?",
 a:"Myelin insulates the axon, so charge spreads farther and faster inside before it leaks out. The spike only needs to be made again at gaps called nodes of Ranvier, where sodium channels are packed. The signal jumps from node to node, which is called saltatory conduction. Physics helps here: insulation reduces leakage of current and lowers the membrane's capacitance, so less charge is needed to change the voltage."},
{q:"Does each action potential noticeably change the sodium and potassium concentrations?",
 a:"No. Only a tiny fraction of the ions in the cell cross during one spike, just enough to change the voltage at the membrane surface. That's why a neuron can fire thousands of times even with its pump blocked, before the gradients run down. The common wrong answer is that the pump has to reset the ions after every single spike. The pump works continuously in the background, not spike by spike."},

{h:"Predicting new cases"},
{q:"Tetrodotoxin, a toxin from pufferfish, blocks voltage gated sodium channels. Predict what happens to nerves and why it can be deadly.",
 a:"No sodium rushing in means no rising phase, so no action potentials. Nerves can't send signals, and the muscles they control stop getting commands. The danger is paralysis of the breathing muscles. The cell's resting potential is mostly unaffected, because resting voltage depends mostly on potassium leaks."},
{q:"A drug blocks voltage gated potassium channels. Predict what happens to the shape of the spike.",
 a:"The falling phase slows, so the spike gets wider and lasts longer, because the main door for potassium to leave is closed. Sodium channels still inactivate, so the voltage does eventually come down, mostly through leak channels. A potassium channel blocker called dalfampridine is used in some people with multiple sclerosis to help signals pass along damaged axons."},
{q:"In multiple sclerosis, myelin is damaged. Predict what happens to conduction.",
 a:"Signals slow down or fail. Without insulation, charge leaks out before it reaches the next node, and the stretch of bare axon between nodes has few sodium channels to make a new spike. So the signal may fade and stop. That can cause weakness, numbness or vision problems, depending on which nerves are affected."},
{q:"Blood potassium becomes very high. Predict the effect on whether neurons and heart cells can fire.",
 a:"The resting potential becomes less negative. At first, that brings cells closer to threshold, so they're easier to fire. But if they stay partly depolarized, the sodium channels get stuck in their inactivated state and can't reset, so the cells become harder to fire. That's one reason very high potassium can disturb the heart's rhythm."},

{h:"MCAT level"},
{mcat:{passage:"A researcher records action potentials from an isolated axon. Drug A abolishes action potentials but leaves the resting potential nearly unchanged. Drug B leaves the rising phase intact but makes each action potential last much longer. When the stimulus strength is doubled in untreated axons, the height of each action potential stays the same, but the number of action potentials per second increases. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which pair best matches the drugs?",
  choices:["A. Drug A blocks voltage gated sodium channels, and Drug B blocks voltage gated potassium channels","B. Drug A blocks the sodium potassium pump, and Drug B blocks sodium channels","C. Drug A blocks potassium leak channels, and Drug B blocks the pump","D. Both drugs block sodium channels"],
  a:"A. No rising phase means sodium can't rush in. A slower fall means potassium can't leave quickly. B is tempting, but blocking the pump wouldn't abolish spikes right away, since the gradients last a long time. C would change the resting potential, which Drug A doesn't."},
 {q:"What does doubling the stimulus show?",
  choices:["A. Stimulus strength is coded by firing rate, not spike height","B. Action potentials grow with stimulus strength","C. The axon is damaged","D. Sodium channels do not inactivate"],
  a:"A. Spikes are all or none, so the height can't carry strength information, and frequency does instead. B contradicts the data."},
 {q:"A student explains Drug A's effect by saying, \"The inside of a resting neuron is negative.\" How should you judge this?",
  choices:["A. True, but it doesn't explain why the spikes are abolished","B. False, because the inside is positive at rest","C. It is the best explanation","D. False, because neurons have no resting potential"],
  a:"A. The inside really is negative at rest, and the passage even says that resting potential is unchanged. That's exactly why it can't explain the loss of spikes. The explanation has to involve the rising phase, which is sodium channels."},
 {q:"Discrete question. A neuron's absolute refractory period lasts about 1 millisecond. What is the highest possible firing rate, in spikes per second, and why does the refractory period limit it?",
  choices:[],
  a:"About 1,000 spikes per second at most. If a new spike can't begin until 1 millisecond after the last one, then at most one spike fits in each millisecond, and there are 1,000 milliseconds in a second. Real neurons usually fire well below this, because of the relative refractory period and other channels. The limit exists because sodium channels have to recover from inactivation before they can open again."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how an action potential works.",
 a:"A resting neuron is negative inside, with sodium waiting outside and potassium inside. When the voltage reaches a threshold, sodium channels open, sodium rushes in, and the inside briefly flips positive, which opens even more sodium channels. The sodium channels then plug themselves, and potassium channels open to let potassium out, bringing the voltage back down. That flip triggers the next patch of membrane, so the signal travels down the axon at full size, and the plugged channels behind it keep it moving forward. Myelin insulates the axon so the signal jumps from gap to gap and moves faster."},
{p:"<b>Notice what we did.</b> We asked, at each moment, which way each ion wants to go and which door is open. An action potential isn't a list to memorize. It's two gradients and two kinds of doors opening on a timer."}
]};
