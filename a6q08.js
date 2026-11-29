window.LESSONS = window.LESSONS || {};
window.LESSONS.a6q08 = {
title: "Why doesn't facilitated diffusion need ATP?",
blocks: [
{p:"Glucose gets into your red blood cells through a protein, a transporter that grabs glucose and changes shape to carry it across. That sounds like work. Proteins changing shape, molecules being carried. Yet this process uses no ATP at all. Students often assume that if a protein is involved, energy must be spent. So what's actually paying for this? Let's find out, and the answer will tell you something general about every reaction in biology."},

{h:"Fundamentals"},
{q:"What is simple diffusion, in plain words?",
 a:"Molecules move around randomly, and as a result they spread from where they're more crowded to where they're less crowded. Nobody pushes them. It's just that there are more molecules on the crowded side to wander over. Spreading out is downhill: ΔG is negative, so it happens on its own."},
{q:"Glucose can't diffuse through a bilayer by itself. Why not?",
 a:"Glucose is covered in OH groups that hydrogen bond with water. To enter the oily middle of the membrane, it would have to give up those bonds, which costs a lot of energy. So the hill to get across is too high, even though the trip is downhill overall. That should sound familiar: it's the same situation as a reaction with a high activation energy."},
{q:"So what does a facilitated diffusion transporter actually do?",
 a:"It gives glucose a path that avoids the oily middle. It binds glucose on the side where it's concentrated, changes shape, and opens on the other side. It lowers the barrier to crossing. It doesn't change which direction is downhill. Facilitated means helped, and that's all the help is."},
{q:"Here's the question you should be asking. If the protein changes shape, isn't that work that needs energy?",
 a:"The shape change itself is small and reversible, driven by binding and by normal thermal jiggling. The transporter flips back and forth whether glucose is bound or not, so it doesn't need to be pushed. The net direction of glucose movement comes entirely from the gradient: more glucose binds on the crowded side, so more crosses from that side. The gradient pays the bill. The common wrong answer is \"the transporter uses a little ATP.\" It doesn't use any."},
{q:"When does net glucose movement through the transporter stop?",
 a:"When glucose concentration is equal on both sides. At that point, glucose crosses equally in both directions, so there's no net flow. The transporter is still working, just in both directions at once. That's equilibrium, and a transporter can't push past it without an energy source."},

{p:"Okay. Facilitated diffusion is downhill, and the transporter just lowers the barrier. That should remind you of something from enzymes. Let's connect them."},

{h:"Connecting the courses"},
{q:"How is a facilitated diffusion transporter like an enzyme?",
 a:"Both lower a barrier without changing ΔG. An enzyme lowers activation energy but can't make an uphill reaction go. A transporter lowers the barrier to crossing but can't move glucose uphill. Both bind their substrate at a specific site, both saturate with a Vmax, and both have a Km. Where the analogy stops: an enzyme changes the molecule chemically, while a transporter only changes where it is."},
{q:"From General Chemistry, the ΔG for moving an uncharged molecule across a membrane depends on the ratio of its concentrations. What does that tell you about direction?",
 a:"ΔG equals RT times the natural log of the concentration where it's going divided by where it came from. If it's going to the less concentrated side, that ratio is less than one, the log is negative, and ΔG is negative. Downhill. If it's going to the more concentrated side, ΔG is positive, and something would have to pay. Facilitated diffusion only ever runs the downhill direction."},
{q:"Glucose enters a cell downhill. How does the cell keep it downhill, so glucose keeps coming in?",
 a:"The first enzyme of glycolysis, hexokinase, immediately adds a phosphate to glucose, making glucose 6 phosphate. That molecule doesn't fit the transporter and is charged, so it can't leave. Free glucose inside stays low, and the gradient stays steep. That phosphorylation does cost ATP, but it's spent on metabolism, not on the crossing. The cell pays indirectly by using up what comes in."},
{q:"Insulin makes muscle and fat cells take up more glucose. Does insulin make the transporter use ATP?",
 a:"No. Insulin signaling moves transporters called GLUT4 from storage vesicles inside the cell to the surface membrane. More doors, same downhill flow. The cell spends energy on the signaling and moving vesicles, but each glucose still crosses downhill without ATP."},
{q:"Is it true everywhere? Does facilitated diffusion work for ions the same way?",
 a:"Almost, with one more force. For ions, both concentration and voltage matter, so the downhill direction depends on the electrochemical gradient. An ion can move from lower to higher concentration through a channel if the voltage pulls it strongly enough. It's still downhill overall, just measured with both forces together."},

{h:"Predicting new cases"},
{q:"The liver has a transporter, GLUT2, that lets glucose cross in either direction. Predict which way glucose moves after a meal and during a fast.",
 a:"After a meal, blood glucose is high, so glucose moves into liver cells. During a fast, the liver makes glucose and its inside concentration rises above the blood's, so glucose moves out into the blood. Same transporter, opposite directions, because direction is set by the gradient, not the protein."},
{q:"A drug blocks hexokinase in a red blood cell. Predict what happens to glucose uptake over time.",
 a:"Uptake slows and then stops. Free glucose builds up inside until it matches the outside, and net flow stops at equilibrium. The transporter is still there and still working, but the gradient is gone. This shows why the trapping step matters."},
{q:"In type 2 diabetes, muscle often responds poorly to insulin. Predict the effect on blood glucose and why.",
 a:"Blood glucose stays higher after a meal. With weaker insulin signaling, fewer GLUT4 transporters reach the muscle cell surface, so fewer doors are open for glucose to enter, even though the gradient is still downhill. Exercise can also move GLUT4 to the surface through a separate pathway, which is one reason exercise helps lower blood glucose."},
{q:"You double the number of transporters in a cell membrane. What happens to Vmax, Km and the direction of glucose flow?",
 a:"Vmax doubles, because there are twice as many doors. Km stays the same, because each door binds glucose with the same strength. Direction doesn't change, because it's set by the gradient. The tempting wrong answer is that more transporters could move glucose uphill. More doors don't make a hill go downhill."},

{h:"MCAT level"},
{mcat:{passage:"Red blood cells are placed in solutions with different glucose concentrations, and the initial rate of glucose uptake is measured. Uptake rises as glucose increases and then levels off. Adding a drug that binds the glucose transporter lowers uptake. Removing ATP from the cells by blocking glycolysis at a later step has no effect on the initial rate of uptake. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What does the lack of effect of ATP depletion show?",
  choices:["A. The crossing step itself does not use ATP","B. The transporter uses ATP stored inside the protein","C. Glucose enters by simple diffusion","D. Glycolysis is not present in red blood cells"],
  a:"A. If the initial crossing doesn't depend on ATP, the energy must come from the gradient. C is tempting, but the uptake levels off and can be blocked by a drug, which points to a transporter. D is false, since red cells rely on glycolysis."},
 {q:"Why does the uptake rate level off at high glucose?",
  choices:["A. All the transporters are busy","B. The gradient disappears","C. ATP runs out","D. Glucose damages the membrane"],
  a:"A. A limited number of transporters each have a top speed, so total uptake has a Vmax. B is the trap, because at higher outside glucose the gradient is actually bigger, not gone. C contradicts the passage's ATP result."},
 {q:"A student says, \"Glucose is a polar molecule with many OH groups.\" How does this relate to the leveling off of uptake?",
  choices:["A. True, but it explains why a transporter is needed, not why uptake levels off","B. False, because glucose is nonpolar","C. It is the best explanation for the leveling off","D. False, because glucose has no OH groups"],
  a:"A. Glucose's polarity explains why it can't cross the bilayer alone, so it's a true and relevant fact about transport in general. But leveling off comes from a limited number of transporters. True, but doesn't answer the question."},
 {q:"Discrete question. At 37 degrees Celsius, RT is about 2.58 kilojoules per mole. What is ΔG for moving glucose from a side at 10 millimolar to a side at 1 millimolar?",
  choices:[],
  a:"About minus 5.9 kilojoules per mole. ΔG equals RT times the natural log of 1 divided by 10. The natural log of one tenth is about minus 2.30, and 2.58 times minus 2.30 is about minus 5.9. Negative means downhill, so no ATP is needed."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why facilitated diffusion doesn't need ATP.",
 a:"Molecules naturally spread from where they're crowded to where they're not, and that spreading is downhill, so it releases energy rather than needing it. Some molecules, like glucose, can't get through the oily cell membrane on their own. A transporter protein gives them a path, like a door in a wall, but it doesn't decide the direction. The concentration difference does the work, and the flow stops when both sides are equal. So the protein lowers the barrier, and the gradient pays."},
{p:"<b>Notice what we did.</b> We asked who pays, and the answer was the gradient itself. Whenever something moves without ATP, look for the downhill direction, and whenever a protein helps, ask whether it changes the hill or just the path."}
]};
