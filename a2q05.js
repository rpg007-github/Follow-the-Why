window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q05 = {
title: "Why does sweating cool you down?",
blocks: [
{p:"On a hot day you sweat, and you feel cooler. Everyone knows that. But ask why and most people say \"because the sweat is cool\" or \"because it's wet.\" Neither is right. Sweat comes out at body temperature, and if it just drips off you, it barely helps at all. So what's actually carrying the heat away? The answer is in how water molecules escape into the air, and it explains why humid days feel so miserable."},

{h:"Fundamentals"},
{q:"Your body makes heat all the time. Where does that heat come from?",
 a:"From metabolism. When your cells break down food, they catch some of the energy as ATP, but much of it is released as heat. No energy conversion is perfectly efficient, and that's a law of thermodynamics from General Chemistry. When you exercise, you burn fuel faster, so you make more heat. That heat has to go somewhere, or your body temperature climbs."},
{q:"What does evaporation mean at the level of molecules?",
 a:"Water molecules at the surface of a liquid are constantly moving, some faster and some slower. A molecule that is moving fast enough can break free from its neighbors' hydrogen bonds and fly off into the air as vapor. That's evaporation. It happens below the boiling point, all the time, from any wet surface."},
{q:"So which molecules leave first, the fast ones or the slow ones? And what does that do to the ones left behind?",
 a:"The fast ones leave, because only they have enough energy to break free. Temperature is the average motion of the molecules. When the fastest ones leave, the average of the ones left behind goes down, so the liquid cools. It's like removing the tallest people from a room: the average height drops. That's the core of it. Evaporation carries away the most energetic molecules."},
{q:"Why does it take so much heat to evaporate water compared with other liquids?",
 a:"Each escaping molecule has to break its hydrogen bonds to the molecules around it. Water makes a lot of hydrogen bonds, so it takes a lot of energy to free each molecule. That energy is called the heat of vaporization, and water's is unusually high. Near body temperature it's about 2,400 joules for every gram that evaporates. So a little sweat evaporating removes a lot of heat."},

{q:"If sweat comes out at body temperature, why does a wet shirt in a breeze feel cold?",
 a:"Because water is evaporating from it quickly, and the heat for that comes from the shirt and your skin underneath. The water was never cold to begin with. It gets cold by losing its fastest molecules."},

{p:"Okay, so the key is this: sweat doesn't cool you by being on your skin. It cools you by leaving. The heat that pulls each molecule free comes from your skin."},

{h:"Connecting the courses"},
{q:"In General Chemistry II terms, is evaporation endothermic or exothermic? Then why does it happen on its own?",
 a:"Endothermic. It absorbs heat, so the enthalpy change, ΔH, is positive. It still happens because entropy increases a lot: molecules go from a crowded liquid to a spread out gas. Gibbs free energy is ΔG equals ΔH minus TΔS. At body temperature, the TΔS term can be big enough to make ΔG negative, especially when the air is dry. So evaporation is a downhill process that pulls heat from its surroundings, your skin."},
{q:"Why does a humid day feel hotter than a dry day at the same temperature?",
 a:"In humid air, there are already a lot of water molecules in the air, so water molecules return to your skin almost as fast as they leave. The net evaporation slows down. Your sweat stays on your skin or drips off instead of evaporating, and it carries away much less heat. You sweat more but cool less. Dripping sweat is mostly wasted water."},
{q:"How does your body control sweating? Where's the sensor?",
 a:"Biology II. The hypothalamus in the brain acts like a thermostat. It senses blood temperature and receives signals from temperature sensors in the skin. When you're too warm, it sends nerve signals to sweat glands to secrete sweat and widens blood vessels in the skin so more warm blood flows near the surface. That's negative feedback: the response pushes temperature back toward the set point."},
{q:"Sweat starts as fluid from the blood. Why is sweat less salty than blood?",
 a:"As sweat moves up the duct of the gland, cells lining the duct pull sodium and chloride back out of it before it reaches the skin. So the body saves salt while still losing water. In cystic fibrosis, a chloride channel called CFTR doesn't work properly, so the duct can't reclaim chloride well and sweat becomes very salty. That's the basis of the sweat chloride test used to help diagnose cystic fibrosis."},

{q:"Why does steam at 100 °C burn worse than water at 100 °C?",
 a:"When steam lands on your skin and condenses back to liquid, it releases the same large heat of vaporization it took to make it. That heat goes into your skin, on top of the heat from the hot water itself. Evaporation removes heat, and condensation delivers it. It's the same process run backward."},

{h:"Predicting new cases"},
{q:"A runner finishes a long race on a hot, humid day, feels confused and has stopped sweating. Predict what's going on.",
 a:"This is a medical emergency called heat stroke. Heat built up faster than the body could lose it, partly because humid air slowed evaporation. Heavy sweating also lost a lot of water, so blood volume dropped, and the body may cut back on sweating and skin blood flow to protect blood pressure. With no way to dump heat, core temperature rises fast. High temperature disrupts proteins, including enzymes in the brain, which is why confusion appears. It needs emergency care right away."},
{q:"A dog has very few sweat glands. How does it cool itself, and why does that use the same physics?",
 a:"It pants. Fast breathing moves air across the moist surfaces of the tongue, mouth and airways, and water evaporates from those surfaces. Each gram of water that evaporates still carries away heat. Different surface, same principle. Fanning yourself works the same way: moving air carries away the humid air next to your skin, so evaporation keeps going."},
{q:"Why does rubbing alcohol on your skin feel colder than water at the same temperature?",
 a:"Rubbing alcohol evaporates faster than water at skin temperature, because its molecules hold each other less tightly, with fewer hydrogen bonds per molecule. Faster evaporation pulls heat out of your skin quickly, so it feels cold right away. But per gram, water carries away more heat because breaking water's hydrogen bonds costs more. So alcohol feels colder fast, and water does more cooling per gram."},
{q:"Do plants use evaporation to cool off too?",
 a:"Yes. Water evaporates from leaves through small pores called stomata, which is called transpiration. Each gram that evaporates carries away heat, so leaves in the sun stay cooler than they otherwise would. It also pulls water up from the roots. The trade off is water loss, so in a drought a plant may close its stomata to save water and lose some of that cooling."},

{h:"MCAT level"},
{mcat:{passage:"Volunteers exercise at the same workload in two rooms with the same air temperature. Room 1 has dry air. Room 2 has very humid air. In Room 2, volunteers produce more sweat, but more of it drips off unevaporated, and their core temperature rises faster than in Room 1. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Why does core temperature rise faster in Room 2 despite more sweating?",
  choices:["A. Humid air is warmer","B. Less sweat evaporates, so less heat is removed","C. Sweat in humid air has a lower heat of vaporization","D. The volunteers made more metabolic heat in Room 2"],
  a:"B. Cooling comes from evaporation, and humid air slows net evaporation. Dripping sweat removes little heat. A is wrong because the passage says the air temperature is the same. C is wrong because the heat of vaporization of water doesn't depend on the room. D is tempting, but the workload was the same, so metabolic heat should be about the same."},
 {q:"Which statement best explains why evaporation removes heat from the skin?",
  choices:["A. Water is a liquid at body temperature","B. The fastest moving molecules escape, lowering the average energy of those left","C. Sweat contains salt","D. Sweat glands are controlled by the hypothalamus"],
  a:"B. Temperature is average molecular motion, and evaporation removes the most energetic molecules. A, C and D are all true, but none of them answers the question about how heat is removed. D is a classic trap: it explains when sweating happens, not why sweating cools."},
 {q:"In Room 2, which change would most improve cooling for the volunteers?",
  choices:["A. A fan moving air over their skin","B. Drinking cold water only at the end","C. Raising the room temperature","D. Adding salt to their drinking water"],
  a:"A. Moving air replaces the very humid layer next to the skin, so more sweat can evaporate. B helps a little but not much and only at the end. C would make things worse. D can help replace lost salt, but it doesn't improve evaporation."},
 {q:"Discrete question. Assume about 2,400 joules are removed for each gram of sweat that evaporates. How much heat is removed when 500 grams of sweat evaporate, and how does that compare with 500 grams that drip off?",
  choices:[],
  a:"500 grams times 2,400 joules per gram is 1,200,000 joules, or 1,200 kilojoules, which is about 290 food Calories. Sweat that drips off unevaporated removes almost none of that, because it leaves as a liquid at about skin temperature. The heat goes with the escape, not with the wetness."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why sweating cools you down.",
 a:"Sweat is mostly water, and water molecules at your skin are constantly moving at different speeds. The fastest ones break free and escape into the air, and the heat they need to break free comes from your skin. Water molecules hold each other tightly, so each gram that evaporates carries away a lot of heat. Sweat that just drips off doesn't help much, because it hasn't evaporated. That's why humid days feel worse: the air is already full of water, so less sweat can evaporate."},
{p:"<b>Notice what we did.</b> We replaced a vague answer, sweat is cool, with the real question: where does the heat go? Following the energy, molecule by molecule, is what made the answer clear."}
]};
