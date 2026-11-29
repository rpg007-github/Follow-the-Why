window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q19 = {
title: "How does breathing faster fix acid in your blood?",
blocks: [
{p:"A patient comes into the emergency room breathing deep and fast, even though their lungs are fine and they aren't short of oxygen. The problem is acid in their blood. Here's the puzzle: breathing moves gases, oxygen in and carbon dioxide out. Acid is H+, dissolved in the blood. How could moving air in and out of your lungs possibly change how much H+ is dissolved in your blood? The link is one equation, and it's worth understanding rather than memorizing."},

{h:"Fundamentals"},
{q:"Where does the carbon dioxide in your blood come from?",
 a:"From your cells burning fuel. In the Krebs cycle, the carbons from glucose, fat and amino acids are released as carbon dioxide. It diffuses out of the cells into the blood, travels to the lungs and is breathed out. You make a lot of it every minute."},
{q:"What happens when carbon dioxide dissolves in water?",
 a:"It combines with water to make carbonic acid, H<sub>2</sub>CO<sub>3</sub>. Carbonic acid then gives up a proton to become bicarbonate, HCO<sub>3</sub> minus. So the chain is: carbon dioxide plus water makes carbonic acid, which makes H+ plus bicarbonate. Every step can run in either direction. The key point is that carbon dioxide behaves as an acid in your blood, even though it doesn't carry a proton itself."},
{q:"Does this reaction move electrons? Is anything oxidized here?",
 a:"No. When hydrogen moves, count the electrons. Here the hydrogen leaves carbonic acid as a bare H+, with no electrons. The carbon in carbon dioxide and in bicarbonate is in the same oxidation state. This is acid base chemistry, not redox. The electrons from your food were already handed off earlier, in the electron transport chain. Students sometimes mix the two up because carbon dioxide shows up in both stories."},
{q:"So if you breathe out more carbon dioxide, what happens to the H+ in your blood?",
 a:"It goes down. Removing carbon dioxide pulls the whole chain backward: H+ joins bicarbonate to make carbonic acid, which splits into water and carbon dioxide, which leaves through the lungs. So every carbon dioxide you breathe out takes an H+ out of circulation, tied up in a water molecule. Breathing faster is a way of exhaling acid."},

{q:"How is most carbon dioxide carried in your blood?",
 a:"Mostly as bicarbonate dissolved in the plasma. Smaller amounts travel as dissolved carbon dioxide or bound to hemoglobin. So the gas you breathe out spent most of its trip through the body in its bicarbonate form."},

{h:"Connecting the courses"},
{q:"In General Chemistry this was called Le Chatelier's principle. How does it apply here?",
 a:"If you remove a product from a reaction at equilibrium, the reaction shifts to make more of it. Carbon dioxide is a product of the backward direction. When the lungs remove it, the equilibrium shifts to replace it, using up H+ and bicarbonate. Breathing slower does the opposite: carbon dioxide builds up, the equilibrium shifts forward, and more H+ is made. The lungs control the pH by controlling one product."},
{q:"This reaction happens on its own, but slowly. What speeds it up in your red blood cells?",
 a:"The enzyme carbonic anhydrase. Blood passes through the lungs in about a second, so without a fast enzyme there wouldn't be time to turn bicarbonate back into carbon dioxide. Remember that an enzyme speeds up both directions equally. In the tissues, where carbon dioxide is high, carbonic anhydrase helps make bicarbonate. In the lungs, where carbon dioxide is being removed, the same enzyme helps make carbon dioxide."},
{q:"How does your body know to breathe faster?",
 a:"Chemoreceptors, cells that sense chemicals. Ones in the brainstem respond mainly to carbon dioxide, which crosses into the fluid around the brain and lowers its pH there. Ones in the carotid arteries in your neck and in the aorta respond to H+, carbon dioxide and low oxygen in the blood. When acid rises, they tell the breathing center to breathe deeper and faster. That's why holding your breath gets so uncomfortable: the urge is driven mostly by rising carbon dioxide, not falling oxygen."},
{q:"Using Henderson Hasselbalch, pH equals 6.1 plus the log of bicarbonate divided by dissolved carbon dioxide. Which part do the lungs control, and which part do the kidneys control?",
 a:"The lungs control the bottom, the carbon dioxide. The kidneys control the top, the bicarbonate, by keeping or making it, or by letting it go in the urine. The lungs act within minutes. The kidneys take hours to days. So breathing is the fast fix and the kidneys are the slow, lasting fix. Two organs, two halves of one equation."},

{q:"Hemoglobin helps with acid too. How?",
 a:"Hemoglobin that has released its oxygen binds H+ more readily. So in the tissues, it soaks up some of the H+ made from carbon dioxide. In the lungs, as oxygen binds, hemoglobin releases those protons, and they help drive bicarbonate back into carbon dioxide to be breathed out. Oxygen delivery and acid handling are linked through the same protein."},

{h:"Predicting new cases"},
{q:"In diabetic ketoacidosis, the liver makes acidic ketone bodies. Predict the breathing pattern and the blood carbon dioxide.",
 a:"Deep, fast breathing, sometimes called Kussmaul breathing. The added acid uses up bicarbonate, and the pH falls. Chemoreceptors drive faster breathing, which blows off carbon dioxide, so blood carbon dioxide falls below normal. That's respiratory compensation for a metabolic acidosis. It helps, but it can't fully fix the problem. The real fix is treating the cause, with insulin and fluids."},
{q:"Someone panicking breathes much too fast. Predict their blood pH and why their fingers might tingle.",
 a:"Breathing too fast removes too much carbon dioxide, so H+ falls and pH rises. That's respiratory alkalosis. In alkaline blood, the protein albumin gives up protons and binds more calcium, so the free calcium that nerves depend on drops. Low free calcium makes nerves fire too easily, which causes tingling and sometimes muscle cramps. The total calcium hasn't changed, only how much is free."},
{q:"An opioid overdose slows breathing dramatically. Predict the blood carbon dioxide and pH.",
 a:"Carbon dioxide builds up, because it isn't being breathed out fast enough. The equilibrium shifts toward making carbonic acid and H+, so pH falls. That's respiratory acidosis. The tempting wrong answer is that the main problem is only low oxygen. Low oxygen is dangerous, but the acid buildup happens alongside it."},
{q:"A person with long standing lung disease, such as severe COPD, retains carbon dioxide for months. Their pH is close to normal anyway. How?",
 a:"The kidneys have had time to compensate. They keep more bicarbonate, raising the top of the Henderson Hasselbalch ratio to match the higher carbon dioxide on the bottom. The ratio gets closer to normal, so pH gets closer to normal, even though both numbers are high. When one organ can't fix the ratio, the other moves the opposite half to rebalance it."},

{h:"MCAT level"},
{mcat:{passage:"Three patients arrive at a clinic. Patient 1 has a low blood pH, low bicarbonate and low carbon dioxide. Patient 2 has a low blood pH, high carbon dioxide and normal bicarbonate. Patient 3 has a high blood pH and low carbon dioxide. Normal arterial values are a pH near 7.4, bicarbonate near 24 millimoles per liter and carbon dioxide near 40 millimeters of mercury. This is a teaching passage, and the values describe expected directions, not real data.",
 qs:[
 {q:"Which patient most likely has a metabolic acidosis with respiratory compensation?",
  choices:["A. Patient 1","B. Patient 2","C. Patient 3","D. None of them"],
  a:"A. Low pH with low bicarbonate means acid has used up the base, a metabolic problem. The low carbon dioxide shows the lungs are blowing off acid to compensate. B describes a respiratory acidosis, since the carbon dioxide is high. C has a high pH, so it isn't an acidosis at all."},
 {q:"Which patient's condition is most consistent with an opioid overdose?",
  choices:["A. Patient 1","B. Patient 2","C. Patient 3","D. Patients 1 and 3"],
  a:"B. Slow breathing retains carbon dioxide and lowers pH. The normal bicarbonate suggests the problem is recent, so the kidneys haven't had time to respond. D is wrong because both of those patients have low carbon dioxide, the opposite of what slow breathing does."},
 {q:"A student explains Patient 3's high pH by saying that oxygen is a base. Which statement is true but doesn't explain Patient 3's results?",
  choices:["A. Breathing faster brings in more oxygen","B. Removing carbon dioxide shifts the equilibrium away from carbonic acid","C. Lower carbon dioxide means less H+ is produced","D. Patient 3 may be breathing too fast"],
  a:"A. Breathing faster does bring in more oxygen, but oxygen isn't part of the acid base equation and doesn't lower H+. The pH rises because carbon dioxide is removed, as B, C and D describe. This is the trap of picking a true fact that's nearby but not the cause."},
 {q:"Discrete question. Using pH equals 6.1 plus the log of bicarbonate divided by 0.03 times the carbon dioxide pressure, calculate the pH when bicarbonate is 24 and carbon dioxide is 40.",
  choices:[],
  a:"About 7.4. Multiply 0.03 by 40 to get 1.2, the dissolved carbon dioxide in millimoles per liter. Then 24 divided by 1.2 is 20. The log of 20 is about 1.3, and 6.1 plus 1.3 is 7.4. The 0.03 converts a gas pressure into a dissolved concentration. Leaving it out is the most common mistake."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how breathing faster fixes acid in your blood.",
 a:"In your blood, carbon dioxide and water are linked to acid: carbon dioxide plus water makes carbonic acid, which releases a hydrogen ion. That reaction can run either way. When you breathe faster, you blow off more carbon dioxide, so the reaction runs backward and uses up hydrogen ions. Less hydrogen ion means less acid, so your pH goes back up. Your lungs do this within minutes, while your kidneys take longer to fix the bicarbonate side."},
{p:"<b>Notice what we did.</b> We found the one reaction that connects a gas to an acid, and then asked what happens when you remove one of its products. When two systems seem unrelated, look for the shared molecule."}
]};
