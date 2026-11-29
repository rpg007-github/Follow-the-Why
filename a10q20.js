window.LESSONS = window.LESSONS || {};
window.LESSONS.a10q20 = {
title: "Why does altitude make you breathe harder?",
blocks: [
{p:"Fly from Pensacola to Denver and walk up a flight of stairs, and you'll feel it: you're breathing harder than you should be. Climb higher in the mountains and you may get a headache and sleep poorly. Here's the puzzle. The air in the mountains is still about 21 percent oxygen, the same as at the beach. So why does your body act like it's short of oxygen? Let's reason it out, and you'll see how chemistry, physics and physiology all fit together."},

{h:"Fundamentals"},
{q:"If the air at altitude is still about 21 percent oxygen, what's actually different?",
 a:"There's less air. Atmospheric pressure falls as you go up, because there's less air stacked above you pressing down. The fraction of oxygen stays the same, but each breath at the same volume holds fewer oxygen molecules. What matters for your body isn't the percentage. It's how hard the oxygen is pushing, which is its partial pressure."},
{q:"What is partial pressure?",
 a:"The part of the total gas pressure contributed by one gas. Dalton's law from General Chemistry I says the total pressure is the sum of the partial pressures, and each gas's share equals its fraction times the total. At sea level, total pressure is about 760 mmHg, so oxygen's partial pressure is about 0.21 times 760, or around 160 mmHg. At higher altitude, the total is lower, so oxygen's partial pressure is lower too."},
{q:"Why does oxygen's partial pressure matter so much?",
 a:"Because gases move by diffusion from higher to lower partial pressure. Oxygen gets from the air in your lungs into your blood only because its partial pressure in the lung's air sacs, the alveoli, is higher than in the blood arriving there. Lower the partial pressure in the air and you shrink that difference, so less oxygen moves into the blood per breath."},
{q:"How does your body know it's short of oxygen?",
 a:"Sensors called peripheral chemoreceptors, mainly the carotid bodies in the neck where the carotid artery branches, detect a drop in the partial pressure of oxygen in arterial blood. They send signals to the breathing centers in the brainstem, which increase how fast and how deeply you breathe. That's the immediate reason you breathe harder at altitude."},
{q:"At sea level, what normally drives your breathing, if not oxygen?",
 a:"Mostly carbon dioxide. Central chemoreceptors in the brainstem respond to the acidity that carbon dioxide creates in the fluid around the brain. Even a small rise in carbon dioxide strongly increases breathing. Low oxygen only becomes a big driver when it falls quite a bit, which is exactly what happens at altitude."},

{p:"So at altitude, oxygen pushes less hard, sensors notice and you breathe more. But breathing more has consequences. Let's follow them."},

{h:"Connecting the courses"},
{q:"When you breathe harder at altitude, you blow off more carbon dioxide. What does that do to blood pH?",
 a:"It raises pH, making blood more basic. Carbon dioxide and water form carbonic acid, which releases protons. Blow off carbon dioxide and that reaction shifts back, using up protons, so pH rises. That's respiratory alkalosis. It's also a brake: the central chemoreceptors sense less carbon dioxide and push breathing back down, which partly cancels the low oxygen drive in the first days."},
{q:"Over a few days, the kidneys respond. What do they do, and why does breathing increase further?",
 a:"The kidneys excrete more bicarbonate, the base half of the blood buffer. That brings pH back toward normal. Once pH is corrected, the carbon dioxide brake on breathing eases, and the low oxygen signal can drive breathing higher. This is part of acclimatization. A drug called acetazolamide, which blocks carbonic anhydrase and makes the kidneys lose bicarbonate, speeds up this process and is used to help prevent altitude sickness."},
{q:"Hemoglobin's oxygen binding curve is S shaped. Why does that protect you at moderate altitude?",
 a:"The top of the curve is flat. Hemoglobin binds oxygen cooperatively: once one heme binds, the others bind more easily. So at high partial pressures, hemoglobin is nearly full, and even a fair drop in oxygen partial pressure lowers saturation only a little. At moderate altitude you stay on that flat top. Go high enough and you slide onto the steep part, where saturation falls quickly."},
{q:"What longer term changes help you adapt over weeks?",
 a:"The kidneys sense low oxygen and release erythropoietin, EPO, which tells the bone marrow to make more red blood cells. More red cells means more hemoglobin to carry oxygen. Red cells also make more 2,3 BPG, a molecule that shifts hemoglobin's curve to the right, so it releases oxygen more readily in tissues. These changes take days to weeks, which is why athletes sometimes train at altitude."},
{q:"Follow the electrons. Why does less oxygen in the tissues mean less ATP?",
 a:"In the mitochondria, electrons from food fall down the electron transport chain to oxygen, which catches them and becomes water. Energy in biology is electrons falling toward something that wants them more, and oxygen is the bottom of the hill. With less oxygen available, complex IV can't hand off electrons as fast, the chain slows and fewer protons are pumped, so less ATP is made. Cells lean more on glycolysis and make more lactate during hard effort."},

{h:"Predicting new cases"},
{q:"At high altitude, the arteries in the lungs constrict in response to low oxygen. Why could that cause trouble?",
 a:"In a healthy lung at sea level, this response is useful: it shunts blood away from poorly ventilated spots toward well ventilated ones. But at altitude, low oxygen is everywhere, so the lung arteries constrict broadly and pressure in them rises. High pressure in the lung capillaries can push fluid into the air sacs, a dangerous condition called high altitude pulmonary edema. Descending to lower altitude is the key treatment. A response that helps locally can hurt when it happens everywhere."},
{q:"Carbon monoxide poisoning also starves tissues of oxygen. Will the carotid bodies drive breathing as hard as they do at altitude?",
 a:"Often not much. Carbon monoxide binds hemoglobin tightly and blocks oxygen binding, so oxygen content falls. But the partial pressure of oxygen dissolved in arterial blood can stay normal, because the air you breathe still has normal oxygen. The carotid bodies mainly sense partial pressure, not content. So a person can be seriously starved of oxygen without breathing much harder. The common wrong answer is that any oxygen shortage triggers heavy breathing."},
{q:"Some populations who have lived at high altitude for many generations, such as Tibetans, have adapted differently from lowlanders who move there. Why might making more and more red blood cells not be the best strategy?",
 a:"More red cells make blood thicker, more viscous, which raises the resistance to flow and the workload on the heart. So past a point, extra red cells cost more than they help. Many Tibetan highlanders have hemoglobin levels closer to sea level values, and studies have tied this to variants in genes involved in sensing oxygen, one of which is called EPAS1. Natural selection found a different solution."},
{q:"Why would a person with lung disease feel the effects of altitude, or of a plane flight, more than a healthy person?",
 a:"A diseased lung already makes it hard to move oxygen into the blood, so their arterial oxygen may sit near the steep part of the hemoglobin curve even at sea level. Airplane cabins are pressurized to a level similar to a moderately high mountain town, so the oxygen partial pressure falls further. A drop that a healthy person barely notices can push them onto the steep part. That's why some people need extra oxygen to fly."},

{h:"MCAT level"},
{mcat:{passage:"A climber's arterial blood is sampled at sea level and after two days at high altitude. At altitude, arterial oxygen partial pressure is lower, arterial carbon dioxide partial pressure is lower, and blood pH is higher than at sea level. After three weeks at altitude, pH is back near normal, plasma bicarbonate is lower, and red blood cell count is higher. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why is arterial carbon dioxide lower after two days at altitude?",
  choices:["A. The climber is breathing faster and deeper, blowing off carbon dioxide","B. The body produces less carbon dioxide at altitude","C. The air at altitude contains no carbon dioxide","D. Hemoglobin carries more carbon dioxide"],
  a:"A. Increased breathing, driven by low oxygen, removes carbon dioxide faster than it's made. B is wrong because metabolism still produces carbon dioxide. C exaggerates."},
 {q:"What best explains the change in bicarbonate after three weeks?",
  choices:["A. The kidneys excreted bicarbonate to correct the alkalosis","B. The lungs exhaled bicarbonate","C. Red blood cells used up bicarbonate","D. The climber ate less salt"],
  a:"A. The kidneys compensate for respiratory alkalosis by losing base. B is wrong because bicarbonate isn't a gas and isn't exhaled. C is the trap: red blood cells do handle bicarbonate in carbon dioxide transport, which is true, but that doesn't explain a lasting drop in plasma bicarbonate."},
 {q:"Which hormone most likely accounts for the higher red blood cell count?",
  choices:["A. Erythropoietin from the kidney","B. Insulin from the pancreas","C. Aldosterone from the adrenal glands","D. Oxytocin from the pituitary"],
  a:"A. The kidney releases erythropoietin in response to low oxygen, and it stimulates red cell production in bone marrow. C is tempting because aldosterone also acts on the kidney, but it regulates sodium, not red cells."},
 {q:"Discrete question. At a high altitude, atmospheric pressure is 380 mmHg. Air entering the lungs is warmed and saturated with water vapor, which has a partial pressure of 47 mmHg. What is the partial pressure of oxygen in that humidified air?",
  choices:[],
  a:"About 70 mmHg. Water vapor takes up 47 mmHg of the total, so the dry gas pressure is 380 minus 47, or 333 mmHg. Oxygen is 21 percent of that, and 0.21 times 333 is about 70. At sea level, the same calculation gives 0.21 times 713, about 150 mmHg, so the climber starts with roughly half the oxygen push."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why altitude makes you breathe harder.",
 a:"High up, the air is still 21 percent oxygen, but there's less air overall, so oxygen pushes into your blood less hard. Sensors in your neck notice the lower oxygen in your blood and tell your brain to breathe faster and deeper. Breathing harder blows off carbon dioxide, which makes your blood slightly basic, and over a few days your kidneys fix that so you can breathe even more. Over weeks, your kidneys also release a hormone that makes more red blood cells. The whole point is to keep enough oxygen reaching your mitochondria to keep making ATP."},
{p:"<b>Notice what we did.</b> We stopped looking at the percentage and asked what actually drives oxygen into blood: its partial pressure. When a fact seems to contradict what you see, check whether you're measuring the right quantity."}
]};
