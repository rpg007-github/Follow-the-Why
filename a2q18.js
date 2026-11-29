window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q18 = {
title: "What is a buffer, and how does it work?",
blocks: [
{p:"Every minute, your cells dump acid into your blood: carbon dioxide from burning fuel, lactate from working muscle, and more. Yet your blood pH barely moves from 7.4. Drop the same amount of acid into a glass of pure water and the pH would crash. So what's in your blood that water doesn't have? A buffer. Most students can recite that a buffer \"resists changes in pH.\" Let's figure out how a solution could possibly do that."},

{h:"Fundamentals"},
{q:"Why does pure water have no protection against added acid?",
 a:"Because there's nothing in it to grab the extra H+. Add a little hydrochloric acid to water and every H+ you add stays free in solution. Pure water has only about 1 times 10 to the minus 7 moles per liter of H+ to begin with, so even a tiny addition changes the pH by several units."},
{q:"So what would you need in the solution to soak up added H+?",
 a:"Something that grabs H+: a base. And to soak up added OH minus, you need something that can give up H+: an acid. A buffer is a mixture of a weak acid and its conjugate base, the form left after the acid gives up its proton. The base form catches added H+. The acid form neutralizes added OH minus by handing it a proton, making water."},
{q:"Why a weak acid? Why not a strong acid and its base?",
 a:"A strong acid gives up its proton almost completely, so its conjugate base hardly wants a proton back. If you add H+, that base won't catch it. A weak acid is on the fence: its acid form and base form both exist in real amounts and trade protons back and forth. That's what lets the mixture respond in either direction. The trap is thinking a buffer works by being strongly acidic or strongly basic. It works by being balanced."},
{q:"When you add acid to a buffer, does the pH change at all?",
 a:"Yes, a little. The added H+ turns some of the base form into the acid form. The ratio of base to acid shifts, and so the pH drops slightly. A buffer doesn't stop pH change. It makes the change much smaller than it would be in water. Students often think buffered pH is perfectly fixed. It isn't."},

{q:"Is a buffer the same as a neutral solution?",
 a:"No. A buffer holds the pH near its own pKa, which can be acidic, neutral or basic. An acetate buffer holds pH near 4.76. And pure water is neutral but has almost no buffering at all. Buffered and neutral are two different ideas."},

{h:"Connecting the courses"},
{q:"Use the Henderson Hasselbalch equation from General Chemistry: pH equals pKa plus the log of base divided by acid. Why does a buffer work best when pH equals its pKa?",
 a:"At the pKa, base and acid are equal, so the ratio is 1 and the log is zero. Add some acid and the ratio moves a little, say from 1 to 0.8. The log changes only slightly, so the pH barely moves. Now imagine a buffer that's mostly acid form, with a ratio of 0.01. There's very little base left to catch added H+, and once it's used up, the pH crashes. So a buffer works well within about one pH unit of its pKa, where there's plenty of both forms."},
{q:"What's the difference between a buffer's pH and its capacity?",
 a:"The pH depends on the ratio of base to acid. The capacity, meaning how much acid or base it can absorb, depends on how much buffer is actually there. A 1 molar buffer and a 0.01 molar buffer with the same ratio have the same pH, but the stronger one can absorb a hundred times more acid before it gives out. In the lab, using a buffer that's too dilute is a common reason an experiment drifts."},
{q:"Inside cells, phosphate is an important buffer. Its relevant pKa is about 7.2. Why is phosphate a good fit for the cytoplasm?",
 a:"The cytoplasm is near pH 7.2, right at phosphate's pKa, so both forms are present in good amounts. Proteins also buffer, because their ionizable side chains, especially histidine with a pKa near 6, can catch and release protons. Hemoglobin is a big buffer inside red blood cells. The cell uses whatever groups happen to have the right pKa."},
{q:"Your blood's main buffer is bicarbonate and carbonic acid, with a pKa of about 6.1. That's more than a full unit below 7.4. Shouldn't that make it a poor buffer?",
 a:"In a closed container, yes. At pH 7.4, there's about 20 times more bicarbonate than carbonic acid, so the acid side is small. But your blood isn't a closed container. Think of a thermos: a closed system keeps everything in. Your body is more like an open pot. Carbonic acid turns into carbon dioxide, which your lungs breathe out, and your kidneys can make or remove bicarbonate. The pot picture stops working in one way: an open pot just leaks, while your body controls how fast carbon dioxide and bicarbonate leave. So the body can reset the ratio almost as fast as acid is added. That's what makes a mediocre buffer on paper into an excellent one in life."},

{q:"In a General Chemistry titration of a weak acid, the curve is nearly flat in the middle. Why?",
 a:"Near the pKa, the base you add mostly turns acid form into base form instead of staying as free OH minus, so the pH changes slowly. That flat region is the buffer zone. Near either end of the curve, one form is almost gone, so there's little left to absorb the change, and the curve gets steep."},

{h:"Predicting new cases"},
{q:"A researcher prepares a Tris buffer at pH 8 at room temperature and then uses it at 4 degrees Celsius in a cold room. Tris's pKa rises as temperature drops. Predict what happens to the pH.",
 a:"The pH rises. If the pKa goes up and the ratio of base to acid stays the same, then the pH goes up too, because pH equals pKa plus the log of the ratio. Tris is well known for shifting with temperature, which is why careful researchers adjust its pH at the temperature they'll use it. Small details like this can quietly ruin an enzyme experiment."},
{q:"During intense exercise, muscles release lactate and H+ into the blood. Predict what happens to the bicarbonate level.",
 a:"It falls. Bicarbonate catches the added H+ and becomes carbonic acid, which carbonic anhydrase helps turn into carbon dioxide and water. So bicarbonate gets used up while carbon dioxide rises, and you breathe harder to get rid of it. Measuring a low bicarbonate level in the blood is one clue doctors use to spot this kind of acid buildup, called metabolic acidosis."},
{q:"You make a buffer from acetic acid, pKa 4.76, and try to use it for an enzyme that works at pH 7.4. What goes wrong?",
 a:"At pH 7.4, acetic acid is more than 2.5 units above its pKa, so almost all of it is in the base form, acetate. There's very little acid form left to handle added base, so the pH shoots up. Added acid does get caught by acetate, but because the acid form starts near zero, each bit of acid changes the ratio a lot, and the pH falls fast toward the acetate buffer's own range near 4.76. Either way, the pH swings widely around 7.4. Choose a buffer whose pKa is close to the pH you need."},
{q:"Is a buffer system the same in a bacterium as in you?",
 a:"The chemistry is the same, but the setting differs. A bacterium can't breathe out carbon dioxide through lungs. Instead, it uses its own buffers, such as phosphate and proteins, and it pumps protons across its membrane to control internal pH. Many bacteria keep their inside near neutral even when the outside is quite acidic. The rule is universal: any living cell has to control its pH, because its proteins depend on it."},

{h:"MCAT level"},
{mcat:{passage:"Two solutions are prepared. Solution 1 is 0.10 M acetic acid and 0.10 M sodium acetate. Solution 2 is 0.010 M acetic acid and 0.010 M sodium acetate. The pKa of acetic acid is 4.76. Equal small amounts of hydrochloric acid are added to each, and the pH is measured before and after. Solution 1 changes by about 0.1 pH unit. Solution 2 changes by more than 1 pH unit. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What were the starting pH values of the two solutions?",
  choices:["A. Both about 4.76","B. Solution 1 lower than Solution 2","C. Solution 1 higher than Solution 2","D. Both 7.0"],
  a:"A. In each, acid and base form are equal, so the log term is zero and pH equals pKa. B and C confuse concentration with ratio: a more concentrated buffer isn't more acidic if the ratio is the same. D treats the solution like pure water."},
 {q:"Why did Solution 2 change pH so much more?",
  choices:["A. It had a different pKa","B. It had less base form available, so the added H+ used up most of it","C. Acetate can't catch protons","D. Solution 2 started at a higher pH"],
  a:"B. Capacity depends on how much buffer is present. Solution 2 had one tenth the acetate, so the same added acid shifted the ratio far more. A is wrong, since pKa is a property of acetic acid, not of its concentration. D contradicts the first question."},
 {q:"Which statement is true but doesn't explain the difference between the two solutions?",
  choices:["A. Acetic acid is a weak acid","B. Solution 1 contains ten times more acetate","C. The ratio of acetate to acetic acid shifted more in Solution 2","D. Buffer capacity increases with buffer concentration"],
  a:"A. Acetic acid is weak in both solutions, so this fact is the same on both sides and can't explain why they differ. B, C and D each point to the difference in concentration that caused the difference in behavior."},
 {q:"Discrete question. A buffer has a pKa of 7.0. You want a pH of 7.3. What ratio of base form to acid form do you need?",
  choices:[],
  a:"About 2 to 1. pH minus pKa is 0.3, so the log of the ratio must be 0.3. The number whose log is 0.3 is about 2. A common mistake is to write a ratio of 0.3 to 1, which forgets to undo the log."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, what a buffer is and how it works.",
 a:"A buffer is a mix of a weak acid and the form of it that has already given up its proton. If you add acid, the second form grabs the extra protons, and if you add base, the first form hands protons over to neutralize it. Because both forms are there, the solution can respond in either direction, so the pH changes only a little. It works best when the two forms are in roughly equal amounts, and the more buffer you have, the more acid it can absorb. Your blood uses bicarbonate this way, and your lungs and kidneys keep refilling it."},
{p:"<b>Notice what we did.</b> We asked what would have to be in the solution to catch a proton, and then to give one up. Designing the thing yourself, before reading the definition, is often the fastest way to understand it."}
]};
