// data/products.js

const products = [
    {
      id: 1,
      name: "Nike G.T. Cut 3",
      category: "Basketball",
      gender: "Men",
      description: "How can you separate your game when it's winning time? Start by lacing up in the G.T. Cut 3. Designed to help you create space for stepback jumpers and backdoor cuts, its sticky multicourt traction helps you stop on a dime and shift gears at will. And when you're making all those game-changing plays, the newly added, ultra-responsive ZoomX foam helps keep you fresh for four quarters.",
      price: 144.97,
      benefits: [
        "Upgraded breathable engineered mesh upper",
        "ReactX foam midsole surrounds forefoot and heel Air Zoom units for an energized ride",
        "Signature waffle-inspired rubber outsole for traction and flexibility",
        "Plush collar tongue and sockliner for a secure and comfortable fit",
        "What's new? All-new ReactX foam midsole is 13% more responsive than previous React technology",
        "Crafted for performance and planet, ReactX foam is engineered to reduce its carbon footprint by at least 43% in a pair of midsoles due to reduced manufacturing process energy compared to prior React foam"
      ],
      imageUrl: "https://i.imgur.com/g1EK29f.png"
    },
    {
      id: 2,
      name: "Nike Pegasus 41-F", 
      category: "Running",
      gender: "Women",
      description: "Responsive cushioning in the Pegasus provides an energized ride for everyday road running. Experience lighter-weight energy return with dual Air Zoom units and a ReactX foam midsole. Plus, improved engineered mesh on the upper decreases weight and increases breathability.",
      price: 140.00,
      benefits: [
        "Upgraded breathable engineered mesh upper",
        "ReactX foam midsole surrounds forefoot and heel Air Zoom units for an energized ride",
        "Signature waffle-inspired rubber outsole for traction and flexibility",
        "Plush collar tongue and sockliner for a secure and comfortable fit",
        "What's new? All-new ReactX foam midsole is 13% more responsive than previous React technology",
        "Crafted for performance and planet, ReactX foam is engineered to reduce its carbon footprint"
      ],
      imageUrl: "https://i.imgur.com/fjHLWVY.png"
    },
    {
      id: 3,
      name: "Nike Free Metcon 6",
      category: "Training",
      gender: "Men",
      description: "From power lifts to ladders, from grass blades to grainy platforms, from the turf to the track your workout has a certain purpose, a specific focus. The Free Metcon 6 supports every grunt, growl and 'got it!' We added even more forefoot flexibility to our most adaptable trainer and reinforced the heel with extra foam.",
      price: 120.00,
      benefits: [
        "Multi-surface traction pattern is made for any workout surface and activity",
        "Comfortable inner sleeve increases ankle support and provides a more seamless fit"
      ],
      imageUrl: "https://i.imgur.com/hW3tcLO.png"
    },
    {
      id: 4,
      name: "Nike Pegasus 41",
      category: "Running",
      gender: "Men",
      description: "Responsive cushioning in the Pegasus provides an energized ride for everyday road running. Experience lighter-weight energy return with dual Air Zoom units and a ReactX foam midsole. Plus, improved engineered mesh on the upper decreases weight and increases breathability.",
      price: 140.00,
      benefits: [
        "Upgraded breathable engineered mesh upper",
        "ReactX foam midsole surrounds forefoot and heel Air Zoom units",
        "Signature waffle-inspired rubber outsole for traction and flexibility",
        "Plush collar, tongue and sockliner for a secure and comfortable fit",
        "What's new? All-new ReactX foam midsole is 13% more responsive than previous React technology"
      ],
      imageUrl: "https://i.imgur.com/XdIpyTd.png"
    },
    {
      id: 5,
      name: "Nike Invincible 3",
      category: "Running",
      gender: "Men",
      description: "Maximum cushioning provides our most comfortable ride for everyday runs. Experience a breathable Flyknit upper and the robust platform of lightweight ZoomX foam that softens impact. Plus, the midsole of this model is wider and taller than the last for even more cushioned comfort.",
      price: 180.00,
      benefits: [
        "Breathable Flyknit upper for a secure fit without bulk",
        "High and wide ZoomX foam midsole cushions on impact",
        "Waffle outsole for durable traction",
        "Extra cushioning around contact points around the heel and tongue",
        "What's New? A wider and taller ZoomX foam midsole for maximum comfort and sleek all-around design updates"
      ],
      imageUrl: "https://i.imgur.com/LLonsyQ.png"
    },
    {
      id: 6,
      name: "Nike Cortez",
      category: "Lifestyle",
      gender: "Men",
      description: "Was 1972. Now 2023. Sometimes more is better. Recrafting the revered look, we've refreshed the design with a wider toe area and firmer side panels so you can comfortably wear them day in, day out.",
      price: 90.00,
      benefits: [
        "Reengineered leather and textile materials keep the look and shape you love and help prevent warping",
        "Firmer side panels help keep your foot in place",
        "Foam midsole with iconic wedge insert delivers comfort from the get-go",
        "Herringbone outsole pattern gives you durable traction and heritage style",
        "Padded, low-cut collar looks sleek and feels great"
      ],
      imageUrl: "https://i.imgur.com/ZgImDHA.png"
    },
    {
      id: 7,
      name: "Nike Motiva",
      category: "Walking",
      gender: "Men",
      description: "The Nike Motiva helps you step through whatever the day brings, at your pace. Its uniquely patterned outsole and exaggerated rocker combine to give you a super-smooth, cushioned and comfortable ride.",
      price: 110.00,
      benefits: [
        "Soft foam waterfall collar hugs around the ankle and heel for comfort",
        "1/2-inner sleeve helps you get the shoe on and off with ease",
        "Widened forefoot, arch and toe box provide a comfortable fit when you're on the go"
      ],
      imageUrl: "https://i.imgur.com/PhIwWjl.png"
    },
    {
      id: 8,
      name: "Nike InfinityRN 4",
      category: "Running",
      gender: "Women",
      description: "Maximum cushioning provides elevated comfort for everyday runs. Experience a soft, rocker-shaped platform made with new ReactX foam underfoot and an ultra-comfortable collar and tongue for a snug feel. Plus, a water-resistant membrane was added to this version to help keep you dry.",
      price: 160.00,
      benefits: [
        "Updated Flyknit upper and a water-resistant membrane help keep you dry",
        "New ReactX foam in the midsole for extra cushioning",
        "Waffle outsole for durable traction on the roads",
        "Ultra-comfortable collar and tongue for a soft, snug fit",
        "What's New? New ReactX cushioning for even more comfort and a revamped upper and wider toe box"
      ],
      imageUrl: "https://i.imgur.com/zuRpyBF.png"
    },
    {
      id: 9,
      name: "Nike Phoenix Waffle",
      category: "Lifestyle",
      gender: "Women",
      description: "The iconic Nike Swoosh brings heritage style to a streamlined sneaker boasting a monochromatic design and a Waffle-textured sole for ultimate traction.",
      price: 88.00,
      benefits: [
        "Reflective windows reference vintage running shoes",
        "Increased midsole height for enhanced stability and underfoot cushioning",
        "Improved Waffle outsole with evolved lug placements helps reduce the weight of the shoe while providing traction"
      ],
      imageUrl: "https://i.imgur.com/PDTB1G9.png"
    },
    {
      id: 10,
      name: "Nike Air Max 270",
      category: "Lifestyle",
      gender: "Women",
      description: "Nike's first lifestyle Air Max brings you style, comfort and big attitude in the Nike Air Max 270. The design draws inspiration from Air Max icons, showcasing Nike's greatest innovation with its large window and fresh array of colors.",
      price: 160.00,
      benefits: [
        "The Max Air 270 unit delivers unrivaled, all-day comfort",
        "Woven and synthetic fabric on the upper provides a lightweight fit and airy feel",
        "The foam midsole feels soft and comfortable",
        "The stretchy inner sleeve and booty-like construction creates a personalized fit",
        "Rubber on the outsole adds traction and durability"
      ],
      imageUrl: "https://i.imgur.com/t1skpSg.png"
    },
    {
      id: 11,
      name: "Nike Dunk Low",
      category: "Lifestyle",
      gender: "Women",
      description: "Created for the hardwood but taken to the streets, this '80s basketball icon returns with classic details and throwback hoops flair. Synthetic leather overlays help the Nike Dunk channel vintage style while its padded, low-cut collar lets you take your game anywhere—in comfort.",
      price: 79.00,
      benefits: [
        "Upper ages to soft perfection and features durable construction reminiscent of '80s basketball",
        "Foam midsole offers lightweight, responsive cushioning",
        "Low-cut, padded collar looks sleek and feels comfortable",
        "Rubber outsole with classic hoops pivot circle adds durability, traction and heritage style"
      ],
      imageUrl: "https://i.imgur.com/KvPrxLH.png"
    },
    {
      id: 12,
      name: "Nike Dunk High",
      category: "Lifestyle",
      gender: "Women",
      description: "Created for the hardwood but taken to the streets, the '80s b-ball icon returns with crisp leather and retro colors. The classic hoops design channels '80s vintage back onto the streets while the padded, high-top collar adds an old-school look rooted to comfort.",
      price: 92.00,
      benefits: [
        "The crisp leather on the upper ages to soft perfection and features durable overlays reminiscent of '80s b-ball",
        "The foam midsole offers lightweight, responsive cushioning",
        "The padded, high-top collar adds an old school look that feels comfortable",
        "The bold color-blocking features retro colors for added throwback vibes",
        "The rubber outsole with classic hoops pivot circle adds durability, tractions and heritage style"
      ],
      imageUrl: "https://i.imgur.com/v4POfY5.png"
    },
    {
      id: 13,
      name: "Jordan Stadium 90",
      category: "Lifestyle",
      gender: "Women",
      description: "Evolve your game. The Stadium 90 takes elements from the greats and forges them into something entirely unique. Combining iconic design elements from the AJ1 and AJ5, this is a new classic with an emphasis on comfort, durability and stability.",
      price: 120.00,
      benefits: [
        "Molded collar is inspired by the AJ5",
        "AJ1 inspired rubber outsole provides everyday traction",
        "Tonal stitching design detail echoes the iconic fire graphic from the AJ5",
        "Durable upper is made of real leather, synthetic leather and textile materials",
        "Nike Air technology absorbs impact for cushioning with every step"
      ],
      imageUrl: "https://i.imgur.com/Wju9xAc.png"
    },
    {
      id: 14,
      name: "Nike Zegama 2",
      category: "Trail Running",
      gender: "Women",
      description: "Up the mountain, through the woods, to the top of the trail you can go. Equipped with an ultra-responsive ZoomX foam midsole, the Zegama 2 is designed to conquer steep ridges, jagged rocks and races from trailhead to tip. Optimal cushioning complements a rugged outsole made for your trail running journey.",
      price: 180.00,
      benefits: [
        "Ankle gaitor helps limit trail debris",
        "Overlays stretch across the toe for extra durability"
      ],
      imageUrl: "https://i.imgur.com/nxMgHP0.png"
    },
    {
      id: 15,
      name: "Nike Pegasus Trail 4 GORE-TEX",
      category: "Trail Running",
      gender: "Women",
      description: "The Nike Pegasus Trail 4 GORE-TEX is made for those moments when you don't want to turn back, no matter what. Feel confident even in the most unforeseen weather conditions with waterproof GORE-TEX keeping you dry, so you can run harder for longer and take your wet run from the road to the trail without breaking stride. A waterproof layer paired with a higher ankle gaiter gives you extra coverage so you stay dry. This special design takes you to trail #440 in the Pacific Northwest, one of nature’s playground’s more distinctive gems, as part of our ongoing #IYKYK series.",
      price: 137.00,
      benefits: [
        "Less rubber along the outsole creates a smoother transition from road to trail",
        "The rubber wraps around the front of the shoe for extra durability",
        "Its generative traction pattern combined with rubber nubs gives you grip when going uphill or downhill",
        "A generative traction pattern combined with rubber provides extra grip for technical trails while maintaining a smooth ride for the road"
      ],
      imageUrl: "https://i.imgur.com/nxMgHP0.png"
    },


    {
      id: 16,
      name: "Nike Ultrafly",
      category: "Trail Running",
      gender: "Women",
      description: "Manifest your mountainous best, when the trail ahead is skiddy and uncertain. Our all-new championship trail racing shoe melds our best speed components from the running world with what you need to plant your flag first at the finish line.",
      price: 260.00,
      benefits: [
        "Vaporweave mesh on the upper provides breathability",
        "Foam midsole adds cushioning"
      ],
      imageUrl: "https://i.imgur.com/XwnjQVu.png"
    },
    {
      id: 17,
      name: "Nike Juniper Trail 2 GORE-TEX",
      category: "Trail Running",
      gender: "Men",
      description: "The Juniper Trail 2 has waterproof GORE-TEX on the upper, grippy traction and a soft, cushiony midsole. It helps keep your toes dry when the trail conditions are splashy. This special design is part of our ongoing #IYKYK series.",
      price: 130.00,
      benefits: [
        "A generative traction pattern combined with rubber lugs gives you grip when going uphill or downhill",
        "It provides optimal grip on the trail and a smoother transition on the road"
      ],
      imageUrl: "https://i.imgur.com/ZpeiKUz.png"
    }
  ];
  
  export default products;
