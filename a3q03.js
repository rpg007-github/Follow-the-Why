window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q03 = {
title: "Why don't you just eat ATP?",
blocks: [
{p:"Here's a question students ask me every semester, usually half joking. If ATP is the energy currency of the cell, why bother with all of glycolysis and the Krebs cycle? Why not just swallow ATP and skip the middleman? It's a great question, because answering it forces you to understand what ATP really is, how it's handled, and why the cell makes it on the spot."},

{h:"Fundamentals"},
{q:"What is ATP made of?",
 a:"Adenine, a nitrogen base, attached to ribose, a five carbon sugar, attached to a chain of three phosphate groups. If that sounds familiar from Biology I, it should. It's a nucleotide, the same kind of building block that goes into RNA. At the pH of a cell, those phosphates carry several negative charges."},
{q:"So what happens to ATP you swallow?",
 a:"It gets digested like any other food molecule. Enzymes in your gut strip off the phosphates and break the nucleotide into smaller pieces, and those pieces are what get absorbed. The common wrong answer is that it slips into your blood intact and gets delivered to your cells. Your gut is designed to take big molecules apart, and ATP is no exception."},
{q:"Suppose intact ATP did reach your blood. Could your cells take it in and use it?",
 a:"Not as fuel. Think about what a membrane is: a sheet with an oily, hydrophobic core. ATP is large and heavily charged, and charged molecules don't cross that oily layer on their own. Cells don't have transporters that import ATP from the blood to run on. Outside cells, ATP actually acts as a signal. Damaged cells release it, and receptors on nearby cells read it as a sign of injury."},
{q:"How much ATP would you need to eat, anyway?",
 a:"An enormous amount. Your body holds only a small amount of ATP at any moment, but it turns over roughly its own body weight in ATP every day. That's possible only because each ATP molecule is broken down to ADP and rebuilt over and over. You'd have to eat kilograms a day, and you'd still be paying for something your cells recycle for free."},
{q:"Is ATP the energy currency in every living thing?",
 a:"Yes. Bacteria, plants, fungi and you all use ATP. That's one of the strongest signs that all life shares a common ancestor. But every one of those organisms makes its own ATP inside its own cells. None of them gets its ATP by eating someone else's."},

{p:"Okay, so eating ATP fails on three counts: it's digested, it can't get into cells, and you'd need far too much. Now the deeper question. What makes ATP worth making at all?"},

{h:"Connecting the courses"},
{q:"Why does breaking off ATP's last phosphate release energy?",
 a:"General Chemistry gives you the tools. Those three phosphates are packed with negative charge, and like charges repel, so ATP is strained. After hydrolysis, the products are better stabilized: the free phosphate spreads its charge by resonance, and both products are surrounded more favorably by water. Two molecules from one also adds disorder. So the products are lower in free energy. Water always wins. You'll hear ATP's phosphate bonds called \"high energy bonds,\" but that's misleading, since breaking the bond itself costs energy. The release comes from how much more stable the products are."},
{q:"If ATP hydrolysis is downhill, why doesn't ATP fall apart in a test tube?",
 a:"Because downhill doesn't mean fast. There's an activation energy, a hill to climb first, so ATP is fairly stable in water at body temperature. It breaks down quickly only where an enzyme helps. That's a feature. A currency that spent itself would be useless. Because ATP waits for an enzyme, the cell decides where the energy goes."},
{q:"Why does the cell use ATP as its currency instead of glucose?",
 a:"Size of the packet. Fully burning one glucose can make about 30 ATP. Using glucose directly to power one small step would be like paying for a pack of gum with a hundred dollar bill when nobody can give change. ATP delivers an amount of energy that roughly matches one step of work, such as one cycle of a pump or adding one building block to a chain."},
{q:"How does ATP actually pay for an uphill reaction?",
 a:"Usually by handing over its phosphate. Adding phosphate to glucose is uphill by about 13.8 kJ per mole. ATP hydrolysis is downhill by about 30.5 kJ per mole. Hexokinase couples them: ATP transfers its phosphate straight to glucose, so the overall reaction is downhill by about 16.7 kJ per mole. The ΔG values add. ATP isn't burned off in the corner while the other reaction happens. The two are physically linked by the enzyme."},
{q:"Inside a living cell, ATP hydrolysis releases more than 30.5 kJ per mole. Why?",
 a:"Because 30.5 is the value under standard conditions, with everything at the same concentration. Cells keep ATP high and ADP and phosphate low, far from equilibrium. The farther a reaction is from equilibrium, the more it wants to go, so in cells the value is often closer to 50 kJ per mole. That's part of why the cell works so hard to keep regenerating ATP."},

{h:"Predicting new cases"},
{q:"Someone is poisoned with cyanide, which stops the mitochondria from making ATP. Would an ATP pill help?",
 a:"No. The problem is inside the cells, where ATP can't be made. Swallowed ATP would be digested, and even ATP injected into the blood couldn't enter the cells in useful amounts. The fix has to restore the cell's own ability to make ATP. Cyanide antidotes work mainly by pulling cyanide away so the chain can run again, not by supplying ATP."},
{q:"Creatine supplements are popular with athletes. Why might creatine reach muscle when ATP can't?",
 a:"Creatine is a small molecule that's absorbed from the gut and carried into muscle cells by a specific transporter. Inside, the cell attaches a phosphate to make creatine phosphate. During a sudden burst of effort, creatine phosphate hands its phosphate back to ADP, remaking ATP within seconds. So creatine isn't extra energy. It's a buffer that lets the cell rebuild ATP fast. The cell still makes the ATP itself."},
{q:"After death, muscles go stiff. That's rigor mortis. What does that tell you about ATP's job in muscle?",
 a:"Myosin heads grab actin and pull. To let go, each head has to bind a new ATP. After death, ATP runs out, so the heads stay locked onto actin and the muscle stiffens. Students usually think ATP is needed only to make muscles contract. It's also needed to make them relax. Over time the muscle proteins break down and the stiffness passes."},
{q:"A neuron runs short of ATP during a stroke. Which job fails first, and why does that matter?",
 a:"The ion pumps. A neuron spends a large share of its ATP keeping its sodium and potassium gradients. Without ATP, those gradients run down, the cell can't control its membrane potential, and sodium and water rush in, so the cell swells. This is why the brain is so vulnerable when blood flow stops. It stores very little fuel and depends on making ATP continuously."},

{h:"MCAT level"},
{mcat:{passage:"Cultured cells are placed in medium with no glucose and treated with oligomycin, a drug that blocks ATP synthase. Their ATP levels fall sharply. In one group, ATP is added to the medium. In a second group, glucose is added. After thirty minutes, ATP inside the cells of the first group has not recovered. ATP inside the cells of the second group has partly recovered. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why didn't ATP added to the medium restore ATP inside the cells?",
  choices:["A. ATP is large and charged, so it can't cross the plasma membrane","B. Oligomycin destroys ATP outside the cell","C. ATP outside the cell is converted to glucose","D. The cells were already dead"],
  a:"A. Charged molecules don't cross the oily core of the membrane on their own, and cells don't import ATP as fuel. B isn't supported: oligomycin blocks ATP synthase, an enzyme inside mitochondria. D can't be right, because the second group recovered under the same conditions."},
 {q:"Why did glucose partly restore ATP in the second group?",
  choices:["A. Glucose reactivates ATP synthase","B. Glycolysis makes ATP without ATP synthase","C. Glucose blocks oligomycin from binding","D. Glucose is a form of ATP"],
  a:"B. Glycolysis in the cytosol makes ATP by handing a phosphate directly from a sugar intermediate to ADP, so it doesn't need ATP synthase. It's partial recovery because glycolysis alone makes only a little ATP per glucose. A and C would predict full recovery, which isn't what happened."},
 {q:"Which statement best explains why cells make ATP inside instead of importing it?",
  choices:["A. ATP hydrolysis is exergonic","B. ATP is a nucleotide like those in RNA","C. Each ATP is recycled many times, so making it where it's spent is efficient","D. ATP contains ribose"],
  a:"C. A is the trap: it's true that ATP hydrolysis is downhill, but that doesn't explain why ATP is made inside cells. B and D are also true facts about ATP that don't answer the question. Only C addresses why local recycling makes sense."},
 {q:"Discrete question. An uphill reaction has ΔG°' of plus 14 kJ per mole. It's coupled to ATP hydrolysis, ΔG°' of minus 30.5 kJ per mole. What's the overall ΔG°', and will the coupled reaction tend to go forward?",
  choices:[],
  a:"Add them: plus 14 plus minus 30.5 equals minus 16.5 kJ per mole. Negative means downhill, so yes, the coupled reaction tends to go forward under standard conditions. Coupling works because free energy changes of linked reactions add."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why you can't just eat ATP for energy.",
 a:"ATP is a nucleotide, so your gut digests it into pieces like any other food. Even if it survived, it's too large and charged to get into your cells. And your body cycles through about its own weight in ATP every day, which works only because each molecule is rebuilt from ADP over and over. So the smart design is to ship fuel like glucose and fat to the cells and let each cell make its own ATP right where it spends it. ATP is a currency your cells print locally, not something you can buy."},
{p:"<b>Notice what we did.</b> We tested a tempting shortcut against what we already knew about digestion, membranes and recycling. When a shortcut seems obvious, ask which basic fact rules it out."}
]};
