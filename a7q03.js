window.LESSONS = window.LESSONS || {};
window.LESSONS.a7q03 = {
title: "What happens in oxidative phosphorylation?",
blocks: [
{p:"Oxidative phosphorylation makes most of the ATP in your body. The name sounds intimidating, but take it apart and it tells you exactly what happens. Oxidative: something loses electrons. Phosphorylation: a phosphate gets added, to ADP, making ATP. So the real question is hiding in the name. How does losing electrons over here end up attaching phosphates over there, when the two never touch? Let's reason it out."},

{h:"Fundamentals"},
{q:"Oxidative phosphorylation is really two processes. What are they?",
 a:"Electron transport and ATP synthesis. In electron transport, NADH and FADH2 hand electrons down a chain of proteins to oxygen. In ATP synthesis, a separate enzyme, ATP synthase, makes ATP. The two are linked, or coupled, by a gradient of protons across a membrane. Keep the three parts separate in your head: electrons fall, protons are pumped, ATP is made."},
{q:"Where does it happen, and why does a membrane have to be involved?",
 a:"In the inner mitochondrial membrane. A gradient needs two separate compartments and a barrier between them. The inner membrane is that barrier, and it's very tight to protons, so protons pumped out stay out unless they come back through ATP synthase. Without a sealed membrane, the gradient would leak away and no ATP would be made. The inner membrane is folded into cristae, which gives it a lot of surface area for chain proteins and ATP synthase."},
{q:"Which way are protons pumped?",
 a:"From the matrix, the inside, out into the intermembrane space. So the intermembrane space becomes more acidic and more positive, and the matrix becomes more alkaline and more negative. Students often reverse this. A trick: the matrix is where the Krebs cycle makes NADH, and the protons get pushed away from that space so they can rush back in."},
{q:"Which complexes pump protons, and which don't?",
 a:"Complexes I, III and IV pump protons. Complex II, succinate dehydrogenase, passes electrons into the chain but doesn't pump. Two small mobile carriers connect them: ubiquinone, also called coenzyme Q, which moves within the membrane, and cytochrome c, a small protein on the outer face of the inner membrane."},
{q:"At the end, who catches the electrons, and where do they end up?",
 a:"Oxygen catches them at complex IV, and with protons from the matrix it becomes water. NADH lost the electrons at the start, they stepped down through the chain, and they end up in water. Energy in biology is electrons falling toward something that wants them more, and oxygen wants them most."},

{h:"Connecting the courses"},
{q:"From Biology I, Peter Mitchell's chemiosmotic idea says the gradient stores energy in two forms. What are they?",
 a:"A concentration difference and a charge difference. There are more protons outside, so there's a chemical push back in, which shows up as a pH difference. There's also more positive charge outside, so there's an electrical push too. Together they make the proton motive force. It's like water behind a dam that is both higher on one side and being pulled downhill by a magnet. The analogy stops working because water isn't charged, but it captures that two pushes add up."},
{q:"From General Chemistry II, how can you tell which direction electrons flow along the chain?",
 a:"By reduction potential. Each carrier has a reduction potential, a measure of how much it wants electrons. Electrons flow from carriers with lower, more negative potentials toward ones with higher, more positive potentials. NAD+ and NADH sit near the bottom of that scale, and oxygen and water sit at the top. The big gap between them corresponds to a large negative ΔG, which is what pays for all that pumping."},
{q:"Why do the electrons from FADH2 produce less ATP than electrons from NADH?",
 a:"FADH2 hands its electrons to ubiquinone through complex II, so they skip complex I, one of the three pumps. Fewer protons are pumped per pair of electrons, so less ATP is made, about 1.5 versus about 2.5. Where electrons enter the staircase decides how many pumping steps they pass."},
{q:"Most of the ATP is made inside the matrix, but most is used in the cytosol. How does it get out?",
 a:"Through a transporter in the inner membrane that swaps ATP out for ADP coming in. Phosphate is brought in by its own transporter, which uses the proton gradient. So part of the gradient pays for transport, not just for ATP synthase. That's one reason the ATP per NADH is a decimal like 2.5 rather than a whole number. The ratio depends on protons, not on a fixed recipe."},
{q:"Mitochondria have their own DNA, inherited from the mother. Some chain proteins are encoded there. Predict how a disease from a mutation in mitochondrial DNA would be passed on.",
 a:"From mother to all her children, but not from father to children, because the egg supplies essentially all the mitochondria. Leber hereditary optic neuropathy is an example. It often involves complex I genes, and it causes vision loss because the optic nerve has high energy demands. Severity can vary even within a family, partly because cells can carry a mix of normal and mutant mitochondria."},

{p:"Okay, so the chain and the synthase are separate machines tied together only by the gradient. That one fact lets you predict what every classic poison and drug does."},

{h:"Predicting new cases"},
{q:"Oligomycin blocks ATP synthase. Predict what happens to ATP production and to oxygen use, and why the second one surprises people.",
 a:"ATP production stops, as you'd expect. But oxygen use also drops. With ATP synthase blocked, protons can't flow back in, so the gradient grows until the pumps can't push against it anymore. The pumps stall, electrons stop flowing, and oxygen use falls. That's called respiratory control: electron flow depends on ATP synthesis using up the gradient. The common wrong answer is that oxygen use stays the same because the chain wasn't touched."},
{q:"An uncoupler, like the chemical DNP, carries protons across the inner membrane without going through ATP synthase. Predict ATP, oxygen use and body temperature.",
 a:"ATP falls, because protons bypass the synthase. Oxygen use goes up, because the gradient keeps draining, so the pumps run as fast as they can and the chain burns through fuel. The energy that should have made ATP is released as heat, so body temperature rises. DNP was sold as a diet drug in the 1930s and caused dangerous overheating and deaths. It's still a real poisoning risk today."},
{q:"Brown fat contains a protein called thermogenin, or UCP1, that lets protons leak back into the matrix. Why would a newborn want that?",
 a:"For heat. It's a built in uncoupler. Burning fuel without making ATP turns that energy into heat, which helps newborns stay warm without shivering. It's the same physics as DNP, but controlled and limited to one tissue. Structure begets function: one leaky channel turns a power plant into a heater."},
{q:"Carbon monoxide binds hemoglobin, but it also binds complex IV. Why does that make it even more dangerous than just lowering oxygen delivery?",
 a:"Because it attacks both ends of the problem. Less oxygen reaches tissues, and in the cells, complex IV can't hand electrons to the oxygen that does arrive. The chain backs up, NADH accumulates, ATP falls and lactate rises. The heart and brain, which need the most ATP, are hit hardest."},

{h:"MCAT level"},
{mcat:{passage:"Isolated mitochondria were placed in a chamber that measures oxygen use. A fuel that makes NADH was added, then ADP. Oxygen use rose sharply after ADP was added. Oligomycin was then added, and oxygen use dropped to a low level. Finally, an uncoupler was added, and oxygen use rose to the highest level of the experiment. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why did adding ADP increase oxygen use?",
  choices:["A. ADP donates electrons to complex I","B. ATP synthase could run, which let protons flow back in and allowed the pumps to keep working","C. ADP is an uncoupler","D. ADP increases the amount of oxygen in the chamber"],
  a:"B. With ADP available, ATP synthase uses the gradient, which relieves the back pressure on the pumps, so electrons flow faster to oxygen. A is wrong because ADP isn't an electron donor. C is wrong because ADP's effect depends on ATP synthase working, as the oligomycin result shows."},
 {q:"Why did the uncoupler raise oxygen use even with oligomycin present?",
  choices:["A. It reversed the oligomycin block","B. It let protons return without ATP synthase, so the gradient no longer held the pumps back","C. Oligomycin binds ATP synthase","D. It inhibited complex IV"],
  a:"B. The uncoupler gives protons a path back that bypasses the blocked synthase, so the chain runs freely. A is wrong because ATP synthase stays blocked and no ATP is made. C is the trap: it's true, but it explains the earlier drop, not the rise. D would lower oxygen use, not raise it."},
 {q:"After the uncoupler was added, which statement is true?",
  choices:["A. Oxygen is still the final electron acceptor","B. ATP production is at its highest","C. The proton gradient is at its largest","D. Electron transport has stopped"],
  a:"A. Oxygen use is highest, so electrons are still flowing to oxygen. That statement is true and it's the correct choice here, but notice the temptation in B: high oxygen use feels like high ATP, and that's exactly backward when the system is uncoupled. C is wrong because the uncoupler drains the gradient. D contradicts the rise in oxygen use."},
 {q:"Discrete question. A cell is treated with rotenone, which blocks complex I. It is given succinate as fuel. Will it still make ATP by oxidative phosphorylation? Explain.",
  choices:[],
  a:"Yes, but less per pair of electrons. Succinate's electrons enter at complex II, below the block, and pass through complexes III and IV, which still pump protons. ATP synthase uses that smaller gradient. Fuels that feed only NADH would stall, because their electrons must pass complex I."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what oxidative phosphorylation is.",
 a:"It's how your mitochondria make most of your ATP. Electrons pulled from food are passed down a chain of proteins in a membrane until they reach oxygen, which becomes water. As they step down, the proteins use the released energy to pump protons across the membrane, building up a gradient like water behind a dam. The protons flow back through a rotating enzyme called ATP synthase, and that flow powers ATP production. The electron flow and ATP production are linked only by that gradient, which is why some poisons stop one and drugs like DNP disconnect them and turn the energy into heat."},
{p:"<b>Notice what we did.</b> We took the name apart and asked how two things that never touch can be linked. The answer, a gradient, let us predict every inhibitor and uncoupler without memorizing a table of them."}
]};
