window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q08 = {
title: "How do you dilute a solution, and why does it work?",
blocks: [
{p:"In almost every lab you'll take, someone hands you a bottle labeled 10X and tells you to make 1X. Or you need a 1 mM drug from a 100 mM stock. Students memorize C1V1 equals C2V2 and hope for the best. But there's one idea underneath it, and once you see it you'll never need to memorize the formula again. The idea is simple: when you add water, the molecules don't go anywhere. They just get more room."},

{h:"Fundamentals"},
{q:"When you add water to a solution, what changes and what stays the same?",
 a:"The number of moles of solute stays the same, because you didn't add or remove any. The volume goes up. Since concentration is moles divided by volume, the concentration goes down. Think of a crowded room where the walls move outward. Same people, more space, less crowded."},
{q:"Where does C1V1 equals C2V2 come from?",
 a:"From that one fact. Concentration times volume equals moles, which you learned with molarity in General Chemistry I. Before dilution, the moles are C1 times V1. After dilution, they're C2 times V2. The moles didn't change, so the two products are equal. That's the whole formula. It's not a new rule, just moles in equals moles out."},
{q:"You have 1 M stock and need 100 milliliters of 0.1 M. How much stock do you use?",
 a:"Solve for V1: 1 M times V1 equals 0.1 M times 100 milliliters, so V1 is 10 milliliters. Take 10 milliliters of stock and add water until the total is 100 milliliters. The common mistake is adding 100 milliliters of water to the 10, which gives 110 milliliters and the wrong concentration. V2 is the final total volume, not the water you add."},
{q:"What does 10X mean on a bottle, and how do you make 1X?",
 a:"10X means ten times more concentrated than the working strength, called 1X. To make 1X, you dilute it tenfold: one part stock plus enough water to make ten parts total. For 500 milliliters of 1X buffer, use 50 milliliters of 10X and bring it to 500. Labs store buffers concentrated because they take less shelf space and are often more stable that way."},

{q:"Does dilution ever change how many moles you have?",
 a:"Not by itself. Adding water changes only the volume. The moles change only if you take some away, like pipetting out part of the solution, or add more solute. If you keep that straight, you can't go wrong."},

{p:"Okay. One idea, moles are conserved, and everything else is bookkeeping. Now let's use it in real situations."},

{h:"Connecting the courses"},
{q:"In microbiology lab you do a serial dilution, diluting a bacterial culture tenfold several times in a row. Why not do one huge dilution instead?",
 a:"Accuracy and practicality. To dilute a millionfold in one step, you'd need to pipette one microliter into a liter, which is wasteful and hard to do accurately. Six tenfold steps, each taking a small volume into a tube, gets you there with small, accurate volumes. Each step multiplies: ten times ten times ten, six times, is a million. Then you plate a dilution that gives a countable number of colonies."},
{q:"After a serial dilution, you plate 0.1 milliliter of the millionfold dilution and count 50 colonies. How many bacteria were in each milliliter of the original culture?",
 a:"Work backward. Fifty colonies came from 0.1 milliliter, so the diluted tube had 500 per milliliter. That tube was diluted a millionfold, so the original had 500 times a million, or 5 × 10<sup>8</sup> per milliliter. Strictly, we count colony forming units, because one colony could come from a clump of cells. Students often forget the 0.1 milliliter step and come out tenfold low."},
{q:"How does dilution relate to pH from General Chemistry II?",
 a:"Diluting a strong acid tenfold drops its H<sup>+</sup> concentration tenfold, which raises the pH by one unit, because pH is a log scale. But that stops working near neutral. Dilute a strong acid enough and the pH approaches 7, not above it, because water itself supplies H<sup>+</sup>. Buffers resist the change even more, because they hold a reservoir of acid and base that rebalances. So dilution logic is simplest for things that don't react with water."},
{q:"Does dilution change the total amount of a drug in an IV bag?",
 a:"No. Adding saline to a drug dose spreads the same milligrams into more volume. The patient still gets the same total dose, just at a lower concentration and usually over a longer time. That's a case where getting concentration and amount confused could mean giving the wrong dose."},

{q:"In a biochemistry lab, you dilute an enzyme twofold before measuring its rate. What happens to the rate, and what happens to the enzyme's Km?",
 a:"The rate at high substrate, Vmax, drops by half, because there are half as many enzyme molecules in each milliliter. Km doesn't change, because Km is a property of how the enzyme binds its substrate, not of how much enzyme you have. Dilution changes amounts per volume, not the nature of the molecules."},

{h:"Predicting new cases"},
{q:"You mix 50 milliliters of 2 M glucose with 50 milliliters of water. Predict the final concentration without the formula.",
 a:"The volume doubles, and the moles stay the same, so the concentration halves: 1 M. Check with moles: 2 M times 0.05 liter is 0.1 mole, in 0.1 liter total, which is 1 M. If you can predict it in your head, you understand it. We're assuming the volumes simply add, which is close for dilute water solutions but not exact for every mixture."},
{q:"You mix 100 milliliters of 1 M NaCl with 100 milliliters of 3 M NaCl. What's the final concentration?",
 a:"Add the moles: 0.1 mole plus 0.3 mole is 0.4 mole. Add the volumes: 0.2 liter. Concentration is 0.4 divided by 0.2, or 2 M. The tempting wrong answer is to add 1 and 3 and get 4 M. Concentrations don't add. Moles add, and volumes add."},
{q:"In cell culture lab, you need to treat cells with a drug at 10 micromolar. The stock is 10 mM, dissolved in DMSO. How much stock goes into 10 milliliters of medium, and why would you care about the DMSO?",
 a:"The dilution is a thousandfold, 10 mM to 10 micromolar, so 10 milliliters divided by 1,000 is 10 microliters of stock. That puts the DMSO at 0.1 percent of the medium. DMSO can affect cells at higher amounts, so a good experiment includes a control with the same amount of DMSO and no drug. That's called a vehicle control, and it separates the drug's effect from the solvent's."},
{q:"Does dilution work the same way inside your body?",
 a:"The logic does, with a catch. When you drink water, it spreads through your body water and dilutes your blood sodium a little, the same moles in more volume. But your kidneys respond by putting out more dilute urine, removing water to bring the concentration back. So the body doesn't just sit at the diluted value. It's a living system that corrects itself."},

{h:"MCAT level"},
{mcat:{passage:"A researcher has a 500 mM stock of a salt. She needs 200 milliliters of 25 mM working solution. She also performs a serial dilution of the working solution: 1 milliliter into 9 milliliters of water, then 1 milliliter of that into another 9 milliliters, for three steps in total.",
 qs:[
 {q:"How much stock does she need for the working solution?",
  choices:["A. 4 milliliters","B. 10 milliliters","C. 20 milliliters","D. 40 milliliters"],
  a:"B. 500 mM times V1 equals 25 mM times 200 milliliters, so V1 is 5,000 divided by 500, or 10 milliliters. That's a twentyfold dilution. C and D come from dividing incorrectly or mixing up which volume is which."},
 {q:"What is the concentration after the third serial step?",
  choices:["A. 25 micromolar","B. 2.5 mM","C. 8.3 mM","D. 0.25 mM"],
  a:"A. Each step is 1 into 10 total, a tenfold dilution. Three steps make a thousandfold dilution, so 25 mM becomes 25 micromolar. C comes from dividing by 3 instead of multiplying the steps. Each step multiplies, it doesn't add. B and D are one and two steps."},
 {q:"Why is the total number of moles of salt in the first serial tube smaller than in the working solution, even though no salt was destroyed?",
  choices:["A. Salt is lost when water is added","B. Only 1 milliliter of the working solution was moved into that tube","C. Concentration and moles are the same thing","D. Salt dissolves in water"],
  a:"B. Moles are conserved in each transfer, but only a small portion of the working solution was moved. A is false: adding water doesn't remove salt. C is the confusion this lesson is about. D is true but doesn't answer the question."},
 {q:"Discrete question. A 10X buffer is diluted to make 2 liters of 1X. Then 100 milliliters of the 1X buffer is mixed with 100 milliliters of water. What strength is the final mix, and how much 10X was used to make the 2 liters?",
  choices:[],
  a:"A tenfold dilution for 2 liters takes 200 milliliters of 10X brought to 2 liters. Mixing 100 milliliters of 1X with 100 milliliters of water doubles the volume, so the final strength is 0.5X. Two separate dilutions, each one just moles in equals moles out."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, how dilution works.",
 a:"When you add water to a solution, the dissolved molecules don't disappear; they just spread into more space. So the amount stays the same while the concentration drops. Concentration times volume gives the amount, which is why the starting concentration times volume equals the final concentration times volume. To dilute tenfold, you take one part of the stock and add water until you have ten parts in total. For very big dilutions, you do it in several smaller steps, and the steps multiply."},
{p:"<b>Notice what we did.</b> We found the one thing that doesn't change, the moles, and built everything from it. When a problem has a formula, look for what's conserved, and the formula will write itself."}
]};
