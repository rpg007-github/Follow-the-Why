window.LESSONS = window.LESSONS || {};
window.LESSONS.a2q04 = {
title: "Why does ice float, and why does that matter for life?",
blocks: [
{p:"Drop an ice cube in a glass and it floats. You've seen it a thousand times, so it doesn't seem strange. But try the same thing with almost any other substance. Solid wax sinks in melted wax. Solid metal sinks in molten metal. Solids are usually denser than their liquids, because the molecules pack closer when they stop moving around. Water does the opposite. So why, and what would the world look like if it didn't?"},

{h:"Fundamentals"},
{q:"What does it mean for something to float? Where did you learn this?",
 a:"Physics. An object floats when it's less dense than the liquid it's in, meaning it has less mass packed into each unit of volume. The liquid pushes up with a force equal to the weight of the liquid the object displaces. If the object is lighter than the liquid it pushes aside, it floats. So ice floats because ice is less dense than liquid water, roughly 9 percent less."},
{q:"Normally cooling makes molecules move less and pack tighter. Why doesn't that happen when water freezes?",
 a:"Hydrogen bonds. In liquid water, the hydrogen bonds keep breaking and reforming, so molecules can crowd in close at odd angles. When water freezes, each molecule locks into four hydrogen bonds at fixed angles. That forms an open, six sided lattice with a lot of empty space inside. The molecules are held at arm's length. So ice takes up more room than the same mass of liquid water."},
{q:"At what temperature is liquid water densest?",
 a:"About 4 °C, not 0 °C. As water cools from room temperature, it gets denser like most liquids. Below about 4 °C, more and more molecules start forming the open, icelike arrangement, so it begins to expand again. The common wrong answer is that water is densest right at freezing. It isn't, and that small detail matters a lot for lakes."},
{q:"Why does a full glass bottle of water crack in the freezer?",
 a:"Water expands when it freezes. The ice needs more room than the liquid did, and a sealed bottle can't give it room, so the pressure cracks the glass. The same expansion splits rocks when water seeps into cracks and freezes, which is one way mountains slowly wear down."},

{q:"Does ice float in every liquid?",
 a:"No. Floating depends on the liquid too. Ice is less dense than water, so it floats in water. Pure alcohol is less dense than ice, so an ice cube sinks in it. Floating is always a comparison of two densities, never a property of one substance alone."},

{p:"Okay, so ice floats because hydrogen bonds hold the molecules in an open lattice. Now let's see why life cares."},

{h:"Connecting the courses"},
{q:"In winter, why does a lake freeze from the top down instead of from the bottom up?",
 a:"As the surface cools toward 4 °C, that water gets denser and sinks, and warmer water rises to take its place. Once the whole lake reaches about 4 °C, the surface water cools further, becomes less dense, and stays on top. It freezes there. The ice floats, so the lake gets a lid instead of filling from the bottom."},
{q:"Why does that lid of ice matter for fish?",
 a:"Ice is a decent insulator, and the liquid water under it stays near 4 °C, the densest water sinking to the bottom. So fish and other organisms survive the winter in liquid water below. If ice sank, lakes would freeze from the bottom up, layer after layer, and many could freeze solid. Aquatic life in cold climates depends on this one odd property."},
{q:"How does this connect to water's high specific heat from General Chemistry?",
 a:"The same hydrogen bonds are behind both. To freeze, water has to give off a lot of heat as it forms all those hydrogen bonds. That heat release slows freezing. Large bodies of water freeze slowly and thaw slowly, which steadies the climate around them. One feature of the molecule, the hydrogen bond network, explains both floating ice and slow temperature change."},
{q:"Is the open lattice of ice true of all frozen water, everywhere?",
 a:"The ordinary ice on Earth, yes. Under extremely high pressures, water can form other kinds of ice that are denser, but those don't occur at the surface of our planet. And some organisms change how ice forms rather than changing water itself. That's where things get interesting for biology."},

{q:"Water expands when it freezes. Why should that make you careful in the lab freezer?",
 a:"A tube filled to the top with a water solution can crack or pop its cap as the contents freeze and expand. That's why you leave headspace in tubes and bottles you freeze. Same physics as the cracked glass bottle, at lab scale."},

{h:"Predicting new cases"},
{q:"Why is freezing so damaging to a living cell?",
 a:"Two reasons. First, ice crystals that form inside a cell are sharp and expand as they grow, so they can tear membranes. Second, as ice forms outside the cell, it pulls out pure water and leaves the remaining liquid saltier. Water then leaves the cell by osmosis, shrinking it and concentrating everything inside. Either way the cell can be badly damaged. That's part of what happens in frostbite."},
{q:"When labs freeze cells for storage, they add glycerol or DMSO and cool the cells slowly. Predict why.",
 a:"Glycerol and DMSO are small molecules that cross into cells and form hydrogen bonds with water, which interferes with ice crystals forming. Slow cooling gives water time to leave the cell before it can freeze inside. Together they reduce ice damage inside the cell. If you've ever thawed a vial of cells in the cell culture lab, this is why it came with a cryoprotectant in it."},
{q:"Some fish in polar seas make antifreeze proteins. How could a protein stop ice from growing?",
 a:"These proteins bind to the surface of tiny ice crystals as they start to form. Once bound, they block more water molecules from joining the crystal at that surface, so the crystal can't grow. Structure begets function: their surfaces are shaped to match the spacing of the ice lattice. The fish's blood stays liquid even below the normal freezing point."},
{q:"A plant leaf freezes on a cold night and looks wilted and dark in the morning. What happened inside?",
 a:"Ice crystals broke cell membranes and the central vacuole. When the leaf thawed, the cells had lost their ability to hold water under pressure, called turgor. Think of watering a plant: water filling the vacuole presses the cell against its wall and keeps it firm. Once the membranes are torn, the water leaks out and the leaf goes limp. The cell wall survives, but the cell inside doesn't."},

{h:"MCAT level"},
{mcat:{passage:"Two samples of cultured mammalian cells are frozen. Sample 1 is frozen quickly with no additive. Sample 2 is frozen slowly in medium containing 10 percent glycerol. After thawing, cell survival is measured by counting cells that exclude a dye that only enters cells with damaged membranes. Sample 2 shows much higher survival than Sample 1. This is a teaching passage, and the results describe expected directions, not real data.",
 qs:[
 {q:"What is the most likely main cause of cell death in Sample 1?",
  choices:["A. Ice crystals forming inside cells and damaging membranes","B. The cells ran out of glucose","C. The dye killed the cells","D. Water became denser as it froze"],
  a:"A. Fast freezing without protection leaves water inside the cell, where it forms ice crystals that tear membranes. That's exactly what the dye test detects. B and C don't fit the design. D is the reverse of what happens: water becomes less dense when it freezes."},
 {q:"Which property of glycerol explains its protective effect?",
  choices:["A. It is a sugar that cells use for energy","B. It forms hydrogen bonds with water and interferes with ice crystal formation","C. It is nonpolar and dissolves membranes","D. It raises the freezing point of water"],
  a:"B. Glycerol has three OH groups that hydrogen bond with water, getting in the way of the open ice lattice. A is tempting, and cells can metabolize glycerol, but that's true but doesn't answer the question about freezing. C is wrong because glycerol is polar. D is backward: dissolved particles lower the freezing point."},
 {q:"Why does the experiment use a dye that enters only damaged cells?",
  choices:["A. To measure the density of the cells","B. To detect broken membranes, the expected kind of freezing damage","C. To measure the glycerol concentration","D. To measure ice crystal size"],
  a:"B. Membrane damage is the hallmark of ice injury, and a healthy membrane keeps the dye out. The others aren't things this dye measures."},
 {q:"Discrete question. Ice has a density of about 0.92 grams per milliliter, and liquid water about 1.00 gram per milliliter. What fraction of a floating ice cube sits below the surface?",
  choices:[],
  a:"About 92 percent. A floating object sinks until it displaces its own weight of liquid, so the fraction submerged equals the object's density divided by the liquid's density: 0.92 divided by 1.00. That's why most of an iceberg is underwater."}
 ]}},

{h:"Explain it in 60 seconds"},
{q:"Explain to a friend, in five sentences or fewer, why ice floats and why that matters.",
 a:"When water freezes, each molecule locks into hydrogen bonds with its neighbors at fixed angles, forming an open lattice with empty space inside. That makes ice less dense than liquid water, so it floats. Because ice floats, lakes freeze from the top down, and the ice acts as a lid that keeps the water below liquid. Fish and other life can survive the winter underneath. If ice sank, many lakes could freeze solid from the bottom up."},
{p:"<b>Notice what we did.</b> We noticed water breaks a rule that almost every other substance follows, then traced the exception back to how the molecules are held. When something breaks a pattern, the reason is usually in its structure."}
]};
