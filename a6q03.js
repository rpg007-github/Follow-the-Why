window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q03 = {
title: "What's the difference between a channel and a transporter?",
blocks: [
{p:"Your textbook probably puts channels and transporters in the same chapter, side by side, as two kinds of membrane proteins that move things across. And students often treat them as the same thing. But a potassium channel can let through millions of ions every second, while a glucose transporter moves maybe a few hundred to a few thousand molecules per second. That's a huge difference. Something about how they're built must be different. Let's take them apart."},

{h:"Fundamentals"},
{q:"Why does a cell need proteins to move ions and glucose across its membrane at all?",
 a:"Because the middle of the bilayer is oily. Ions are charged and glucose is covered in polar OH groups, and both are surrounded by water molecules they like. Pulling them into an oily layer costs a lot of energy, so they almost never cross on their own. Proteins give them a path that avoids the oily middle."},
{q:"What is a channel, in plain words?",
 a:"A channel is a protein that forms a water filled tunnel through the membrane. When it's open, ions flow straight through, one after another, from the side where they're more concentrated to the side where they're less concentrated, or wherever the voltage pushes them. Nothing about the protein has to move for each ion. It just has to be open."},
{q:"What is a transporter, in plain words?",
 a:"A transporter, also called a carrier, is a protein that grabs its passenger on one side, changes shape, and lets it go on the other side. It's never open to both sides at the same time. Think of a revolving door: you step in, the door turns, you step out. That shape change takes time, which is why transporters are much slower than channels."},
{q:"Here's the question you should be asking. If transporters are so slow, why would a cell use them?",
 a:"Because a shape change can do things a tunnel can't. A transporter can bind its passenger tightly and choose it very precisely. It can also be linked to something else, like another ion moving downhill, or ATP being split, so it can move a passenger uphill against its gradient. A channel can only let things flow downhill. Speed versus control is the trade."},
{q:"Water crosses membranes slowly on its own, but kidney cells move it very quickly. Is the protein that does this a channel or a transporter?",
 a:"A channel, called an aquaporin. It's a narrow tunnel that lets water molecules pass in single file, very fast, while keeping out protons and other ions. So channels aren't only for ions."},

{p:"Okay. So far: a channel is a tunnel, a transporter is a revolving door. Now let's see how that structural difference shows up in your other courses."},

{h:"Connecting the courses"},
{q:"Remember Vmax and Km from enzyme kinetics. Which protein, a channel or a transporter, shows a clear Vmax when you raise the concentration of its passenger?",
 a:"The transporter. A transporter has a binding site, just like an enzyme has an active site. Once every transporter is busy, adding more passenger can't speed things up, so the rate levels off at a Vmax, and you can measure a Km. Over the range a cell normally sees, the rate through an open channel just keeps rising as the gradient grows. The common wrong answer is that channels saturate too because they're proteins. Channels can saturate at very high concentrations, but in normal conditions the levelling off is the transporter's signature."},
{q:"A potassium channel lets K<sup>+</sup> through but blocks Na<sup>+</sup>, even though sodium is the smaller ion. How can a smaller ion be kept out?",
 a:"Ions in water carry a shell of water molecules. To pass the narrowest part of the channel, called the selectivity filter, an ion has to shed that shell. In the potassium channel, oxygen atoms lining the filter sit exactly where water oxygens would be for a potassium ion, so potassium trades water for the filter at almost no cost. Sodium is too small to touch those oxygens properly, so shedding its water costs too much. Structure begets function, down to tenths of a nanometer."},
{q:"Channels can be gated, meaning they open and close. Name three things that can open a gate.",
 a:"A change in voltage, as in the sodium channels that start an action potential. A molecule binding, as in the receptor channels that open when acetylcholine binds at muscle. And physical stretch or pressure, as in the channels that let you feel touch and hear sound. In each case, the stimulus changes the protein's shape, and the gate opens."},
{q:"Glucose enters your red blood cells through a transporter called GLUT1. Is that downhill or uphill, and does it need ATP?",
 a:"Downhill. Blood glucose is higher outside the cell than inside, so glucose moves in on its own. GLUT1 just provides a path. No ATP is needed. That's called facilitated diffusion. Some transporters are downhill only, and some are coupled to an energy source. Being a transporter doesn't by itself mean active transport."},
{q:"The sodium potassium pump splits ATP and changes shape to move ions. Is it a channel or a transporter?",
 a:"It's a transporter, because it alternates its opening between sides and is never open to both at once. Students sometimes call it a channel because it moves ions. But moving ions isn't what defines a channel. A tunnel open to both sides is. A pump has to be a transporter, since a tunnel open to both sides could never hold ions uphill."},

{h:"Predicting new cases"},
{q:"Lidocaine, a local anesthetic, blocks voltage gated sodium channels in nerves. Predict what happens to pain signals and why.",
 a:"Pain signals stop at the numbed area. Nerve signals depend on sodium rushing in through those channels. Block the tunnel and the nerve can't fire, so the message never reaches the brain. Because it only blocks the channels where it's injected, the rest of the body still works normally."},
{q:"Cystic fibrosis is caused by a defective CFTR protein, a chloride channel. Predict what happens to the mucus in the lungs.",
 a:"It becomes thick and sticky. Normally, chloride flows out of airway cells through CFTR, sodium and water follow, and the mucus stays wet. Without working CFTR, less salt and water reach the surface, so the mucus dries out and traps bacteria. Oddly, CFTR belongs to a family of ATP using transporters but works as a channel. Biology doesn't always respect tidy categories."},
{q:"SGLT2 inhibitors, a class of diabetes drugs, block a transporter in the kidney that pulls glucose back into the blood. Predict what happens to glucose in the urine.",
 a:"It goes up. Normally, the kidney filters glucose and then takes nearly all of it back through SGLT2 and related transporters. Block the transporter and more glucose stays in the urine, which lowers blood glucose. Notice this works only because the protein is a transporter with a specific binding site that a drug can fit."},
{q:"A cell has a mutation that makes a channel stay open all the time. Will ions keep flowing forever?",
 a:"No. They flow until the gradient that drives them disappears, meaning the concentration and voltage forces on that ion balance out. An open channel only lets an ion go downhill. Once there's no downhill left, net flow stops, unless a pump keeps rebuilding the gradient and spending ATP to do it."},

{h:"MCAT level"},
{mcat:{passage:"Two membrane proteins, P and Q, are placed in separate artificial vesicles. The rate of potassium movement is measured as the outside potassium concentration is raised. For protein P, the rate rises in a straight line over the whole range tested. For protein Q, the rate rises at first and then levels off. Adding a compound that is structurally similar to potassium slows movement through Q but has little effect on P. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which description fits the data best?",
  choices:["A. P is a channel and Q is a transporter","B. P is a transporter and Q is a channel","C. Both are channels","D. Both are transporters"],
  a:"A. Q levels off, which means it has a limited number of binding sites that fill up, the signature of a transporter. P keeps rising in a straight line, as expected for an open channel over a normal range. B reverses the logic."},
 {q:"Why does the similar compound slow Q but not P?",
  choices:["A. It competes for Q's binding site","B. It changes the membrane's lipid composition","C. It blocks potassium from dissolving in water","D. Q is larger than P"],
  a:"A. A transporter binds its passenger, so a look alike can compete for the site, the same way a competitive inhibitor works on an enzyme. B would affect both proteins. C would also affect both. D is not supported by the passage."},
 {q:"A student says, \"Both P and Q are proteins that cross the lipid bilayer.\" How does that relate to explaining the different curves?",
  choices:["A. True, but it doesn't explain why the curves differ","B. False, because channels are not proteins","C. It is the best explanation for the curves","D. False, because transporters sit on the membrane surface"],
  a:"A. Both statements in the sentence are true, since both channels and transporters span the membrane. But that's what they have in common, so it can't explain a difference between them. B and D are false. A true but irrelevant fact is one of the most common traps on the exam."},
 {q:"Discrete question. A transporter has a Km of 2 millimolar for its substrate. At what substrate concentration will it run at 80 percent of Vmax?",
  choices:[],
  a:"8 millimolar. Rate over Vmax equals S over (Km plus S). Set that to 0.8: S equals 0.8 times (2 plus S), so 0.2 S equals 1.6 and S equals 8. Going from 50 to 80 percent took four times as much substrate. Saturation curves flatten fast."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, the difference between a channel and a transporter.",
 a:"A channel is a protein tunnel through the cell membrane that, when open, lets ions or water rush straight through, downhill, very fast. A transporter is more like a revolving door: it grabs its passenger, changes shape and releases it on the other side. That makes transporters slower, and they max out when all of them are busy. But transporters can be very picky and can be hooked to an energy source to move things uphill, which a channel can't do. Many drugs work by blocking one or the other, like lidocaine on sodium channels or diabetes drugs on a kidney glucose transporter."},
{p:"<b>Notice what we did.</b> We asked what each protein is built like, a tunnel or a door, and every difference followed from that: speed, saturation, selectivity and whether it can move things uphill. Structure begets function."}
]};
