window.LESSONS = window.LESSONS || {};
window.LESSONS.a3q20 = {
title: "Why is photosynthesis respiration run backward?",
blocks: [
{p:"Write the overall equation for cellular respiration: glucose plus oxygen gives carbon dioxide plus water. Now write photosynthesis: carbon dioxide plus water gives glucose plus oxygen. It's the same equation with the arrow flipped. That can't be a coincidence. But is a plant really running your mitochondria in reverse? The honest answer is yes in the big picture, and no in the details. Let's follow the electrons and see exactly where the two match and where they don't."},

{h:"Fundamentals"},
{q:"In respiration, who loses electrons, and who catches them?",
 a:"Glucose loses them, so it's oxidized, and its carbons leave as carbon dioxide. Oxygen catches them, so it's reduced, and it becomes water. Energy in biology is electrons falling toward something that wants them more. In respiration, electrons fall from glucose to oxygen, which is very downhill, and the cell catches the energy as ATP."},
{q:"In photosynthesis, which way do the electrons go?",
 a:"The opposite way. Electrons are pulled off water, which becomes oxygen gas, and they end up on carbon dioxide, which becomes sugar. Water is oxidized; carbon dioxide is reduced. That's uphill, because oxygen wants its electrons badly. So something has to pay for it."},
{q:"What pays for moving electrons uphill?",
 a:"Light. Chlorophyll absorbs light energy, and that energy kicks electrons up to a high energy state, high enough that they can be handed along a chain of carriers. Light is the pump that lifts electrons from water up to where they can reduce carbon dioxide. Respiration lets electrons fall; photosynthesis lifts them back up."},
{q:"Where does the oxygen gas that plants release come from: the carbon dioxide or the water?",
 a:"The water. This is a common wrong answer, because carbon dioxide has oxygen in it and seems the obvious source. Experiments with labeled oxygen isotopes showed that the oxygen gas comes from splitting water. The oxygens from carbon dioxide end up in the sugar and in water. So every breath of oxygen you take was once part of a water molecule."},

{p:"So far, it really does look like respiration run backward. Here's the question you should be asking: do they use the same machinery, just in reverse?"},

{h:"Connecting the courses"},
{q:"Both processes make ATP using a proton gradient and ATP synthase. Where does each gradient form?",
 a:"In mitochondria, the electron transport chain pumps protons out of the matrix into the space between the membranes. In chloroplasts, the light driven electron chain pumps protons into the thylakoid space, inside the stacked membranes. In both, protons flow back through ATP synthase and spin it to make ATP. Same machine, same idea of chemiosmosis. Here the analogy holds well: this part is the same, not reversed."},
{q:"Respiration uses NADH to carry electrons to the chain. What carrier does photosynthesis use, and which way does it carry them?",
 a:"NADPH. In photosynthesis, electrons come off water, get lifted by light, and are loaded onto NADP+ to make NADPH. NADPH then delivers them to the Calvin cycle to reduce carbon dioxide. In respiration, NADH carries electrons away from food toward oxygen. Remember the split from earlier: NADH is mostly for breaking down, NADPH for building. Photosynthesis is building."},
{q:"Is the Calvin cycle just the Krebs cycle run backward?",
 a:"No, and this is where the analogy stops working. The Calvin cycle uses different enzymes and different intermediates. Its key enzyme, rubisco, attaches carbon dioxide to a five carbon sugar, and then ATP and NADPH reduce the products into three carbon sugars. The Krebs cycle takes carbon apart; the Calvin cycle puts carbon together with a different set of reactions. Pathways that go in opposite directions almost always use different steps, because each direction must be downhill on its own."},
{q:"Why must the forward and backward pathways use different steps?",
 a:"Because a single reaction can only be strongly downhill in one direction. If the same steps ran both ways at full speed, the cell would just spin in circles, burning ATP for nothing. You saw this with glycolysis and making glucose: the far from equilibrium steps need separate enzymes. Same rule here. Photosynthesis and respiration match in their overall equation and use the same kinds of tools, but they aren't literally the same reactions reversed."},

{q:"Why is chlorophyll green?",
 a:"It absorbs mostly red and blue light and reflects green. The colors it absorbs are the ones whose energy it uses to lift electrons. So the green you see is the light the plant didn't use."},

{h:"Predicting new cases"},
{q:"Do plants also respire?",
 a:"Yes. Plant cells have mitochondria and burn sugar for ATP day and night, especially in roots, flowers and other parts with no chlorophyll. During the day, photosynthesis usually outpaces respiration, so the plant releases oxygen overall. At night, with no light, the plant only respires and takes in oxygen. The common wrong answer is that plants photosynthesize instead of respiring."},
{q:"Rubisco can also grab oxygen instead of carbon dioxide, which wastes energy in a process called photorespiration. When would you predict it happens most?",
 a:"When carbon dioxide is low and oxygen is high, and at higher temperatures. On hot, dry days, plants close their stomata to save water, so carbon dioxide inside the leaf drops and oxygen builds up. Rubisco then grabs oxygen more often. Plants like corn and sugarcane, called C4 plants, concentrate carbon dioxide around rubisco to avoid this, which is why they do well in hot climates."},
{q:"A herbicide blocks electron flow from photosystem II. Predict what happens to oxygen release and NADPH production.",
 a:"Both drop. Photosystem II is where water is split and electrons enter the chain. Block electron flow there and water isn't split, so less oxygen is released, and fewer electrons reach NADP+, so less NADPH is made. With little NADPH and ATP, the Calvin cycle stalls and the plant can't make sugar. Follow the electrons and the whole chain of effects falls out."},
{q:"Why should I care? How does photosynthesis connect to the carbon dioxide you breathe out?",
 a:"The carbons in your body were captured from carbon dioxide by rubisco in some plant, then passed to you through food. When you burn that food, the same carbons leave as carbon dioxide, and the electrons from that food fall to oxygen that came from split water. Your respiration and a plant's photosynthesis form a loop of carbon and electrons, powered by the sun. That loop also links directly to the balance of carbon dioxide in the atmosphere."},

{q:"Cyanide blocks complex IV in mitochondria. Would it stop a plant's light reactions?",
 a:"Not directly, because the light reactions use a different chain of carriers in the chloroplast. But plant cells also respire in their mitochondria, so their roots and other nongreen tissues would suffer. And some plants have an alternative oxidase that lets their mitochondria pass electrons to oxygen even when complex IV is blocked. Is it true everywhere? Always test the rule on another organism."},

{h:"MCAT level"},
{mcat:{passage:"Isolated chloroplasts are placed in a solution containing a blue dye that turns colorless when it accepts electrons. No carbon dioxide is added. Tube 1 is kept in light, and the dye turns colorless while oxygen bubbles form. Tube 2 is kept in the dark, and the dye stays blue with no oxygen. Tube 3 is kept in light with a drug that blocks photosystem II, and the dye stays blue with no oxygen. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"In Tube 1, where do the electrons that reduce the dye come from?",
  choices:["A. Carbon dioxide","B. Water","C. Glucose","D. The dye itself"],
  a:"B. No carbon dioxide was added, and oxygen was released, which only happens when water is split. Water gave up the electrons, and light lifted them high enough to reduce the dye. A is the classic misconception about the source of oxygen."},
 {q:"What does Tube 1 show about the light reactions?",
  choices:["A. They need carbon dioxide to run","B. They can move electrons from water to an acceptor without carbon dioxide","C. They make glucose directly","D. Plants carry out photosynthesis"],
  a:"B. The dye stood in for NADP+, and electrons flowed without any carbon dioxide present. So the light reactions and carbon fixation are separable. D is the trap: true, but it doesn't say anything specific about what this experiment shows. C is wrong; no sugar is needed or measured."},
 {q:"Why does Tube 3 stay blue even in light?",
  choices:["A. Light can't reach the chlorophyll","B. With photosystem II blocked, water isn't split and electrons don't enter the chain","C. The drug destroys the dye","D. The chloroplasts are respiring"],
  a:"B. Photosystem II takes electrons from water. Blocking it stops both oxygen release and dye reduction. A isn't supported: light was present. C isn't supported either; the dye still worked in Tube 1."},
 {q:"Discrete question. Balance the overall equation for photosynthesis making one glucose, and say how many electrons must be moved from water to carbon dioxide.",
  choices:[],
  a:"The simple version is 6 CO<sub>2</sub> plus 6 H<sub>2</sub>O gives C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> plus 6 O<sub>2</sub>. To show that all the oxygen gas comes from water, chemists write it as 6 CO<sub>2</sub> plus 12 H<sub>2</sub>O gives C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> plus 6 O<sub>2</sub> plus 6 H<sub>2</sub>O. Twelve waters are split, and each gives up two electrons, so 24 electrons are moved. That matches the 24 electrons released when one glucose is fully oxidized in respiration, which is the same story run the other way."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why photosynthesis is respiration run backward.",
 a:"In respiration, your cells take electrons off sugar and let them fall to oxygen, making carbon dioxide, water and energy. In photosynthesis, plants pull electrons off water, making oxygen, and use light energy to push those electrons uphill onto carbon dioxide, making sugar. So the overall equations are exact opposites, and both use a proton gradient and the same kind of ATP making machine. But the individual steps are different, because a pathway has to be downhill in whichever direction it runs. Light pays for the uphill part, and that's why the sun ultimately powers almost all life."},
{p:"<b>Notice what we did.</b> We asked who loses electrons and who catches them in each process. That showed where the two truly are opposites, and testing the analogy step by step showed exactly where it stops working."}
]};
