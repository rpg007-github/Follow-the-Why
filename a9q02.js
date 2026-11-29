window.LESSONS = window.LESSONS || {};
window.LESSONS.a9q02 = {
title: "Why do some hormones need a surface receptor and others don't?",
blocks: [
{p:"Insulin and cortisol are both hormones. Both travel in your blood, both change what your cells do. But insulin never gets inside the cell it talks to, and cortisol walks right in and goes to the nucleus. Why would two messengers in the same blood use completely different doors? The textbook says \"some hormones are lipid soluble.\" Okay, but what's the question you should be asking? It's this: what does a cell membrane let through, and what does that force the hormone to do?"},

{h:"Fundamentals"},
{q:"What is the cell membrane made of, and what kind of molecule can slip through it on its own?",
 a:"A phospholipid bilayer: two layers of lipids with their oily tails pointing inward. That middle is a thin sheet of grease. Small, nonpolar molecules dissolve in grease, so they slip through. Charged or very polar molecules can't, because they'd have to leave the water they love and cross an oily zone. You learned this in Biology I with diffusion and in General Chemistry with like dissolves like."},
{q:"Insulin is a protein, a chain of amino acids with charged and polar side chains. Can it cross the membrane?",
 a:"No. It's big and covered in groups that love water. So insulin has to deliver its message from outside. It binds a receptor protein that sits in the membrane, with one part facing out and one part facing in. The hormone touches the outside; the receptor changes shape and passes the news inside."},
{q:"Cortisol, estrogen and testosterone are steroids. What are they made from, and what does that tell you?",
 a:"Cholesterol. Steroids are four fused carbon rings with only a few oxygen containing groups, so they're mostly nonpolar. Structure begets function: a greasy molecule crosses a greasy membrane. So steroid hormones don't need a surface receptor. Their receptors wait inside the cell."},
{q:"What does an inside receptor for a steroid actually do once the hormone binds?",
 a:"Most steroid receptors are transcription factors, proteins that bind DNA and turn genes on or off. Some sit in the cytoplasm until the hormone arrives and then move into the nucleus; others are already in the nucleus. Either way, the hormone and receptor together change which genes get read."},
{q:"So which kind of hormone gives a faster response, and which gives a longer lasting one?",
 a:"Surface receptors usually act fast, in seconds to minutes, because they change proteins that already exist. Steroid hormones usually act over hours, because making new RNA and new protein takes time, but the effects last longer. A common wrong answer is that steroids are faster because they go straight in. Getting in is quick; changing gene expression is slow. Honest note: some steroid effects are fast, through receptors near the membrane, and those are still being worked out."},

{p:"So the rule isn't really about hormones. It's about the membrane. Ask what can cross it, and the rest follows."},

{h:"Connecting the courses"},
{q:"Blood plasma is mostly water. If steroids are greasy, how do they travel in the blood?",
 a:"Water always wins, so greasy molecules don't float freely in large amounts. Most steroid hormone in the blood rides on carrier proteins, such as albumin and specific binding globulins. Only the small unbound fraction is free to enter cells. Peptide hormones like insulin dissolve directly in plasma and need no carrier."},
{q:"Which hormones last longer in the blood, peptides or steroids, and why?",
 a:"Steroids bound to carrier proteins are protected and cleared slowly, so they tend to last hours. Peptide hormones dissolve freely and get broken down by proteases and filtered quickly, so many last only minutes. That fits their jobs: insulin needs to rise and fall with each meal."},
{q:"Epinephrine is made from the amino acid tyrosine, a small molecule. Does small mean it crosses the membrane?",
 a:"No. Epinephrine carries a charged amine and polar hydroxyl groups, so it's water soluble and uses surface receptors. Size matters less than polarity. Thyroid hormone is also made from tyrosine, but it carries iodine atoms and is much more nonpolar. It acts on receptors in the nucleus. Honest note: thyroid hormone actually needs transporter proteins to get in efficiently, so the greasy rule is a strong guide, not a perfect law."},
{q:"Nitric oxide is a gas made by cells lining blood vessels. Where would you expect its receptor to be?",
 a:"Inside. Nitric oxide is tiny and uncharged, so it diffuses straight through membranes, like oxygen does. Its main target is an enzyme in the cytoplasm of smooth muscle cells, which makes a messenger that relaxes the muscle. That's a nice test case: inside receptor, but a fast response, because it's an enzyme, not a gene switch."},
{q:"From Organic Chemistry, which functional groups make a molecule polar, and how would you predict a hormone's receptor location by looking at it?",
 a:"Hydroxyls, carboxylic acids, amines, amides and phosphates make a molecule polar, especially when charged. Look at the whole structure: mostly carbon and hydrogen with a few hydroxyls or ketones points to an inside receptor. Many charged or polar groups, or a long amino acid chain, point to a surface receptor."},

{h:"Predicting new cases"},
{q:"Why can prednisone, a steroid drug, be taken as a pill, while insulin has to be injected?",
 a:"Your gut digests proteins into amino acids, so swallowed insulin would be chopped up before it worked. It's also too large and polar to be absorbed intact. Prednisone isn't a protein, so digestive enzymes don't destroy it, and being fairly nonpolar it's absorbed across the gut lining."},
{q:"In androgen insensitivity syndrome, a person with XY chromosomes has a nonworking androgen receptor. Testosterone levels are normal or high. Predict the result.",
 a:"The hormone is there, but the cell can't hear it. Without a working receptor, testosterone can't switch on the genes for male external development, so the body develops female external features. This is a great reminder that a signal needs both a messenger and a receiver."},
{q:"Tamoxifen is used in some breast cancers. It blocks the estrogen receptor in breast tissue. Which kind of tumor would it help, and which wouldn't it?",
 a:"It helps tumors whose cells carry estrogen receptors and use estrogen to grow, called receptor positive tumors. It wouldn't help a tumor that lacks the receptor, because there's nothing to block. That's why tumors are tested for hormone receptors before treatment is chosen."},
{q:"A drug company attaches a long greasy tail to a peptide hormone. Will that let it act inside the cell like a steroid?",
 a:"Probably not. The peptide part is still large and polar, so it still can't cross the membrane well. Fatty tails are actually used on some peptide drugs for a different reason: they help the drug stick to albumin in the blood, so it lasts longer. The tempting wrong answer assumes greasy anywhere means greasy everywhere."},

{h:"MCAT level"},
{mcat:{passage:"Cultured cells are treated with Hormone A or Hormone B. Hormone A causes a change in enzyme activity within one minute. Hormone B causes an increase in a specific protein after four hours. In a second test, cells are pretreated with a drug that blocks transcription. The response to Hormone A is unchanged. The response to Hormone B is lost. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"Which hormone is most likely a steroid?",
  choices:["A. Hormone A, because it acts quickly","B. Hormone B, because its effect requires new transcription","C. Hormone A, because the transcription blocker doesn't affect it","D. Neither, because steroids act at the membrane"],
  a:"B. A slow effect that disappears when transcription is blocked fits a receptor that works as a transcription factor, which is the typical steroid route. A and C describe a surface receptor acting on existing proteins. D is wrong because the classic steroid receptor is inside the cell."},
 {q:"Where is Hormone A's receptor most likely found?",
  choices:["A. In the nucleus","B. In the plasma membrane","C. On ribosomes","D. In the cytoplasm, bound to DNA"],
  a:"B. A fast response that doesn't need new transcription fits a surface receptor that changes existing proteins. D is self contradicting, since DNA is in the nucleus."},
 {q:"Why does the transcription blocker fail to change the response to Hormone A?",
  choices:["A. Hormone A is a protein","B. Hormone A's effect works through proteins that already exist","C. Hormone A is broken down quickly","D. The blocker can't enter cells"],
  a:"B. The response comes from changing enzymes already present, so stopping new RNA doesn't matter. A may well be true, but it doesn't answer the question: being a protein doesn't explain why the effect is independent of transcription. D can't be right, because the same blocker did stop Hormone B's effect."},
 {q:"Discrete question. A hormone has a molecular structure made of four fused rings with two hydroxyl groups and one ketone. Predict where its receptor is and how fast its main effect appears.",
  choices:[],
  a:"Four fused rings means a steroid built from cholesterol. Two hydroxyls and a ketone add only a little polarity, so the molecule stays mostly nonpolar and crosses the membrane. Its receptor is inside the cell, acting as a transcription factor, so the main effect appears over hours."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why some hormones need a surface receptor and others don't.",
 a:"Every cell is wrapped in an oily membrane that lets greasy molecules through but blocks charged or water loving ones. Hormones like insulin are proteins that love water, so they can't get in; they bind a receptor on the outside that passes the message inward. Steroid hormones like cortisol are made from cholesterol and are greasy, so they slip right through and bind receptors inside the cell. Those inside receptors usually turn genes on or off, which is slower but lasts longer. That's also why insulin must be injected, while steroid drugs can be swallowed."},
{p:"<b>Notice what we did.</b> We didn't memorize two lists of hormones. We asked what the membrane lets through, read the hormone's structure, and the receptor's location and speed followed from that."}
]};
