window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q04 = {
title: "Why does blood flow slowest in capillaries?",
blocks: [
{p:"Put your thumb over the end of a garden hose and the water speeds up. Narrow pipe, fast flow. Now look at your circulation. Capillaries are the narrowest vessels in your body, so thin that red blood cells squeeze through them single file. By the hose logic, blood should be racing through them. Instead, blood moves slowest of all in the capillaries. Either the hose logic is wrong, or we're asking the wrong question. Let's figure out which."},

{h:"Fundamentals"},
{q:"What happens to the speed of water in a single pipe when the pipe narrows?",
 a:"It speeds up. The same volume per second has to pass through every point in a pipe with no branches, because water doesn't pile up or vanish. If the opening is smaller, each bit of water has to move faster to keep the same volume per second. That's the hose with your thumb on it."},
{q:"Now here's the real question. Is blood going through one capillary, or through all of them at once?",
 a:"All of them at once. The aorta branches into arteries, which branch into arterioles, which branch into billions of capillaries in parallel. Each capillary is tiny, but there are so many that their combined cross section is far larger than the aorta's, by hundreds of times. The hose rule still holds. You just have to apply it to the total area, not to one vessel."},
{q:"So why is blood slowest in capillaries?",
 a:"The whole cardiac output passes through the aorta, and the same total passes through all the capillaries together. Flow equals area times velocity. With the same flow and a much bigger total area, velocity has to be much smaller. Think of a busy highway that splits into thousands of small side streets: each car moves slowly, but the same number of cars per minute get through overall."},
{q:"Is slow flow a problem, or is it the point?",
 a:"It's the point. Capillaries are where oxygen, glucose, carbon dioxide and wastes cross between blood and tissue. Diffusion is fast over tiny distances but needs time. Slow flow gives each red blood cell time to unload oxygen. Structure begets function: thin walls, tiny diameter and huge total area all serve exchange."},
{q:"Does blood speed up again after the capillaries?",
 a:"Yes. Capillaries merge into venules and veins, and as vessels join, the total cross section shrinks again, so the blood speeds back up. By the time it reaches the venae cavae near the heart it is moving fairly fast, though still slower than in the aorta, because the venae cavae together are wider than the aorta. Same rule in reverse: smaller total area, faster flow."},
{p:"So the hose logic wasn't wrong. It was answering a question about one pipe, and the circulation is a branching tree."},

{h:"Connecting the courses"},
{q:"Where did you learn the rule we just used? Name the physics.",
 a:"Physics, fluids: the continuity equation, which says flow equals area times velocity, and flow is the same at every level of a closed system with nothing leaking. It's really conservation of mass. Blood is a liquid and nearly incompressible, so what goes into the aorta each minute has to pass through the capillary beds each minute."},
{q:"Capillaries are the narrowest vessels. Do they also have the most resistance, and where does the biggest pressure drop happen?",
 a:"Each single capillary has very high resistance, because resistance depends on one over the radius to the fourth power. But billions of them sit side by side, and resistances in parallel combine to a much smaller total, like adding more checkout lanes at a store. The largest drop in pressure actually happens across the arterioles, the small muscular vessels right before the capillaries. That's why arterioles are the main control point for blood pressure and for directing flow. The common wrong answer is capillaries, because they're narrowest."},
{q:"How does fluid move across a capillary wall?",
 a:"Two forces push in opposite directions. Blood pressure inside the capillary pushes fluid out. The proteins in plasma, mainly albumin, can't easily cross the wall, so they pull water back in by osmosis. That pull is called oncotic pressure. Near the arteriole end, blood pressure is higher, so fluid tends to leave. Further along, pressure has dropped, so the push out weakens. These are called Starling forces. The classic textbook picture has much of the fluid coming back in at the venous end. Newer work suggests that in many tissues less returns that way than once thought, and the lymphatic vessels carry more of it back. Either way, the balance of push and pull decides how much fluid stays in the tissue."},
{q:"Where did you learn that proteins pull water? Name the prerequisite.",
 a:"Biology I osmosis and General Chemistry colligative properties. Any solute that can't cross a membrane pulls water toward itself. Albumin is just a big solute that stays in the blood. Water always wins: it moves to balance the particles that can't move."},

{q:"Pressure drops steadily as blood moves from the aorta to the veins. Why does it have to drop?",
 a:"Flow needs a pressure difference to push it, like current needs a voltage difference. Every stretch of vessel resists flow, so pressure is used up along the way. Blood flows from the high pressure the heart creates toward the low pressure in the veins near the heart. If there were no drop, there would be no flow."},

{h:"Predicting new cases"},
{q:"A person with severe liver disease makes too little albumin. Predict what happens to fluid in the tissues.",
 a:"Less albumin means less oncotic pull back into the capillary. More fluid leaves and less returns, so fluid collects in tissues as swelling, called edema, and in the abdomen. Same reasoning explains swelling in some kidney diseases where albumin is lost in urine, and in severe protein malnutrition."},
{q:"In heart failure, blood backs up into the veins and raises pressure at the venous end of the capillaries. Predict the effect.",
 a:"Higher pressure inside the capillaries pushes more fluid out and opposes its return. Fluid builds up in tissues. When the left side of the heart fails, the backup is into the lungs, so fluid collects there and the person becomes short of breath. When the right side fails, the backup is into the body's veins and the legs swell. Same Starling forces, different location."},
{q:"During exercise, many more capillaries in muscle open up. What happens to velocity in each capillary, and does that make sense?",
 a:"More total area tends to slow flow per capillary, but cardiac output also rises a lot during exercise, which speeds it up. The net result depends on both. What matters is that more open capillaries means more surface area and shorter diffusion distances to each muscle fiber, so exchange improves. This is a nice case where you can't predict the answer from one term alone, so be honest about both."},
{q:"Is the rule true everywhere? Does sap in a tree follow the same rule?",
 a:"The continuity rule applies to any fluid moving through branching tubes, but a tree is driven differently. Water in xylem is pulled up from the top by evaporation from leaves, not pushed by a pump. Still, if you add up all the tiny xylem vessels at a given height, the same volume per second passes through, so the same rule relates area and speed. Physics doesn't care whether it's a plant or an animal."},

{h:"MCAT level"},
{mcat:{passage:"A model circulation is built with one wide inlet tube that branches into many narrow tubes in parallel, which rejoin into one outlet. A pump drives fluid at a constant volume per second. Dye is used to measure flow speed in the inlet and in the narrow tubes. Speed is much lower in the narrow tubes than in the inlet. When half the narrow tubes are clamped shut, speed in each remaining narrow tube increases, and the pressure needed to drive the same flow rises. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why is speed lower in the narrow tubes?",
  choices:["A. Each narrow tube has a larger radius than the inlet","B. Their total cross sectional area is larger than the inlet's","C. Fluid leaks out of the narrow tubes","D. The pump slows when fluid enters the narrow tubes"],
  a:"B. Flow is fixed, and flow equals area times velocity, so larger total area means lower speed. A is false by design. C would break the closed system the passage describes. D contradicts the constant pump."},
 {q:"Why does speed rise in each remaining tube when half are clamped?",
  choices:["A. Total area falls, so the same flow must move faster","B. Resistance in each tube decreases","C. The fluid becomes less viscous","D. The remaining tubes widen"],
  a:"A. Half the area carries the same flow, so speed in each open tube roughly doubles. B is backwards: total resistance rises, which is why more pressure is needed. C and D aren't described."},
 {q:"Which statement best explains why the driving pressure rose after clamping?",
  choices:["A. The narrow tubes have high individual resistance","B. Resistances in parallel add as reciprocals, so removing parallel paths raises total resistance","C. Fluid moves fastest in the narrowest tubes","D. Pressure always rises when speed rises"],
  a:"B. Fewer parallel paths means a higher combined resistance, so more pressure is needed for the same flow. A is the trap: it's true that each narrow tube resists flow strongly, but that was already true before clamping and doesn't explain the change. C contradicts the results. D isn't a general rule."},
 {q:"Discrete question. Suppose cardiac output is 5 liters per minute and the total capillary cross section is 2500 square centimeters. Estimate average blood speed in capillaries.",
  choices:[],
  a:"Convert flow: 5 liters is 5000 cubic centimeters, and per second that's 5000 divided by 60, about 83 cubic centimeters per second. Velocity equals flow divided by area: 83 divided by 2500 is about 0.033 centimeters per second, roughly a third of a millimeter per second. These numbers are for practice, but the result is the right order of magnitude: very slow, which is what gives time for exchange."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why blood flows slowest in capillaries.",
 a:"Each capillary is tiny, but there are billions of them side by side. All the blood leaving the heart has to pass through them together, so their combined opening is far wider than the main artery. When the same amount of fluid spreads across a much wider total path, it slows down, like a highway splitting into thousands of side streets. That slow flow is useful, because capillaries are where oxygen and nutrients move into the tissues, and that takes time. So slow is the design, not a flaw."},
{p:"<b>Notice what we did.</b> When an intuition gave the wrong answer, we asked what exactly it was describing. The hose rule was right, but for one pipe, and the body is a tree of pipes."}
]};
