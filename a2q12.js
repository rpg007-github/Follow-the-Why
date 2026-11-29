window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q12 = {
title: "Why does IV fluid have to match your blood?",
blocks: [
{p:"Picture a patient in the emergency room who needs fluid fast. Water is the thing they're short on, so why not just run plain sterile water into the vein? It's clean, it's cheap, and it's exactly what's missing. And yet no one does it, because it would destroy red blood cells by the billions. So what's wrong with plain water? The answer is one idea from Biology I that most students memorize and never really use: osmosis. Let's use it."},

{h:"Fundamentals"},
{q:"First, a reminder. What is osmosis?",
 a:"Osmosis is water moving across a membrane that lets water through but holds back dissolved particles. Water moves from the side with fewer dissolved particles to the side with more. A common wrong idea is that the particles move toward the water. They can't, because the membrane holds them back. Only water is free to move, so water does the moving."},
{q:"Why does water move toward the side with more dissolved particles? What's pushing it?",
 a:"Nothing is pushing it in the way a pump pushes. Water molecules bounce around randomly and cross the membrane in both directions. On the side with more particles, a bit less of the volume is free water, and many water molecules are busy clustering around the dissolved particles. So fewer water molecules cross out of that side than cross into it. The net flow goes toward the particles. It's downhill in free energy, which is why no ATP is needed."},
{q:"A red blood cell has no cell wall. What happens to it in plain water?",
 a:"The inside of the cell is full of dissolved salts and proteins, and plain water has almost none. So water rushes in. With no wall to resist, the cell swells until the membrane tears and the cell bursts. That's called hemolysis. The released hemoglobin and potassium can harm the kidneys and the heart. This is why plain water is never given straight into a vein."},
{q:"And in very salty water?",
 a:"Now the outside has more dissolved particles than the inside, so water leaves the cell. The red cell shrivels and gets spiky. That's called crenation. So the cell is safe only when the outside matches the inside. A solution that matches is called isotonic, one that has fewer particles than the cell is hypotonic, and one with more is hypertonic."},
{p:"So the real question isn't whether IV fluid contains water. It's whether the fluid has the same number of dissolved particles that can't cross the membrane as your blood does. Count the particles, not the grams."},

{q:"Does a bigger molecule pull more water than a small one?",
 a:"No. Osmosis counts particles, not size. One glucose molecule and one sodium ion each count as one particle. A single large protein counts as one too, which is why plasma proteins, for all their size, add only a little to the total particle count."},

{h:"Connecting the courses"},
{q:"Normal saline is 0.9 percent sodium chloride. Why does that particular number match blood, when blood contains far more than just salt?",
 a:"Because osmosis cares about how many particles there are, not what they are. In General Chemistry you learned that NaCl splits into two ions in water, Na+ and Cl minus. So 0.9 percent NaCl, about 0.15 moles per liter, gives about 0.3 moles of particles per liter. Your plasma has roughly the same total particle count, from sodium, chloride, bicarbonate, glucose and a little protein. Different ingredients, about the same count. The tempting wrong answer is that the fluid has to contain the same chemicals as blood. It only has to contain the same number of particles."},
{q:"What's the difference between osmolarity and tonicity?",
 a:"Osmolarity counts every dissolved particle. Tonicity counts only the particles that can't cross the membrane, because only those keep water from evening things out. Urea is a good example. It slips through cell membranes. Put a red cell in a urea solution with the same osmolarity as blood, and urea leaks in, water follows, and the cell still bursts. Same osmolarity, but hypotonic, because urea doesn't stay outside. Tonicity is what matters for the cell."},
{q:"Some IV bags contain 5 percent glucose in water. In the bag it's isotonic. Why do doctors treat it as if it were plain water once it's in the body?",
 a:"Because cells take up the glucose and burn it, breaking it down to carbon dioxide and water. Once the glucose is gone, what's left behind is water with no particles to hold it outside the cells. So it spreads into cells like free water. Tonicity isn't only about what's in the bag. It's about what stays outside the cell over time."},
{q:"A plant cell sits in fresh water all the time. Why doesn't it burst the way a red blood cell would?",
 a:"Water rushes in, just like in the red cell, but the plant has a rigid cell wall. As the cell swells, the wall pushes back, and that pressure balances the pull of water. The firm, swollen state is called turgor, and it's what keeps a watered plant standing upright. It's like a balloon inside a cardboard box. The analogy stops working in one way: the wall is not just a box, since the plant can loosen it to let the cell grow. A red cell has no wall, so its only safety is a matching outside."},

{q:"If a red cell starts to swell, why can't it just pump the water back out?",
 a:"Cells don't move water directly with pumps. They move ions, mostly potassium and chloride, and water follows by osmosis. That kind of volume control is slow and limited, so a red cell dropped into plain water can't keep up with the flood."},

{h:"Predicting new cases"},
{q:"Penicillin blocks bacteria from building their cell wall. Why does a bacterium with a weak wall die, even though penicillin doesn't poison anything inside it?",
 a:"A bacterium's inside is much more concentrated than its surroundings, so water is always trying to rush in. The wall is the only thing holding it back. Weaken the wall while the cell keeps growing, and water swells the cell until it bursts. Penicillin turns osmosis into the weapon. Human cells have no cell wall, which is part of why penicillin can target bacteria."},
{q:"A patient has a dangerously low blood sodium level, and their brain cells are swelling. Doctors may give a small amount of hypertonic saline, about 3 percent. Predict what it does.",
 a:"Low blood sodium makes the blood hypotonic compared with brain cells, so water moves into the brain cells and they swell. Brain swelling is dangerous because the skull doesn't expand. Hypertonic saline raises the particle count in the blood, so water moves back out of the brain cells. Doctors raise the sodium slowly, because raising it too fast in someone who has been low for a while can damage the protective coating around nerve fibers, a condition called osmotic demyelination."},
{q:"A freshwater protist like Paramecium has no cell wall. How does it survive?",
 a:"It pumps water back out. It has a contractile vacuole that collects the water flooding in and squirts it out of the cell. That costs energy, because the cell is working against the downhill flow. Same problem as the red cell, a different solution. Red cells avoid the problem by living in plasma that matches them, which your kidneys keep steady."},
{q:"Lactated Ringer's solution contains sodium, chloride, potassium, calcium and lactate. Why add lactate when the goal is just to replace fluid?",
 a:"The liver converts lactate to bicarbonate, which helps buffer acid in the blood. So the bag matches blood's particle count and also carries a source of base. It's a reminder that IV fluids are chosen for more than tonicity, but tonicity is the first thing that has to be right."},

{h:"MCAT level"},
{mcat:{passage:"Samples of human red blood cells are placed in four solutions at body temperature: solution 1 is 0.15 M NaCl, solution 2 is 0.30 M urea, solution 3 is 0.30 M sucrose, and solution 4 is distilled water. After 30 minutes, cells are examined under a microscope. Cells in solutions 1 and 3 keep their normal shape. Cells in solutions 2 and 4 have burst. Sucrose does not cross the red cell membrane, and urea crosses it readily. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why do cells burst in 0.30 M urea, even though its osmolarity is about the same as 0.15 M NaCl?",
  choices:["A. Urea damages the membrane directly","B. Urea crosses the membrane, so it adds no lasting pull on water, and the solution acts as hypotonic","C. Urea has a higher osmolarity than NaCl","D. Urea draws water out of the cell"],
  a:"B. Urea enters the cell, water follows it in, and the cell swells until it bursts. A is a guess the passage doesn't support. C is wrong: 0.30 M urea and 0.15 M NaCl both give about 0.3 moles of particles per liter. D describes a hypertonic solution, which would shrink the cells, not burst them."},
 {q:"Which statement best explains why 0.15 M NaCl and 0.30 M sucrose both keep cells normal?",
  choices:["A. Both contain the same number of molecules","B. Both have about the same number of particles that stay outside the cell as the cell's interior has","C. Sucrose and NaCl are both made of carbon","D. Both solutions are acidic"],
  a:"B. NaCl gives two ions per formula unit, so 0.15 M gives about 0.30 M particles, matching 0.30 M sucrose. Neither crosses the membrane, so both are isotonic. A is the trap: it sounds close, but 0.15 M NaCl contains half as many formula units as 0.30 M sucrose. It's the particle count after dissolving that matches. C is false for NaCl, and D is irrelevant."},
 {q:"A student concludes that cells burst in distilled water because water enters by osmosis. Which statement is true but doesn't explain why the cells burst rather than just swell?",
  choices:["A. Red blood cells lack a cell wall","B. Water crosses membranes through aquaporin channels","C. The cell interior has more particles than distilled water","D. The membrane can stretch only a small amount before tearing"],
  a:"B. Aquaporins are real and do speed water flow, but they explain how fast water enters, not why the cell bursts. A and D explain the bursting: with no wall and little room to stretch, swelling ends in rupture. C explains why water enters at all."},
 {q:"Discrete question. What is the approximate osmolarity of a 0.10 M CaCl<sub>2</sub> solution, assuming complete dissociation? Would it shrink or swell red blood cells?",
  choices:[],
  a:"CaCl<sub>2</sub> splits into one Ca2+ and two Cl minus, three particles. So 0.10 M times 3 gives 0.30 osmolar, about the same as plasma. Neither ion crosses the membrane quickly, so it would be close to isotonic, and cells would keep roughly their normal shape. The common mistake is to count CaCl<sub>2</sub> as two particles, like NaCl, which would make it look hypotonic."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why IV fluid has to match your blood.",
 a:"Water moves across cell membranes toward whichever side has more dissolved particles. Your red blood cells are full of dissolved stuff, and they have no wall to hold them in shape. If you put plain water in a vein, water floods into the cells and they burst, and if the fluid is too salty, water leaves and they shrivel. So IV fluid is made with the same number of dissolved particles as blood, like 0.9 percent salt, so water stays put. It's not about having the same ingredients, it's about having the same particle count."},
{p:"<b>Notice what we did.</b> We asked what the membrane lets through and what it holds back. Once you know which particles are stuck on each side, you can predict which way water will move in any cell, in any fluid."}
]};
