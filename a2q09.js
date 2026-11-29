window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q09 = {
title: "Why does counting dissolved particles matter to a cell?",
blocks: [
{p:"Here's something odd. Dissolve one mole of glucose in a liter of water, and separately dissolve one mole of table salt. Both are 1 M. But the salt solution pulls water across a membrane about twice as hard. How can two solutions at the same molarity behave so differently? Because for water, it isn't the kind of particle that matters. It's the number of particles. Let's see why a cell keeps count, and what happens when the count is off."},

{h:"Fundamentals"},
{q:"When NaCl dissolves in water, how many particles does each unit make? What about glucose?",
 a:"NaCl comes apart into two ions, one sodium ion, Na<sup>+</sup>, and one chloride ion, so each unit gives two particles. Glucose dissolves as whole molecules and doesn't come apart, so each gives one particle. CaCl<sub>2</sub> gives three: one calcium and two chlorides. You learned in General Chemistry I that ionic compounds separate into ions in water, and that's what matters here."},
{q:"What is osmolarity, in plain words?",
 a:"It's the total concentration of dissolved particles, counting every particle regardless of what kind it is. You get it by multiplying molarity by the number of particles each unit makes. So 1 M glucose is about 1 osmolar, and 1 M NaCl is about 2 osmolar. Real salt solutions come in a little under that, because some ions pair up, but the idea holds. Human blood is about 290 milliosmolar."},
{q:"What is osmosis, and which way does water move?",
 a:"Osmosis is water moving across a membrane that lets water through but blocks the dissolved particles. Water moves from the side with fewer dissolved particles to the side with more. One way to see it: the side with more particles has a lower concentration of free water, so water moves toward it. The common wrong answer is that particles move to even things out. In osmosis, the particles can't cross. Only water moves."},
{q:"Why doesn't the identity of the particle matter for osmosis?",
 a:"Because water is responding to how diluted it is, not to chemistry with any one particle. A sodium ion, a glucose molecule and a urea molecule each take up a spot among the water molecules and hold water around them. That's why properties that depend only on the number of particles have their own name, colligative properties. Freezing point lowering and boiling point raising are colligative too."},

{q:"Which has more particles: 1 liter of 0.1 M glucose or 1 liter of 0.1 M NaCl?",
 a:"The NaCl, about twice as many. Both have 0.1 mole of solute units, but each NaCl splits into two ions while glucose stays as one molecule. So the NaCl is about 0.2 osmolar and the glucose 0.1 osmolar."},

{p:"So here's the idea for the cell. A cell is a bag of water and particles, sitting in a fluid that's also water and particles. If the counts on the two sides don't match, water moves. Water always wins."},

{h:"Connecting the courses"},
{q:"Osmotic pressure is given by π equals iMRT. What does each part mean, and why is it on the MCAT?",
 a:"General Chemistry II. π is osmotic pressure, the pressure needed to stop water from flowing in. i is the number of particles each unit makes, called the van 't Hoff factor. M is molarity, R is the gas constant, and T is temperature in kelvins. Notice i times M is just osmolarity. So the formula says the same thing we've been saying: more particles, more pull on water. It looks like the ideal gas law because dissolved particles behave somewhat like a gas of particles pushing on the membrane."},
{q:"Why is 0.9 percent saline used for IV fluids?",
 a:"Its particle count is close to that of blood plasma, so it doesn't make red blood cells shrink or swell much. Fluid with about the same effective particle concentration as the cell is called isotonic. Plain water would be hypotonic, with too few particles, and cells would swell. Very salty fluid would be hypertonic, and cells would shrink. Matching particle counts keeps water still."},
{q:"Osmolarity and tonicity sound alike. What's the difference?",
 a:"Osmolarity counts all the particles. Tonicity counts only the particles that can't cross the cell membrane, because those are the ones that hold water on their side. Urea crosses membranes fairly easily. So a urea solution can have the same osmolarity as blood but still let water rush into cells, because the urea follows the water in and doesn't hold it outside. Particles that can't cross set tonicity. That distinction is a favorite on exams like the MCAT."},
{q:"Why does salt on an icy road melt the ice?",
 a:"Dissolved particles lower the freezing point of water, a colligative property. Salt makes a lot of particles, so the water stays liquid at a lower temperature. Calcium chloride works even better per mole because it makes three particles instead of two. It's the same count that matters to your cells, showing up on a road."},

{q:"Why do your kidneys care so much about sodium?",
 a:"Sodium is the main particle in the fluid outside your cells, so it sets most of that fluid's particle count. Where sodium goes, water follows. By deciding how much sodium to keep or excrete, the kidneys control how much water stays in your blood, which is tied to blood pressure. That's part of why a high salt diet can raise blood pressure in many people."},

{h:"Predicting new cases"},
{q:"In uncontrolled diabetes, blood glucose is so high that glucose spills into the urine. Predict what happens to urine volume, and why.",
 a:"It rises. Glucose in the kidney tubules is a dissolved particle that the kidney can't fully reclaim when there's too much of it, so it holds water in the tubule by osmosis. More water leaves as urine. That's why frequent urination and thirst are classic signs of high blood sugar. It's called osmotic diuresis, extra urine driven by extra particles."},
{q:"Doctors sometimes give mannitol, a sugar alcohol that doesn't easily cross into brain cells, to reduce brain swelling. How could that work?",
 a:"Mannitol raises the particle count in the blood, and it stays outside the cells. That makes the blood hypertonic compared with swollen brain tissue, so water moves out of the brain into the blood and is later removed by the kidneys. The particle can't cross, so it pulls water toward itself. This is a medical treatment decided by doctors, not something anyone should try on their own."},
{q:"A freshwater fish lives in water with very few particles. A saltwater fish lives in water with more particles than its blood. Predict each fish's problem.",
 a:"The freshwater fish has more particles inside than outside, so water keeps flowing in and salt tends to leak out. It makes lots of dilute urine and takes up salt through its gills. The saltwater fish has fewer particles inside than the sea, so it keeps losing water. It drinks seawater and pumps extra salt out through its gills. Same rule, opposite problems."},
{q:"Is particle counting a problem for a bacterium living in pure pond water?",
 a:"Yes, but it has a defense. Its inside is far more crowded with particles than the pond, so water rushes in. A bacterium has a cell wall, a rigid mesh outside its membrane, which pushes back and keeps the cell from bursting. That's why antibiotics like penicillin, which block cell wall building, can make bacteria burst. Our cells have no wall, so we rely on keeping our body fluids balanced."},

{h:"MCAT level"},
{mcat:{passage:"Red blood cells, which have an internal effective particle concentration of about 300 milliosmolar, are placed into four solutions: 150 mM NaCl, 300 mM glucose, 300 mM urea and 150 mM CaCl<sub>2</sub>. Glucose crosses red cell membranes slowly through transporters, and for this question assume it acts as a nonpenetrating particle over a short time. Urea crosses the membrane readily. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which solution is about isotonic to the red blood cells over a short time?",
  choices:["A. 150 mM NaCl only","B. 300 mM glucose only","C. Both 150 mM NaCl and 300 mM glucose","D. 300 mM urea"],
  a:"C. 150 mM NaCl gives about 300 milliosmolar because each unit makes two particles. 300 mM glucose gives about 300 milliosmolar of particles that don't cross quickly. D is the trap: 300 mM urea has the right osmolarity, but urea crosses the membrane, so it doesn't hold water outside."},
 {q:"What happens to the cells in 300 mM urea?",
  choices:["A. They shrink and stay shrunken","B. They stay the same size","C. Urea enters, water follows, and the cells swell and may burst","D. Urea leaves the cells"],
  a:"C. Urea moves into the cells down its concentration gradient. That raises the particle count inside, and water follows by osmosis. There are no nonpenetrating particles outside to balance the cell's contents, so the cells swell and many burst. B is tempting because the osmolarity matches, but tonicity is what matters."},
 {q:"What happens to cells placed in 150 mM CaCl<sub>2</sub>, and why?",
  choices:["A. They swell, because calcium enters the cells","B. They shrink, because the solution has about 450 milliosmolar of particles that stay outside","C. Nothing, because it's 150 mM like the NaCl","D. They shrink, because calcium is a larger ion"],
  a:"B. Each CaCl<sub>2</sub> gives three particles, so 150 mM makes about 450 milliosmolar outside, more than the cell's 300. Water leaves the cells and they shrink. C is the trap of reading molarity instead of counting particles. D mentions a real difference between ions but it doesn't answer the question: size isn't what drives osmosis here."},
 {q:"Discrete question. What is the osmolarity of a solution containing 100 mM NaCl and 50 mM glucose, assuming full separation of the salt?",
  choices:[],
  a:"NaCl gives two particles each, so 100 mM NaCl contributes 200 milliosmolar. Glucose gives one, so 50 mM contributes 50 milliosmolar. The total is 250 milliosmolar. Count each kind of particle, then add."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why a cell cares how many particles are dissolved around it.",
 a:"Water moves across a cell membrane toward whichever side has more dissolved particles. It doesn't care what the particles are, only how many, so salt counts double because it splits into two ions. If the fluid outside a cell has fewer particles than the inside, water rushes in and the cell swells. If it has more, water leaves and the cell shrinks. That's why IV fluids are matched to blood and why high blood sugar makes you lose so much water in your urine."},
{p:"<b>Notice what we did.</b> We asked what water actually responds to, and the answer was a count, not a chemical. When two things look the same on paper but act differently, look for what's really being counted."}
]};
