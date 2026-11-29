window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q12 = {
title: "What is pressure, and why does it move fluids?",
blocks: [
{p:"Your heart pushes blood, your lungs pull in air, your kidneys filter plasma and a tree lifts water a hundred feet into its leaves. Four very different jobs, and one idea runs all of them. Fluids move from where the pressure is higher to where it's lower. That sounds simple, but what is pressure, really, and why does a difference in it make anything move? Let's take it apart."},

{h:"Fundamentals"},
{q:"What is pressure, in plain words?",
 a:"Pressure is how hard something pushes on each bit of surface. Formally, it's force divided by area. Press a thumbtack with the same force on its flat head and on its point: the force is the same, but the point concentrates it on a tiny area, so the pressure there is huge. Same force, smaller area, more pressure."},
{q:"Where does the pressure in a gas or liquid come from?",
 a:"Molecules in constant motion bumping into surfaces. Each collision gives a tiny push, and billions of pushes per second add up to a steady pressure. Squeeze a gas into a smaller space and the molecules hit the walls more often, so the pressure rises. That's Boyle's law from General Chemistry I: at constant temperature, pressure times volume stays constant."},
{q:"Why does a fluid move from high pressure to low pressure?",
 a:"Because the pushes don't balance. A small parcel of fluid sitting between a high pressure region and a low pressure region gets pushed harder from one side than the other. A net force means it accelerates, Newton's second law from Physics. So the flow goes down the pressure difference. Notice it's the difference that matters, not the pressure itself. Blood at high pressure everywhere in a closed bag goes nowhere."},
{q:"Why does pressure increase as you go deeper in water?",
 a:"Every layer has to hold up the weight of all the water above it. The deeper you go, the more water is stacked on top, so the pressure rises with depth. The relationship is pressure equals density times gravity times depth. That's why your ears hurt at the bottom of a pool, and why a standing person has higher blood pressure in the feet than in the head."},
{q:"Atmospheric pressure at sea level is about 760 mmHg. What does mmHg actually mean?",
 a:"Millimeters of mercury. It's how tall a column of mercury the air can hold up. The air pushing down on an open dish of mercury supports a column about 760 millimeters high in a sealed tube. Blood pressure is measured in the same units, so when you hear 120 over 80, those numbers are how far above atmospheric pressure the pressure in your arteries goes at its peak and its low point."},

{p:"So pressure is pushing per area, and flow follows the difference. Now let's watch that rule run the body."},

{h:"Connecting the courses"},
{q:"How does your diaphragm get air into your lungs without pushing on the air at all?",
 a:"It lowers the pressure inside. When the diaphragm contracts, it moves down and the chest cavity gets larger. By Boyle's law, a larger volume means lower pressure, so the pressure in the lungs drops a little below the air outside. Air flows in down that difference. You don't suck air in. The atmosphere pushes it in once you make room. Breathing out at rest is mostly the reverse: the diaphragm relaxes, the volume shrinks and the pressure inside rises above the air outside."},
{q:"Blood flow follows a simple rule: flow equals the pressure difference divided by resistance. What creates the pressure difference, and what sets the resistance?",
 a:"The heart creates the difference by pumping blood into the arteries, raising their pressure well above the pressure in the veins returning to it. Resistance comes mostly from the small arteries called arterioles, which have muscle in their walls that can tighten or relax. It's the same form as Ohm's law in Physics: current equals voltage divided by resistance. Pressure difference plays voltage, and blood flow plays current."},
{q:"Why does a small change in a vessel's radius change resistance so much?",
 a:"Resistance in a tube rises with the length of the tube and the thickness of the fluid, and falls with the radius raised to the fourth power. That's Poiseuille's law. Fluid touching the wall is held back by friction, so most of the flow happens in the center. A wider tube gives the center much more room. Cut the radius in half and resistance rises sixteen times. That's why tiny changes in arteriole muscle tone control where blood goes."},
{q:"In a capillary, blood pressure pushes fluid out into the tissue. What pulls it back in?",
 a:"Proteins, mainly albumin, that stay in the blood because they're too big to cross the capillary wall. Their presence makes the plasma more concentrated in solute than the tissue fluid, so water is drawn back toward them. That pull is called oncotic pressure, a kind of osmotic pressure from General Chemistry II. At the start of a capillary, blood pressure pushing out tends to win. Farther along, blood pressure has dropped, and the protein pull wins more. Water always wins, and it goes where the solute is."},
{q:"Is osmotic pressure a real pressure like the push in a tire, or just a way of speaking?",
 a:"It's real, in the sense that you can measure it. If you separate pure water from a solution with a membrane that lets only water through, water moves toward the solution. The pressure you'd have to push on the solution to stop that flow is its osmotic pressure. In a plant cell, water flows in until the stretched cell wall pushes back hard enough to stop it. That push is turgor pressure, and it's why a watered plant stands up and a dry one wilts."},

{h:"Predicting new cases"},
{q:"In severe liver disease, the liver makes much less albumin. Predict what happens to fluid in the tissues.",
 a:"With less albumin, the inward oncotic pull in the capillaries weakens. Blood pressure still pushes fluid out, but less comes back, so fluid builds up in the tissues and in the abdomen. That swelling is edema. Students sometimes guess that blood pressure must have risen. It doesn't have to. Weakening the pull back in is enough."},
{q:"In heart failure, the heart can't pump blood forward well, and pressure in the veins rises. Why would that cause swollen ankles?",
 a:"If pressure in the veins rises, pressure at the end of the capillaries rises too, because the blood can't drain away easily. Now blood pressure pushing out beats the protein pull along more of the capillary, so fluid leaks into the tissue. Gravity makes the pressure highest in the lowest parts of the body when you stand, so the ankles swell first."},
{q:"How can a tall tree move water up to its leaves when it has no pump?",
 a:"It pulls. Water evaporates from the leaves, and that lowers the pressure in the water columns of the xylem, the plant's water pipes, below atmospheric pressure. The water is under tension, like a rope being pulled. Because water molecules hydrogen bond tightly to each other and to the xylem walls, the columns hold together and get pulled up. If an air bubble breaks a column, that pipe stops working. So a tree runs on the same rule as your lungs: lower the pressure where you want the fluid to go."},
{q:"Why does narrowing arterioles throughout the body raise blood pressure?",
 a:"Narrower arterioles mean higher resistance. If the heart keeps pumping the same amount of blood each minute, the pressure in the arteries has to rise to push that flow through the higher resistance. Rearrange the flow rule and pressure difference equals flow times resistance. That's one reason long term high blood pressure is treated with drugs that relax blood vessel muscle."},

{h:"MCAT level"},
{mcat:{passage:"Fluid exchange across a capillary depends on two pressures pushing out and two pulling in. Capillary hydrostatic pressure, from blood, pushes fluid out. Plasma oncotic pressure, from proteins, pulls fluid in. In a model capillary, hydrostatic pressure falls along its length from the arterial end to the venous end, while plasma oncotic pressure stays roughly the same. A researcher compares a normal capillary with one in which venous pressure has been raised. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does capillary hydrostatic pressure fall from the arterial end to the venous end?",
  choices:["A. Blood loses pressure overcoming resistance as it flows","B. Proteins leave the blood along the capillary","C. Gravity pulls blood toward the venous end","D. The heart stops pumping between beats"],
  a:"A. Pushing fluid through any resistance uses up pressure, so pressure falls along the direction of flow. B is wrong because the passage says oncotic pressure stays roughly the same, which means the proteins stay put. D is tempting because pressure does fall between beats in the large arteries, which is true, but it doesn't explain a drop along the length of one capillary."},
 {q:"When venous pressure rises, what happens to net fluid movement?",
  choices:["A. More fluid is reabsorbed","B. More fluid leaves the capillary and stays in the tissue","C. No change, since oncotic pressure is unchanged","D. Plasma proteins leave the capillary"],
  a:"B. Higher venous pressure raises hydrostatic pressure along the capillary, so outward push beats inward pull over more of its length. C is the trap: oncotic pressure is indeed unchanged, but the balance depends on both pressures, so one staying fixed doesn't mean the net flow stays fixed."},
 {q:"Which change would reduce fluid buildup in the tissue?",
  choices:["A. Lowering plasma albumin","B. Raising capillary hydrostatic pressure","C. Raising plasma oncotic pressure","D. Making the capillary wall leakier to protein"],
  a:"C. A stronger inward pull brings more fluid back. A weakens that pull. D would let protein into the tissue, which pulls water out of the blood, the opposite of what's wanted."},
 {q:"Discrete question. An arteriole's radius drops to half its original value. By what factor does its resistance change, and by what factor does flow change if the pressure difference stays the same?",
  choices:[],
  a:"Resistance rises sixteen times, because resistance depends on one over the radius to the fourth power, and two to the fourth is sixteen. Flow equals pressure difference divided by resistance, so flow falls to one sixteenth of its original value."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what pressure is and why it moves fluids.",
 a:"Pressure is how hard a fluid pushes on each bit of surface, and it comes from molecules constantly bumping into things. When the pressure is higher on one side of some fluid than the other, the pushes don't balance, so the fluid moves toward the lower pressure. Your heart raises pressure in your arteries so blood flows toward your veins, and your diaphragm lowers pressure in your lungs so air flows in. In your capillaries, blood pressure pushes fluid out while blood proteins pull it back, and when that balance tips, you get swelling. Even a tree lifts water by lowering the pressure at the top."},
{p:"<b>Notice what we did.</b> We stopped asking how strong the pressure was and asked where the difference was. Once you look for the difference, breathing, circulation, swelling and trees all run on one rule."}
]};
