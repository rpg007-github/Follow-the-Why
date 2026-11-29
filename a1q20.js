window.LESSONS = window.LESSONS || {};
window.LESSONS.a1q20 = {
title: "Why can your body use one mirror image of a molecule but not the other?",
blocks: [
{p:"Hold up your two hands. Same parts in the same order, but you can't stack your left hand on your right so that they match, and a right glove won't fit your left hand. Many molecules come in left and right handed versions just like that. In a bottle, the two versions behave identically. In your body, one version can be a nutrient or a medicine while the other does nothing, or does something else entirely. How can your body tell them apart when a chemist's thermometer can't?"},

{h:"Fundamentals"},
{q:"What makes a molecule handed?",
 a:"Usually a carbon with four different groups attached. Four different groups around a tetrahedral carbon can be arranged in two ways that are mirror images of each other, and no amount of rotating will make one match the other. That carbon is called a chiral center, from the Greek word for hand. The two mirror image molecules are called enantiomers."},
{q:"If a carbon has two identical groups on it, is it chiral?",
 a:"No. With two groups the same, the mirror image can be rotated to match the original. Glycine's central carbon has two hydrogens, so glycine has no mirror image form. Every other standard amino acid is chiral."},
{q:"Do enantiomers have different boiling points or solubilities?",
 a:"No. In an ordinary, non handed environment, they're identical in every physical property except one: they rotate plane polarized light by the same amount in opposite directions. The tempting wrong answer is that different molecules must have different properties. Enantiomers only behave differently when they meet something that is itself handed."},
{q:"How do chemists name the two forms?",
 a:"Two systems. The R and S system ranks the four groups by atomic number and looks at which way they turn when the lowest group points away from you. The older D and L system compares the molecule to a reference sugar, and it's still used for sugars and amino acids. Neither label tells you which way the molecule rotates light."},
{q:"Which forms does your body use?",
 a:"Almost all of the amino acids in your proteins are the L form. The sugars your body builds with, like glucose and ribose, are the D form. Why life picked these particular forms in the first place is still an open question."},

{h:"Connecting the courses"},
{q:"In Biology I you learned that enzymes have active sites made of amino acids. Why is an active site itself handed?",
 a:"It's built from L amino acids folded into one specific shape. A pocket made of handed parts arranged in a handed way is handed too. So the active site is like a glove: it has a left or right shape built in. Structure begets function: a handed pocket can tell left from right, even though a thermometer can't."},
{q:"Why does an enzyme need at least three points of contact to tell enantiomers apart?",
 a:"Imagine the enzyme surface has three binding spots, A, B and C, and the substrate has three matching groups on its chiral carbon. One enantiomer can match all three. The mirror image can match any two, but then the third points the wrong way. With three contacts, only one form fits. This is often called the three point attachment model."},
{q:"Is the hand and glove analogy accurate here? Where does it stop working?",
 a:"It captures the key idea: a handed object fits only its matching partner. Where it stops: a real glove can be stretched onto the wrong hand uncomfortably, and some enzymes can bind the wrong enantiomer weakly. And some enzymes, called racemases, are built specifically to convert one enantiomer into the other."},
{q:"Bacteria build their cell walls with some D amino acids, including D alanine. Is the body's L preference true everywhere?",
 a:"No. Bacterial peptidoglycan uses D alanine, and a peptide ending in two D alanines is part of how the wall is cross linked. The antibiotic vancomycin works by binding that D alanine pair and blocking cross linking. Your own proteins don't use D alanine in that way, which is part of why the drug targets bacteria."},

{h:"Predicting new cases"},
{q:"Spearmint and caraway seeds owe much of their smell to carvone. One contains mostly one enantiomer and the other contains mostly the mirror image. Predict why they smell different.",
 a:"Smell receptors in your nose are proteins, so they're handed. Each enantiomer fits the receptors differently, so they activate different combinations of receptors, and your brain reads that as different smells."},
{q:"Thalidomide was sold as a mixture of both enantiomers. One form is associated with sedation, and the other with severe birth defects. Would selling only the safer enantiomer have solved the problem?",
 a:"No, and this is the twist. In the body, thalidomide's chiral carbon can lose and regain a proton, so each enantiomer converts into the other. Give the safe form and the body makes the harmful one anyway."},
{q:"Levodopa, the L form of a molecule called DOPA, is used in Parkinson's disease. Why give DOPA instead of dopamine itself, and why the L form?",
 a:"Dopamine doesn't cross the blood brain barrier well. L DOPA is carried across by a transporter for large L amino acids, then an enzyme in the brain removes a carboxyl group to make dopamine. Both the transporter and the enzyme are built for the L form, so L is the one that works."},
{q:"Ibuprofen is sold as a mixture of both enantiomers. Only the S form blocks the cyclooxygenase enzyme well. Predict why the mixture still works.",
 a:"The S form does the job, and the body converts much of the R form into the S form through a one way pathway. So you can't assume the inactive enantiomer is just a passenger. Ask what the body does to it."},
{q:"A protein drug is remade entirely from D amino acids. Predict what happens to how fast the body breaks it down, and whether it will still bind the original target.",
 a:"Breakdown should slow a lot, because proteases are handed and built to cut L peptides. But the D version folds into the mirror image of the original shape, so it generally won't fit the original handed target. You gain stability and lose fit."},

{h:"MCAT level"},
{mcat:{passage:"A researcher tests an enzyme with each enantiomer of its substrate. With the S enantiomer, the enzyme shows normal activity and a low Km. With the R enantiomer alone, there is no detectable product, and the R form does not slow the enzyme when S is present. A racemic mixture, equal amounts of R and S, gives the same rate as a solution containing only the S form at half the total concentration. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What best explains why only the S enantiomer reacts?",
  choices:["A. The active site is chiral and makes all its needed contacts only with the S form","B. The R form has a different molecular formula","C. The R form has a higher boiling point","D. The R form is not a real molecule"],
  a:"A. The handed active site fits one enantiomer. B is wrong because enantiomers share a formula. C is wrong because enantiomers have the same boiling point. D is wrong: the R form is real but doesn't fit."},
 {q:"The R form does not slow the enzyme when S is present. What does that suggest?",
  choices:["A. R is a competitive inhibitor","B. R does not bind the active site significantly","C. R destroys the enzyme","D. R is converted to S by the enzyme"],
  a:"B. If R bound the active site, it would compete with S and slow the reaction. D isn't supported: there's no product from R alone."},
 {q:"Which statement is true but does not explain why the racemic mixture behaves like half as much S?",
  choices:["A. Half the molecules in a racemic mixture are S","B. R does not react or interfere","C. A racemic mixture does not rotate plane polarized light","D. Only S contributes to the rate"],
  a:"C. True, since the two rotations cancel, but optical rotation has nothing to do with the enzyme's rate. A, B and D together explain why only half the mixture counts."},
 {q:"Discrete question. A sample contains 75 percent of one enantiomer and 25 percent of the other. The pure enantiomer rotates light by a certain amount. What fraction of that rotation does the sample show?",
  choices:[],
  a:"Half. The 25 percent of the minor form cancels out the rotation of an equal 25 percent of the major form. That leaves 50 percent of the sample as uncancelled major enantiomer, so the rotation is 50 percent of the pure value. Chemists call that a 50 percent enantiomeric excess."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why your body can use one mirror image of a molecule but not the other.",
 a:"Some molecules come in left and right handed forms, like your hands, with the same parts but mirror image arrangements. But your enzymes and receptors are built from handed amino acids, so their binding pockets are handed too, like gloves. A right glove fits only a right hand, so the body's machinery grabs one form and ignores, or reacts differently to, the other. That's why one mirror image of a drug can treat a disease while the other does nothing."},
{p:"<b>Notice what we did.</b> We asked when two identical seeming molecules would ever behave differently, and the answer was only when they meet something handed. When a difference appears, look for what's doing the recognizing."}
]};
