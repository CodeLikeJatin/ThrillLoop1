export const SCENE_DEFINITIONS = [
  { id: 1, name: "The Invitation", start: 0, end: 5, subtitle: "Setting the stage" },
  { id: 2, name: "Meet the Squad", start: 5, end: 10, subtitle: "Your crew takes center stage" },
  { id: 3, name: "Adventure Preparation", start: 10, end: 15, subtitle: "Gear up & safety check" },
  { id: 4, name: "The POV Experience", start: 15, end: 22, subtitle: "First-person immersion" },
  { id: 5, name: "The Ultimate Thrill", start: 22, end: 27, subtitle: "Peak slow-motion adrenaline" },
  { id: 6, name: "The Final Reveal", start: 27, end: 30, subtitle: "Memories unlocked" }
];

export const ADVENTURES = [
  {
    id: "rafting",
    name: "White Water Rafting",
    tagline: "Conquer the Roaring Rapids",
    shortDesc: "Navigate churning Class IV river rapids, crashing waves, and canyon bends with synchronized squad paddling.",
    location: "Rishikesh & Colorado Gorge (Virtual Canyon)",
    difficulty: "Challenging",
    thrillRating: 8.8,
    duration: "2–3 Hours (Real-World) · 30s POV Loop",
    videoSrc: "./assets/videos/rafting.mp4",
    trailerVideoSrc: "./assets/videos/trailer-rafting.webm",
    trailerTrimStart: 2,
    audioSrc: "./assets/audio/rafting.wav",
    accent: "#29B6F6",
    overview: {
      whatIsIt: "White water rafting is an outdoor water sport where a team navigates an inflatable raft down fast-flowing, turbulent river rapids using paddles.",
      howItWorks: "A certified river guide steers from the stern while the crew sits along the raft's outer tubes, paddling in unison to power through waves, eddies, and boulder gardens.",
      commonLocations: "Mountain gorges and snowmelt rivers such as the Ganges (Rishikesh), Zambezi, Colorado River, and Futaleufú.",
      duringExperience: "You feel cold river spray, sudden drops over hydraulic ledges, rapid-fire paddle commands ('Forward! Back! Get down!'), and calm canyon stretches between rapids.",
      whatToExpect: "High-energy teamwork, soaked gear, roaring water acoustics, and an unforgettable rush after clearing each rapid."
    },
    safety: {
      requiredEquipment: [
        { name: "High-Buoyancy Life Jacket (PFD)", howItWorks: "Closed-cell foam keeps the wearer afloat with head above turbulent aerated water even if thrown from the raft." },
        { name: "Impact-Rated River Helmet", howItWorks: "Hard ABS shell and EVA foam liner absorb shocks from rocks, paddles, or collisions inside the raft." },
        { name: "T-Grip River Paddle", howItWorks: "Lightweight shaft and blade provide propulsion and steering leverage; the T-grip must be held securely to avoid injury." },
        { name: "Throw Bag & Perimeter Grab Line", howItWorks: "Floating polypropylene rope and raft-edge lines enable rapid rescue if a paddler enters the water." }
      ],
      supervision: "Led by certified swift-water guides trained in river reading, rescue throw-bag deployment, and raft flip recovery.",
      procedures: "Mandatory pre-launch safety briefing covering defensive swimming position (feet up, facing downstream), T-grip control, and 'high-side' commands.",
      potentialRisks: "Unexpected ejection into rapids, cold water shock, rock entrapment, or paddle impacts.",
      weatherRestrictions: "Suspended during flash-flood warnings, lightning storms, or unsafe dam-release water levels.",
      healthConsiderations: "Requires moderate upper-body stamina, ability to swim in moving water, and comfort with cold splashes.",
      whoShouldAvoid: "Individuals with severe heart conditions, recent surgeries, or inability to wear a snug PFD.",
      preChecklist: [
        "Secure PFD buckles snug enough that shoulders don't slip up",
        "Fasten helmet chin strap with two-finger clearance",
        "Wear secure water shoes (no loose flip-flops)",
        "Listen carefully to guide paddle commands"
      ]
    },
    stats: {
      thrillRating: 8.8,
      adrenalineFactor: 9.0,
      fearFactor: 7.2,
      difficultyLevel: "Moderate–High (Class III–IV)",
      physicalActivityLevel: "High (Active Paddling)",
      approxDuration: "2–3 Hours"
    },
    fun: {
      excitingMoments: "Dropping nose-first into a 6-foot standing wave as cold spray erupts over the bow.",
      uniqueFeatures: "Every rapid is dynamic—water currents change minute by minute, demanding instant crew synergy.",
      teamworkOpportunities: "Synchronized paddling strokes and calling out obstacles turn friends into a tight river crew.",
      memorableMoments: "Celebrating with high-fives and paddle taps in the calm emerald pool right after a chaotic rapid.",
      whyPeopleEnjoy: "It blends raw natural power with pure team camaraderie."
    },
    sceneCaptions: {
      prep: "Helmets strapped. PFDs locked. The river roars ahead.",
      pov: "Paddles dig deep—crashing through Class IV canyon rapids!",
      thrill: "PEAK SURGE · Riding the vertical drop in slow motion!"
    },
    hotspots: [
      {
        id: "raft-helmet",
        label: "River Helmet",
        category: "Equipment",
        startTime: 10.2,
        endTime: 15.0,
        x: 24,
        y: 38,
        title: "Impact-Rated River Helmet",
        description: "Protects your head from submerged rocks, canyon walls, and stray paddle shafts in turbulent rapids.",
        details: "Features drainage ports so water never weighs down your head, plus a locked chin strap."
      },
      {
        id: "raft-pfd",
        label: "Life Jacket (PFD)",
        category: "Equipment",
        startTime: 11.0,
        endTime: 16.5,
        x: 74,
        y: 46,
        title: "Type V Swift-Water PFD",
        description: "Engineered with extra flotation to keep you buoyant even in aerated, bubbly whitewater.",
        details: "Includes reinforced shoulder straps so guides can pull a swimmer straight back into the raft."
      },
      {
        id: "raft-paddle",
        label: "Rapid Propulsion",
        category: "Technique",
        startTime: 15.5,
        endTime: 22.0,
        x: 50,
        y: 66,
        title: "Synchronized Squad Paddling",
        description: "Forward strokes generate speed faster than the current, allowing the guide to slice cleanly through waves.",
        details: "Always keep one hand over the T-grip to protect teammates from accidental bumps."
      }
    ]
  },
  {
    id: "bungee",
    name: "Bungee Jumping",
    tagline: "Step Off the Edge. Defy Gravity.",
    shortDesc: "Stand on a sky-high suspension platform, count down 3-2-1, and plunge into pure free-fall with elastic rebound.",
    location: "Kawarau Gorge & Alpine Suspension Bridge",
    difficulty: "Extreme",
    thrillRating: 9.7,
    duration: "30 Mins (Real-World) · 30s POV Loop",
    videoSrc: "./assets/videos/bungee-custom.mp4",
    trailerVideoSrc: "./assets/videos/trailer-bungee.webm",
    trailerTrimStart: 14,
    clipMaxSeconds: 30,
    audioSrc: "./assets/audio/bungee.wav",
    accent: "#FF5252",
    overview: {
      whatIsIt: "Bungee jumping is an extreme gravity sport where a jumper leaps from a tall structure while tethered to a calibrated elastic cord.",
      howItWorks: "As you fall, the braided latex cord stretches smoothly to absorb kinetic energy, decelerating you gently before rebounding upward.",
      commonLocations: "Deep river gorges, suspension bridges, cranes, and dramatic cliff platforms worldwide.",
      duringExperience: "An intense heart-pounding walk to the edge, a 3-second countdown, total weightlessness during free-fall, and rhythmic rebounds above the canyon.",
      whatToExpect: "The sharpest adrenaline spike of any adventure, followed by euphoric relief as you bounce beneath the sky."
    },
    safety: {
      requiredEquipment: [
        { name: "Braided Latex Bungee Cord", howItWorks: "Hundreds of individual rubber strands inside a protective sheath stretch up to 300–400% to absorb fall energy." },
        { name: "Ankle & Full-Body Backup Harness", howItWorks: "Dual-redundant locking carabiners connect both ankle cuffs and a waist/chest harness to the cord." },
        { name: "Calibrated Weight Scale", howItWorks: "Every jumper is weighed twice to match cord tension precisely to their body weight and drop height." }
      ],
      supervision: "Operated by certified jump masters using dual-check sign-off protocols before every leap.",
      procedures: "Double-checking harness buckles, weight-to-cord matching, clear-zone verification below, and recovery boat/winch readiness.",
      potentialRisks: "Cord-whip if posture is poor, blood-pressure spike during inversion, or panic at the platform edge.",
      weatherRestrictions: "Paused during high crosswinds, thunderstorms, or poor visibility.",
      healthConsiderations: "Not suitable for individuals with high blood pressure, heart issues, pregnancy, spinal injuries, or detached retinas.",
      whoShouldAvoid: "Anyone with cardiovascular conditions, recent bone/joint surgeries, or severe vertigo.",
      preChecklist: [
        "Empty all pockets and remove loose jewelry or glasses",
        "Verify dual harness + ankle cuff locks with jump master",
        "Keep eyes on the horizon—not straight down—until 3-2-1",
        "Extend arms wide for a clean swan-dive posture"
      ]
    },
    stats: {
      thrillRating: 9.7,
      adrenalineFactor: 9.9,
      fearFactor: 9.5,
      difficultyLevel: "High Mental Courage",
      physicalActivityLevel: "Low–Moderate",
      approxDuration: "20–30 Minutes"
    },
    fun: {
      excitingMoments: "The split second your heels leave the platform and silence turns into rushing wind.",
      uniqueFeatures: "Zero-gravity free-fall combined with dramatic elastic rebounds above a scenic gorge.",
      teamworkOpportunities: "Cheering on your squad from the viewing deck and hyping each other up during the countdown.",
      memorableMoments: "The triumphant roar at the bottom of the first rebound.",
      whyPeopleEnjoy: "It proves you can conquer fear in three seconds flat."
    },
    sceneCaptions: {
      prep: "Dual harnesses locked. 140 meters above the canyon floor.",
      pov: "3... 2... 1... LEAP! Pure vertical free-fall!",
      thrill: "ELASTIC REBOUND · Gravity bends in slow motion!"
    },
    hotspots: [
      {
        id: "bungee-harness",
        label: "Safety Harness",
        category: "Equipment",
        startTime: 10.2,
        endTime: 15.0,
        x: 32,
        y: 55,
        title: "Dual-Redundant Harness System",
        description: "Combines padded ankle cuffs with a full-body backup harness rated for over 20 kN of force.",
        details: "Two independent locking carabiners ensure complete redundancy."
      },
      {
        id: "bungee-cord",
        label: "Elastic Cord",
        category: "Equipment",
        startTime: 15.5,
        endTime: 24.5,
        x: 52,
        y: 28,
        title: "Calibrated Latex Bungee Cord",
        description: "Composed of hundreds of elastic strands that stretch progressively for a smooth deceleration.",
        details: "Matched specifically to your weight before stepping onto the platform."
      }
    ]
  },
  {
    id: "paragliding",
    name: "Paragliding",
    tagline: "Soar Above the Peaks.",
    shortDesc: "Run off a sunlit alpine ridge and glide effortlessly on mountain thermals through clouds and sweeping valleys.",
    location: "Interlaken & Bir Billing Alpine Ridge",
    difficulty: "Beginner-Friendly (Tandem)",
    thrillRating: 8.5,
    duration: "20–45 Mins Flight · 30s POV Loop",
    videoSrc: "./assets/videos/paragliding-custom.mp4",
    trailerVideoSrc: "./assets/videos/trailer-paragliding.webm",
    trailerTrimStart: 12,
    audioSrc: "./assets/audio/paragliding.wav",
    accent: "#40C4FF",
    overview: {
      whatIsIt: "Paragliding is a free-flight air sport where a pilot launches a lightweight, foot-launched fabric wing from a mountain slope.",
      howItWorks: "Air rushing into the wing's front cells inflates it into an aerodynamic airfoil; rising warm air currents (thermals) lift you higher.",
      commonLocations: "Alpine valleys and coastal ridges like Interlaken, Bir Billing, Ölüdeniz, and Queenstown.",
      duringExperience: "A few brisk running steps on takeoff, then sudden silent lift as your feet leave the grass and panoramic mountain ranges open below.",
      whatToExpect: "Peaceful bird's-eye perspectives, crisp mountain air, and optional gentle wingovers."
    },
    safety: {
      requiredEquipment: [
        { name: "Ram-Air Paraglider Wing", howItWorks: "Ripstop nylon cells inflate with ram air pressure to form a stable, steerable glider." },
        { name: "Tandem Harness & Reserve Parachute", howItWorks: "Cradles the passenger comfortably with a built-in back protector and a pilot-accessible reserve chute." },
        { name: "Air-Sport Helmet & Variometer", howItWorks: "Protects during takeoff/landing while the variometer beeps to indicate rising thermal air." }
      ],
      supervision: "Tandem flights are piloted by licensed commercial pilots with hundreds of logged mountain hours.",
      procedures: "Pre-flight line check, wind-sock direction assessment, clear launch run, and radio contact with landing zone.",
      potentialRisks: "Turbulent rotor winds, sudden gusts during takeoff/landing, or cloud-base low visibility.",
      weatherRestrictions: "No flying in rain, storms, excessive wind speeds, or unstable gust fronts.",
      healthConsiderations: "Light jogging ability for 5–10 steps at takeoff; motion-sickness medication advised if sensitive.",
      whoShouldAvoid: "Individuals unable to run a few steps or with severe neck/back fragility.",
      preChecklist: [
        "Wear sturdy ankle-supporting shoes for takeoff and landing",
        "Zip up a windproof jacket—air is cooler at altitude",
        "Confirm leg and chest harness straps are buckled",
        "Keep running until the pilot says 'Sit back!'"
      ]
    },
    stats: {
      thrillRating: 8.5,
      adrenalineFactor: 8.0,
      fearFactor: 6.5,
      difficultyLevel: "Easy (Tandem)",
      physicalActivityLevel: "Low (Brief Launch Run)",
      approxDuration: "30–45 Minutes"
    },
    fun: {
      excitingMoments: "The magical instant your running feet lift off the ridge into open sky.",
      uniqueFeatures: "Completely silent, engine-free flight powered solely by mountain wind and sun.",
      teamworkOpportunities: "Watching your squad's colorful wings soar side-by-side across the same valley.",
      memorableMoments: "Floating eye-level with eagles and drifting past wispy alpine clouds.",
      whyPeopleEnjoy: "It's the closest humans can get to flying like a bird."
    },
    sceneCaptions: {
      prep: "Wing inflated. Harness checked. Wind is right on the ridge.",
      pov: "Airborne! Gliding effortlessly above jagged mountain peaks.",
      thrill: "THERMAL LIFT · Banking through the clouds in slow motion!"
    },
    hotspots: [
      {
        id: "para-wing",
        label: "Paraglider Wing",
        category: "Equipment",
        startTime: 10.2,
        endTime: 22.0,
        x: 50,
        y: 22,
        title: "Ram-Air Paraglider Canopy",
        description: "Zero rigid frame—shaped purely by air pressure flowing into its leading-edge cells.",
        details: "Steered by left and right brake lines that curve the trailing edge."
      },
      {
        id: "para-reserve",
        label: "Harness & Reserve",
        category: "Equipment",
        startTime: 11.5,
        endTime: 16.5,
        x: 34,
        y: 62,
        title: "Pod Harness & Reserve Chute",
        description: "Includes foam/airbag back protection and a hand-deployed reserve parachute.",
        details: "Inspected and repacked on strict annual schedules."
      }
    ]
  },
  {
    id: "ziplining",
    name: "Zip Lining",
    tagline: "Fly Through the Canopy.",
    shortDesc: "Launch off an elevated cliff tower and rocket across a high-tensile steel cable above emerald forests and canyons.",
    location: "Monteverde Cloud Forest & Alpine Gorge",
    difficulty: "Accessible",
    thrillRating: 8.2,
    duration: "1.5 Hours Course · 30s POV Loop",
    videoSrc: "./assets/videos/ziplining.mp4",
    trailerVideoSrc: "./assets/videos/trailer-ziplining.webm",
    trailerTrimStart: 10,
    trailerClips: [
      {
        src: "./assets/videos/trailer-ziplining.webm",
        startAt: 0,
        endAt: 5,
        trimStart: 10,
        trimEnd: 15
      },
      {
        src: "./assets/videos/ziplining.mp4",
        startAt: 5,
        endAt: 15,
        trimStart: 0,
        trimEnd: 10
      }
    ],
    audioSrc: "./assets/audio/ziplining.wav",
    accent: "#66BB6A",
    overview: {
      whatIsIt: "Zip lining propels riders along an inclined steel cable suspended between two elevated platforms using gravity and a wheeled trolley.",
      howItWorks: "Clipped into a dual-pulley trolley with a climbing harness, you step off the launch deck and accelerate up to 60–90 km/h.",
      commonLocations: "Rainforest canopies, mountain valleys, and scenic canyon crossings.",
      duringExperience: "Crisp wind rushing past your helmet, humming steel cable overhead, and treetops blurring beneath your boots.",
      whatToExpect: "Fast, accessible thrills suitable for groups of all experience levels."
    },
    safety: {
      requiredEquipment: [
        { name: "Dual-Sheave Steel Trolley", howItWorks: "High-speed ball-bearing pulleys roll smoothly along the main cable with a secondary safety lanyard." },
        { name: "Climbing Harness & Helmet", howItWorks: "Distributes body weight comfortably at the waist and thighs while protecting the head near platforms." },
        { name: "Automatic Zip-Stop Brake", howItWorks: "Magnetic or spring-loaded arrestor at the landing deck brings riders to a smooth, controlled stop." }
      ],
      supervision: "Trained platform guides at both launch and landing decks manage clipping, spacing, and braking.",
      procedures: "Two-point attachment check before launch, clear-line radio confirmation, and feet-up landing posture.",
      potentialRisks: "Twisting on the line, arriving too fast if braking posture isn't followed, or loose clothing snagging.",
      weatherRestrictions: "Closed during lightning, high gusts, or icy cable conditions.",
      healthConsiderations: "Must meet operator weight limits (typically 35–115 kg) and have no severe back/neck issues.",
      whoShouldAvoid: "Pregnant individuals or those with recent shoulder/spine injuries.",
      preChecklist: [
        "Tie back long hair and tuck in loose drawstrings",
        "Verify dual lanyard clips are locked onto the cable",
        "Keep hands on the trolley handles—never on the bare cable",
        "Lift knees slightly as you approach the landing deck"
      ]
    },
    stats: {
      thrillRating: 8.2,
      adrenalineFactor: 8.1,
      fearFactor: 6.0,
      difficultyLevel: "Beginner-Friendly",
      physicalActivityLevel: "Low–Moderate",
      approxDuration: "60–90 Minutes"
    },
    fun: {
      excitingMoments: "Stepping off the wooden sky-deck as gravity rockets you across the valley.",
      uniqueFeatures: "High-speed panoramic views without needing technical climbing or flight skills.",
      teamworkOpportunities: "Tandem side-by-side cables let friends race each other across the gorge.",
      memorableMoments: "Whooping across the canopy while your squad cheers from the opposite tower.",
      whyPeopleEnjoy: "Instant, pure speed combined with breathtaking forest scenery."
    },
    sceneCaptions: {
      prep: "Trolley locked on steel. Dual lanyards verified.",
      pov: "80 km/h across the emerald canyon canopy!",
      thrill: "CANOPY FLYTHROUGH · Peak velocity in slow motion!"
    },
    hotspots: [
      {
        id: "zip-trolley",
        label: "Cable & Trolley",
        category: "Equipment",
        startTime: 10.5,
        endTime: 22.0,
        x: 50,
        y: 25,
        title: "High-Speed Dual-Pulley Trolley",
        description: "Sealed steel bearings glide effortlessly along aircraft-grade galvanized cable.",
        details: "Paired with a redundant backup tether clipped directly above."
      },
      {
        id: "zip-brake",
        label: "Braking System",
        category: "Safety",
        startTime: 22.5,
        endTime: 26.8,
        x: 72,
        y: 44,
        title: "Progressive Magnetic Brake",
        description: "Automatically decelerates riders smoothly as they reach the landing platform.",
        details: "Eliminates sudden jolts even on high-speed canyon runs."
      }
    ]
  },
  {
    id: "balloon",
    name: "Hot Air Balloon",
    tagline: "Drift Into the Jaipur Sunrise.",
    shortDesc: "Watch giant burners roar to life at dawn and float serenely above Jaipur's Amber Fort and Pink City valleys.",
    location: "Jaipur, Rajasthan (Amber Fort & Pink City)",
    difficulty: "Relaxed",
    thrillRating: 7.4,
    duration: "1 Hour Flight · 30s POV Loop",
    videoSrc: "./assets/videos/balloon-custom.mp4",
    trailerVideoSrc: "./assets/videos/balloon.mp4",
    trailerTrimStart: 0,
    audioSrc: "./assets/audio/balloon.wav",
    accent: "#FFB74D",
    overview: {
      whatIsIt: "Hot air ballooning is a lighter-than-air flight experience where heated air inside a massive nylon envelope lifts a passenger basket into the sky.",
      howItWorks: "Propane burners heat the air inside the envelope; because hot air is less dense than cool morning air, the balloon rises gently and drifts with the wind.",
      commonLocations: "Cappadocia (Turkey), Serengeti, Napa Valley, and Albuquerque.",
      duringExperience: "Early-morning inflation with glowing burners, a feather-soft liftoff, and 360-degree sunrise vistas.",
      whatToExpect: "Tranquil, awe-inspiring views with periodic warm roars from the overhead burner."
    },
    safety: {
      requiredEquipment: [
        { name: "Ripstop Nylon Envelope", howItWorks: "Fire-resistant coated fabric traps heated air; a crown vent allows controlled descent." },
        { name: "Dual Propane Burner System", howItWorks: "Independent twin burners heat the envelope air safely with backup fuel tanks." },
        { name: "Reinforced Wicker Basket", howItWorks: "Flexible woven rattan absorbs landing impacts better than rigid metal frames." }
      ],
      supervision: "Flown by aviation-certified commercial balloon pilots with ground chase crews tracking via GPS.",
      procedures: "Dawn weather briefing, passenger landing-position drill (knees bent, holding interior handles), and chase-crew recovery.",
      potentialRisks: "Bumpy drag landings if surface winds pick up, or burner heat overhead.",
      weatherRestrictions: "Strict calm-wind requirement (typically under 10–12 knots), zero rain or thermal storms.",
      healthConsiderations: "Requires standing for ~1 hour and bending knees during landing.",
      whoShouldAvoid: "Individuals unable to stand unassisted or with severe osteoporosis.",
      preChecklist: [
        "Wear closed-toe shoes and layered morning clothing",
        "Keep a hat handy if sensitive to radiant burner warmth",
        "Hold interior rope handles during landing—never the basket rim",
        "Bend knees slightly when the pilot calls 'Landing position!'"
      ]
    },
    stats: {
      thrillRating: 7.4,
      adrenalineFactor: 6.8,
      fearFactor: 4.5,
      difficultyLevel: "Very Easy",
      physicalActivityLevel: "Low",
      approxDuration: "60 Minutes Flight"
    },
    fun: {
      excitingMoments: "The warm golden glow inside the giant envelope as burners roar at dawn.",
      uniqueFeatures: "Zero wind in your face—because you move at the exact speed of the breeze.",
      teamworkOpportunities: "Sharing a 360° sunrise panorama with your entire squad in one basket.",
      memorableMoments: "Watching dozens of colorful balloons rise together against pink horizon clouds.",
      whyPeopleEnjoy: "Unmatched serenity, beauty, and cinematic magic."
    },
    sceneCaptions: {
      prep: "Envelope inflated. Twin burners roar against the dawn sky.",
      pov: "Drifting silently above golden valleys and morning mist.",
      thrill: "SUNRISE PEAK · Floating through golden hour in slow motion!"
    },
    hotspots: [
      {
        id: "balloon-burner",
        label: "Propane Burner",
        category: "Equipment",
        startTime: 10.5,
        endTime: 19.0,
        x: 50,
        y: 26,
        title: "Twin Propane Burner System",
        description: "Heats the air inside the envelope to generate lift; dual independent circuits provide redundancy.",
        details: "Pilots pulse the burner in short bursts to climb or maintain altitude."
      },
      {
        id: "balloon-basket",
        label: "Wicker Basket",
        category: "Equipment",
        startTime: 19.5,
        endTime: 26.5,
        x: 48,
        y: 72,
        title: "Shock-Absorbing Wicker Basket",
        description: "Woven rattan flexes naturally on touchdown, cushioning passengers during landing.",
        details: "Includes padded interior grab handles for safe landing posture."
      }
    ]
  }
];
