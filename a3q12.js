window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q12 = {
title: "How can a cell run an uphill reaction?",
blocks: [
{p:"Your cells build proteins, DNA, glycogen and cholesterol all day long. Every one of those jobs is uphill: left alone, the big molecule would rather fall apart than form. Water runs downhill, not up. So how does a cell push a reaction the wrong way? The textbook answer is \"it couples it to ATP.\" Okay, but what does coupling actually mean? Is the ATP energy floating over and pushing? Let's take it apart."},

{h:"Fundamentals"},
{q:"First, what does uphill mean for a reaction?",
 a:"It means ΔG, the change in Gibbs free energy, is positive. You met ΔG in General Chemistry II. A negative ΔG means the reaction can go on its own, which we call spontaneous or downhill. A positive ΔG means the products hold more free energy than the reactants, so the reaction won't go forward on its own. Careful: spontaneous says nothing about speed. That's the enzyme's department."},
{q:"Can an enzyme make an uphill reaction go?",
 a:"No, and this is the most common wrong answer. An enzyme lowers the activation energy, the hill you climb before you can roll down. It doesn't change the starting height or the ending height, so it can't change ΔG. An enzyme makes a downhill reaction faster. It can't turn uphill into downhill."},
{q:"So what can a cell do instead?",
 a:"Pay for it. If you add a second reaction that is very downhill to the first, the free energy changes add up. When the total ΔG is negative, the pair goes forward together. The classic payment is splitting ATP to ADP and phosphate, which releases about 30.5 kJ/mol under standard conditions and more than that under the conditions inside a real cell."},
{q:"Here's an example. Adding a phosphate to glucose has a ΔG of about plus 13.8 kJ/mol. Splitting ATP has a ΔG of about minus 30.5 kJ/mol. What's the total if the two are coupled?",
 a:"Add them: plus 13.8 plus minus 30.5 gives about minus 16.7 kJ/mol. Negative, so the coupled reaction goes forward. This is exactly what hexokinase does in the first step of glycolysis: ATP plus glucose gives ADP plus glucose 6 phosphate. Free energies of reactions that share a pathway simply add."},

{p:"So far that's bookkeeping. But here's the question you should be asking: adding numbers on paper is fine, but how do two molecules actually share energy? Energy doesn't leak from one test tube into another."},

{h:"Connecting the courses"},
{q:"If you put ATP and glucose in a beaker together without hexokinase, does glucose get phosphorylated?",
 a:"Essentially no. The ATP just slowly breaks down with water, and its energy comes off as heat. Coupling isn't two reactions sitting side by side. It only works when one enzyme holds both molecules together so that the phosphate moves directly from ATP onto glucose. That's why it's one chemical reaction, not two that happen to be nearby. Structure begets function: the enzyme's active site is what makes the coupling physically real."},
{q:"Many coupled reactions use a shared intermediate. In Organic Chemistry you learned about leaving groups. How does that idea explain coupling?",
 a:"A hydroxyl group is a poor leaving group, so you can't easily swap it out. Glutamine synthetase solves this by first moving a phosphate from ATP onto glutamate, making a phosphorylated intermediate. Phosphate is a good leaving group. Now ammonia attacks, the phosphate leaves, and glutamine forms. The ATP energy isn't released and then grabbed. It's built into a reactive intermediate that makes the next step downhill. That's the same logic as converting an alcohol to a tosylate before a substitution in Organic Chemistry I."},
{q:"ATP isn't the only way to pay. What other source of free energy can a cell use to push something uphill?",
 a:"A gradient. Your intestine pulls glucose into its cells even when the glucose inside is higher than outside, which is uphill. The SGLT1 transporter carries sodium and glucose in together. Sodium is much lower inside the cell, so sodium flowing in is very downhill, and that pays for the glucose going up. The sodium gradient itself was built by the sodium potassium pump using ATP, so the ATP pays indirectly."},
{q:"From General Chemistry II, ΔG equals ΔG°' plus RT ln Q. Why does that equation give the cell a third way to drive a reaction?",
 a:"Because ΔG depends on concentrations, not just on the standard value. If the cell keeps product very low, for example by using it up in the next step right away, Q stays small, ln Q is negative, and the actual ΔG can be negative even when ΔG°' is positive. The cell pulls the reaction forward by draining the product. That's how several steps in glycolysis with positive standard ΔG still run forward in your cells."},

{q:"Is ATP the only molecule a cell spends this way?",
 a:"No. GTP pays for steps in protein synthesis and for some signaling switches, and UTP helps build glycogen by activating glucose as UDP glucose. They all work the same way: a phosphate bond whose hydrolysis is very downhill. ATP is just the most common coin."},

{h:"Predicting new cases"},
{q:"Oral rehydration solution, used worldwide to treat dehydration from cholera and other diarrheal disease, contains both salt and sugar. Why both?",
 a:"Because of SGLT1. The transporter moves sodium and glucose into intestinal cells together, and water follows by osmosis. Water always wins: wherever solute goes, water goes. Giving sugar with salt lets the gut absorb sodium, and therefore water, even when other routes are disrupted. It's a coupled transport story saving lives."},
{q:"Digoxin, a heart medicine, partly blocks the sodium potassium pump. Predict what happens to the sodium gradient and to anything that depends on it.",
 a:"The pump is what builds the gradient, so the gradient shrinks: sodium inside the heart cell creeps up. A sodium calcium exchanger normally uses sodium flowing in to push calcium out. With less sodium gradient to pay for it, less calcium leaves, calcium stays higher inside, and the heart muscle contracts more strongly. One blocked pump changes every process that was being paid for by its gradient."},
{q:"In a red blood cell, which has no mitochondria, where does the ATP come from that pays for uphill work like ion pumping?",
 a:"Glycolysis alone. A red blood cell can't use oxygen to make ATP even though it carries oxygen everywhere. Glycolysis gives a small but steady supply of ATP, enough to run the sodium potassium pump and keep the cell's shape. When glycolysis fails, as in pyruvate kinase deficiency, red cells lose their pumping ability and break down early, causing anemia."},
{q:"A student says, \"The cell makes the reaction downhill by lowering the energy of the product.\" Is that right?",
 a:"Not quite. The coupled reaction has a different product: glucose 6 phosphate, not just glucose with a floating phosphate somewhere. The product is a different, higher energy molecule than glucose alone, and the cell gets there because ATP was spent. Nothing about glucose changed. The overall reaction changed, and its total ΔG is negative. When you're confused about coupling, write out the full combined equation."},

{q:"Why can't a cell simply store a huge pile of ATP for later, instead of making it constantly?",
 a:"ATP is a carrier, not a storage form. The body holds only a small amount at any moment and recycles it from ADP over and over, many times a day. Long term energy is stored as fat and glycogen, which are much more compact. ATP is the cash in your pocket, and fat is the savings account. The analogy stops working in one way: cash doesn't need to be rebuilt each time you spend it, but ATP does."},

{h:"MCAT level"},
{mcat:{passage:"A researcher studies an enzyme that joins molecule A to molecule B to form AB. The reaction A plus B to AB has a ΔG°' of about plus 20 kJ/mol. In test tubes containing the purified enzyme, A and B, almost no AB forms. When ATP is added, AB forms and ADP plus phosphate appear in equal amounts. When a nonhydrolyzable ATP analog is added instead, no AB forms. When ATP is added to a test tube containing A and B but no enzyme, no AB forms and ATP slowly breaks down. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which conclusion is best supported by the results?",
  choices:["A. The enzyme couples ATP hydrolysis to forming AB","B. The enzyme lowers the ΔG°' of forming AB","C. ATP is a catalyst for the reaction","D. AB forms because ADP is a better substrate than ATP"],
  a:"A. AB forms only when the enzyme is present and ATP is actually split, which is coupling. B is tempting but wrong: enzymes don't change ΔG°'. C is wrong because a catalyst isn't used up, and ATP is consumed. D has no support in the data."},
 {q:"Why does the nonhydrolyzable ATP analog fail to drive AB formation?",
  choices:["A. It can't bind the enzyme","B. Its phosphate can't be transferred, so no energy is supplied to the reaction","C. It lowers the temperature of the reaction","D. ATP is a molecule found in all living cells"],
  a:"B. The energy comes from splitting the phosphate bond and moving the phosphate. If it can't be split, nothing pays for the uphill step. A could be true for some analogs, but the passage gives no evidence for it. D is the trap: it's a true statement, but it doesn't answer why the analog fails."},
 {q:"In the tube with ATP but no enzyme, what becomes of the energy released by ATP breakdown?",
  choices:["A. It is stored in A and B until the enzyme is added","B. It is released mainly as heat","C. It forms AB slowly","D. It converts ADP back into ATP"],
  a:"B. Without an enzyme to couple the reactions, ATP simply reacts with water and its free energy is lost as heat. A is a common misconception: energy can't be stored in molecules that never reacted. C is ruled out by the data."},
 {q:"Discrete question. Under the conditions of the passage, what is the approximate overall ΔG°' of the coupled reaction, using minus 30.5 kJ/mol for ATP hydrolysis?",
  choices:[],
  a:"About minus 10.5 kJ/mol. Add the two reactions: plus 20 plus minus 30.5 equals minus 10.5. The negative total means the coupled reaction runs forward under standard conditions."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how a cell can make an uphill reaction happen.",
 a:"Some reactions your cells need, like building proteins, would never go forward on their own because they need an energy input. The cell pairs each one with a reaction that gives off a lot of energy, usually splitting ATP. An enzyme holds both pieces together, so the energy from ATP is used directly, often by handing a phosphate onto one of the molecules. Since the two reactions are really one, the energy changes add up, and the total goes downhill. Cells can also pay with a stored gradient or by using up the product as fast as it forms."},
{p:"<b>Notice what we did.</b> We didn't stop at \"it's coupled to ATP.\" We asked how two molecules physically share energy, and the answer was a shared reaction inside one enzyme, with free energies that add."}
]};
