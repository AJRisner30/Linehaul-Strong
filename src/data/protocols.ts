import { TrainingDay, FlatbedWeekConfig } from '../types';
import { rpeToEffort } from '../lib/effortScale';

export const REST_STOP_PROTOCOLS: TrainingDay[] = [
  {
    id: 'day-1',
    dayNumber: 1,
    title: 'The Posture & Pull Fix',
    subtitle: 'Neck relief, back & glute posture reset',
    description:
      'Reverses the classic "linehaul slouch" caused by 11 hours gripping the steering wheel. Focuses on banded pulling, opening tight shoulders, and single-leg balance off the cab steps.',
    targetFocus: 'Upper Back, Shoulders, Tight Driving Hips, Glutes',
    durationMinutes: 18,
    equipmentRequired: ['Medium Resistance Band', 'Lower Cab Step', 'Rig Grab Rail'],
    recommendedTime: 'Post-shift mandatory 30-min break or evening shutdown',
    exercises: [
      {
        id: 'd1-ex1',
        name: 'Banded Horizontal Pull-Aparts',
        targetArea: 'Rear Shoulders & Upper Back',
        equipment: 'Resistance Band',
        rigAnchor: 'Hand-held at chest height (shoulder-width grip)',
        sets: 4,
        repsOrDuration: '15-20 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Do not pull from your wrists. Squeeze your shoulder blades together like you are crushing a soda can between them. Keep ribs down."',
        posturalBenefit:
          'Pulls rounded shoulders back after hundreds of highway miles holding wheel tension.',
        stepGuide: [
          'Grip band at shoulder width with overhand grip and slight bend in elbows.',
          'Inhale into belly, then exhale as you pull fists outward across your chest.',
          'Touch band to chest, squeeze upper back for a full pause.',
          'Slow and controlled return without letting the band snap back.'
        ]
      },
      {
        id: 'd1-ex2',
        name: 'Cab-Step Split Squats',
        targetArea: 'Front Thighs, Glutes & Tight Driving Hips',
        equipment: 'Cab Step',
        rigAnchor: 'Rear foot laces resting on lower cab step or battery box step',
        sets: 3,
        repsOrDuration: '10 reps per leg',
        tempo: 'Slow and controlled',
        restSeconds: 60,
        coachingCue:
          'AJ Risner: "Resting your back foot on the rig step gives a deep, relieving stretch through your driving hip while rebuilding single-leg strength."',
        posturalBenefit:
          'Opens tight hip flexors that lock up from hours in the driver seat working pedals.',
        hazardNote: 'Ensure footwear is oil-free before placing foot on metal cab step.',
        stepGuide: [
          'Stand 2 to 3 feet in front of your truck cab step facing away.',
          'Reach back with one foot and rest toes firmly on the lower step tread.',
          'Lower your torso straight down until front thigh is parallel to asphalt.',
          'Drive through front heel to stand up tall.'
        ]
      },
      {
        id: 'd1-ex3',
        name: 'Rig Mirror Banded Face Pulls',
        targetArea: 'Rear Shoulders & Upper Back Posture',
        equipment: 'Resistance Band',
        rigAnchor: 'Looped around west-coast mirror bracket or cab grab rail (eye height)',
        sets: 3,
        repsOrDuration: '15 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Pull your knuckles back toward your temples, elbows high and wide. Feel the muscles in the back of your shoulders fire."',
        posturalBenefit:
          'Fixes rounded shoulders and forward head tilt from staring through the windshield.',
        stepGuide: [
          'Loop resistance band through the rig grab handle or mirror bracket at eye level.',
          'Step back until moderate tension is felt, palms facing each other.',
          'Pull band straight toward eyes while flaring elbows high and back.',
          'Hold the squeeze for a full second before a slow and controlled release.'
        ]
      },
      {
        id: 'd1-ex4',
        name: 'Rig Grab-Rail Supported Rows',
        targetArea: 'Back, Lats & Spine Support',
        equipment: 'Rig / Grab Rail',
        rigAnchor: 'Two-hand grip on cab exterior grab rail',
        sets: 3,
        repsOrDuration: '12-15 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Use your body angle for resistance. Walk feet closer under the cab to make it harder. Drive your elbows back past your ribs."',
        posturalBenefit:
          'Strengthens the big back muscles to cushion your spine against cab road vibration.',
        stepGuide: [
          'Grip vertical cab grab bar with both hands, feet braced firmly on asphalt.',
          'Lean back until arms are fully extended at a comfortable body angle.',
          'Drive elbows backward, pulling chest toward the grab bar.',
          'Keep your body rigid in a straight line from heels to neck.'
        ]
      }
    ]
  },
  {
    id: 'day-2',
    dayNumber: 2,
    title: 'High-Idle Cardio & Core',
    subtitle: 'Core stability & blood circulation',
    description:
      'Stimulates full-body blood circulation and strengthens the core to protect the lower back without jarring road shocks. Uses sleeper-berth control and commercial drive tires.',
    targetFocus: 'Abs, Obliques, Core & Heart Health',
    durationMinutes: 16,
    equipmentRequired: ['Commercial Tire (Drive or Steer)', 'Sleeper Berth Mattress / Cab Floor', 'Resistance Band'],
    recommendedTime: 'Morning pre-trip inspection or midway fuel stop',
    exercises: [
      {
        id: 'd2-ex1',
        name: 'Sleeper-Berth Dead Bugs',
        targetArea: 'Deep Abs, Core & Lower Back Support',
        equipment: 'Sleeper Berth',
        rigAnchor: 'Flat on sleeper berth mattress or cab bunk',
        sets: 4,
        repsOrDuration: '12 total reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Press your lower back into the mattress so flat that a playing card could not slide under it. Move with steady control."',
        posturalBenefit:
          'Teaches your hips and pelvis to stay balanced, reducing lower back spasms from highway bumps.',
        stepGuide: [
          'Lie flat on back in bunk with arms straight up to ceiling, knees bent 90 degrees.',
          'Exhale and flatten your lower back into the mattress.',
          'Slowly lower right arm behind head and extend left leg out straight without arching your back.',
          'Return to top and alternate smoothly with opposite arm and leg.'
        ]
      },
      {
        id: 'd2-ex2',
        name: 'Drive-Tire Lug Elevated Planks',
        targetArea: 'Core Wall, Shoulders & Back Support',
        equipment: 'Commercial Tire',
        rigAnchor: 'Forearms rested on top tread of tractor drive tire or steer tire',
        sets: 3,
        repsOrDuration: '45-60 seconds hold',
        tempo: 'Slow and controlled hold',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Drive your forearms into the rubber tire tread. Squeeze glutes tight and breathe smoothly into your belly."',
        posturalBenefit:
          'Builds a natural internal back brace that protects your spine when pulling heavy fuel hoses or fifth wheel pins.',
        stepGuide: [
          'Stand in front of tractor drive tire and place forearms onto tire tread.',
          'Step feet back on asphalt until body forms a straight, strong plank.',
          'Tuck tailbone slightly and brace your stomach muscles.',
          'Hold position while breathing steadily for the full duration.'
        ]
      },
      {
        id: 'd2-ex3',
        name: 'Cab-Step High-Idle Step Taps',
        targetArea: 'Calves, Foot Circulation & Heart Engine',
        equipment: 'Cab Step',
        rigAnchor: 'Lower metal cab step / fuel tank rung',
        sets: 4,
        repsOrDuration: '30 sec ON / 30 sec OFF',
        tempo: 'Slow and controlled',
        restSeconds: 30,
        coachingCue:
          'AJ Risner: "Stay light on the balls of your feet. This flushes pooled blood out of your lower legs and gets the heart pumping."',
        posturalBenefit:
          'Wakes up leg circulation and prevents swelling and heavy pedal cramps during long hauls.',
        stepGuide: [
          'Stand facing cab step with arms in a relaxed athletic posture.',
          'Tap right toe to step edge, then switch and tap left toe in a steady alternating rhythm.',
          'Keep knees soft and chest upright.',
          'Keep a smooth, steady pace for all 30 seconds.'
        ]
      },
      {
        id: 'd2-ex4',
        name: 'Mirror-Anchored Core Press & Hold',
        targetArea: 'Side Abs & Anti-Twist Lower Back Shield',
        equipment: 'Resistance Band',
        rigAnchor: 'Mirror bracket or grab rail at mid-chest height',
        sets: 3,
        repsOrDuration: '10 presses + 10 sec hold per side',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "The band is trying to twist you back toward the truck. Resist it completely. Keep your chest squared up."',
        posturalBenefit:
          'Fixes uneven back tension caused by resting your left arm on the window ledge for 600 miles.',
        stepGuide: [
          'Anchor band to mirror mount; step sideways until tension pulls sideways on your hands.',
          'Hold band with both hands against center of chest.',
          'Press hands straight out in front of chest without letting torso twist.',
          'Hold straight out for a beat, then return with slow and controlled motion.'
        ]
      }
    ]
  },
  {
    id: 'day-3',
    dayNumber: 3,
    title: 'Lower Body Strength & Hinge',
    subtitle: 'Glute wake-up, hamstrings & knee relief',
    description:
      'Long hours in the driver seat shut off glutes and shorten hamstrings. Day 3 rebuilds hip strength and lower body stability with bands and truck-anchored movements.',
    targetFocus: 'Hamstrings, Glutes, Thighs & Lower Back',
    durationMinutes: 18,
    equipmentRequired: ['Resistance Band', 'Rig Grab Rail / Bumper', 'Asphalt Ground'],
    recommendedTime: 'Post-drive rest window or mandatory pre-trip',
    exercises: [
      {
        id: 'd3-ex1',
        name: 'Banded Romanian Deadlifts (RDLs)',
        targetArea: 'Hamstrings (back of legs), Glutes & Lower Back',
        equipment: 'Resistance Band',
        rigAnchor: 'Stand with midfoot on band loop, grip both loop ends with hands',
        sets: 4,
        repsOrDuration: '12-15 reps',
        tempo: 'Slow and controlled',
        restSeconds: 60,
        coachingCue:
          'AJ Risner: "Push your hips straight back toward your drive tires while keeping shins upright. Feel the deep stretch through the back of your thighs."',
        posturalBenefit:
          'Restores hip hinge power so you lift heavy landing gear and freight with your hips instead of your lower back.',
        stepGuide: [
          'Place feet hip-width apart standing squarely on the middle of the band.',
          'Hinge forward from hips, grip band ends with hands at mid-shin.',
          'Pull shoulders back, flatten back, push the asphalt away through your heels.',
          'Squeeze glutes at the top without leaning back.'
        ]
      },
      {
        id: 'd3-ex2',
        name: 'Rig Grab-Rail Supported Deep Squats',
        targetArea: 'Hips, Thighs & Knees',
        equipment: 'Rig / Grab Rail',
        rigAnchor: 'Hands holding cab exterior rail for balance support',
        sets: 4,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Holding the grab rail lets you sink into a rock-bottom deep squat without falling backward. Open up those stiff hip joints."',
        posturalBenefit:
          'Lubricates dry knee and hip joints that stiffen up after hours of stationary sitting.',
        stepGuide: [
          'Stand arms-length from cab rail, feet shoulder-width, toes turned slightly out.',
          'Hold rail lightly for balance and sink down into a deep, comfortable squat.',
          'Pause for a beat at the bottom while keeping your chest tall.',
          'Drive through midfoot and heels to stand back up smoothly.'
        ]
      },
      {
        id: 'd3-ex3',
        name: 'Fuel Tank Step Calf Pumps & Toe Raises',
        targetArea: 'Calves, Shins & Ankle Mobility',
        equipment: 'Cab Step',
        rigAnchor: 'Balls of feet on lower fuel tank / cab step rung',
        sets: 3,
        repsOrDuration: '15 calf raises + 15 toe raises',
        tempo: 'Slow and controlled',
        restSeconds: 30,
        coachingCue:
          'AJ Risner: "Let your heels drop below step level for a full calf stretch, then press up onto your toes. Prevents heavy throttle pedal foot cramps."',
        posturalBenefit:
          'Prevents Achilles tendon stiffness and heel pain from continuous pedal pressure.',
        stepGuide: [
          'Stand on edge of cab step with heels hanging free over the edge.',
          'Lower heels down until a deep stretch runs through calves.',
          'Press up onto big toes, holding for a full second.',
          'Turn around on flat ground and pull toes up toward shins for shin pumps.'
        ]
      },
      {
        id: 'd3-ex4',
        name: 'Banded Good Mornings',
        targetArea: 'Hamstrings, Lower Back & Glutes',
        equipment: 'Resistance Band',
        rigAnchor: 'Band looped around upper back/neck, other loop under feet',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Slight bend in your knees. Push your hips straight back as if closing the heavy cab door with your backside."',
        posturalBenefit:
          'Strengthens the muscles holding your spine upright so your back doesn\'t fatigue on long rough roads.',
        stepGuide: [
          'Loop one end of band under feet, loop other end behind neck resting on upper back.',
          'Keep chest proud and eyes looking forward.',
          'Hinge backward at hips with a flat back until upper body is leaned forward.',
          'Drive hips forward to stand straight up.'
        ]
      }
    ]
  },
  {
    id: 'day-4',
    dayNumber: 4,
    title: 'Active Recovery & Mobility',
    subtitle: 'Mid-back relief, sciatic nerve stretch & unwind',
    description:
      'The antidote to grueling linehaul shifts. Clears muscle stiffness, unlocks the mid-back, releases the sciatic nerve, and helps you relax before bunk sleep.',
    targetFocus: 'Mid-Back, Glutes, Sciatic Relief & Relaxation',
    durationMinutes: 15,
    equipmentRequired: ['Trailer Wall / Rig Side', 'Cab Bunk / Step', 'Bodyweight'],
    recommendedTime: 'Pre-bedtime wind down in sleeper berth or lot rest area',
    exercises: [
      {
        id: 'd4-ex1',
        name: 'Trailer Wall Arm Sweeps',
        targetArea: 'Mid-Back & Chest Openers',
        equipment: 'Rig / Grab Rail',
        rigAnchor: 'Standing sideways against smooth trailer panel',
        sets: 3,
        repsOrDuration: '8 sweeps per side',
        tempo: 'Slow and controlled',
        restSeconds: 30,
        coachingCue:
          'AJ Risner: "Trace a huge rainbow across your trailer panel with your fingertips. Follow your hand with your eyes. Breathe into your ribs."',
        posturalBenefit:
          'Restores twisting mobility in the mid-back that gets locked up from static cab posture.',
        stepGuide: [
          'Stand parallel to trailer wall, shoulder and hip a few inches away.',
          'Reach both arms straight forward.',
          'Sweep the inside arm up and back in a wide circular arc across trailer skin.',
          'Rotate chest open toward the sky, then return smoothly.'
        ]
      },
      {
        id: 'd4-ex2',
        name: 'Cab-Step Seated Glute & Sciatic Stretch',
        targetArea: 'Outer Glutes & Sciatic Nerve Relief',
        equipment: 'Cab Step',
        rigAnchor: 'Seated on cab lower step or driver seat edge',
        sets: 3,
        repsOrDuration: '45 seconds hold per leg',
        tempo: 'Slow and controlled hold',
        restSeconds: 30,
        coachingCue:
          'AJ Risner: "Cross your ankle over your opposite knee into a figure-4. Keep your spine tall and hinge your chest forward until you feel the knot release."',
        posturalBenefit:
          'Releases the deep glute muscles that pinch the sciatic nerve during long interstate sitting.',
        stepGuide: [
          'Sit tall on edge of truck cab step with both feet flat on ground.',
          'Cross right ankle over left thigh just above knee.',
          'Gently place hand on right knee to guide it downward.',
          'Hinge chest forward from hips while keeping back straight until stretch is felt in outer hip.'
        ]
      },
      {
        id: 'd4-ex3',
        name: 'Bumper Supported Cat-Cow & Spine Stretch',
        targetArea: 'Entire Spine & Lower Back Relief',
        equipment: 'Rig / Grab Rail',
        rigAnchor: 'Hands resting on front truck bumper or trailer ICC bar',
        sets: 3,
        repsOrDuration: '10 smooth breath cycles',
        tempo: 'Slow and controlled',
        restSeconds: 30,
        coachingCue:
          'AJ Risner: "Move every single joint in your spine. Arch up like an angry cat to decompress your back, then drop belly and lift chest to stretch."',
        posturalBenefit:
          'Pumps refreshing circulation back into spinal discs compressed by diesel road vibrations.',
        stepGuide: [
          'Place hands on bumper or frame rail, feet hip-width, knees soft.',
          'Inhale: drop belly, lift chest and look up smoothly.',
          'Exhale: tuck tailbone under, round back up toward sky, tuck chin to chest.',
          'Finish with a relaxed 15-second hang pushing hips back.'
        ]
      },
      {
        id: 'd4-ex4',
        name: 'Diaphragmatic "Cab Flush" Box Breathing',
        targetArea: 'Stress Relief, Heart Rate Downshift & Sleep Readiness',
        equipment: 'Sleeper Berth',
        rigAnchor: 'Seated in sleeper berth or driver seat with back supported',
        sets: 4,
        repsOrDuration: '4 cycles (4s in - 4s hold - 4s out - 4s hold)',
        tempo: 'Slow and controlled',
        restSeconds: 20,
        coachingCue:
          'AJ Risner: "Heavy traffic and long driving hours spike your stress. This 4-count box breathing instantly calms your nervous system for deep restorative sleep."',
        posturalBenefit:
          'Calms the nervous system and lowers stress hormones, preparing you for quality sleep inside the bunk.',
        stepGuide: [
          'Close eyes and place one hand on chest, one hand on belly.',
          'Inhale through nose for 4 seconds, feeling only belly rise.',
          'Hold breath calmly for 4 seconds.',
          'Exhale smoothly through parted lips for 4 seconds.',
          'Hold lungs empty for 4 seconds before next breath.'
        ]
      }
    ]
  }
];

export const LIGHT_DB_PROTOCOLS: TrainingDay[] = [
  {
    id: 'db-1',
    dayNumber: 1,
    title: 'Full Body Armor & Postural Reset',
    subtitle: 'Sleeper berth or lot asphalt • Simple dumbbell routine',
    description:
      'Engineered for drivers carrying a single light pair of dumbbells (10-25 lbs). Counteracts the spinal compression and rounded shoulders of long shifts through simple, controlled compound lifts.',
    targetFocus: 'Thighs, Glutes, Back, Shoulders & Core',
    durationMinutes: 20,
    equipmentRequired: ['Light Dumbbells (10-25 lbs)', 'Flat Ground or Cab Step'],
    recommendedTime: 'Post-shift shutdown or afternoon rest break',
    exercises: [
      {
        id: 'db1-ex1',
        name: 'Light DB Goblet Squats with Bottom Pause',
        targetArea: 'Thighs, Glutes & Hip Alignment',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Flat ground beside the rig or on sleeper bunk floor',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 50,
        coachingCue:
          'AJ Risner: "Hold the dumbbell vertical against your chest. Sink down until thighs are parallel to ground. A brief pause at the bottom wakes up hip stabilizers without needing heavy weight."',
        posturalBenefit:
          'Opens tight hips and relieves lower back pressure caused by road vibration.',
        hazardNote: 'Keep feet flat on pavement; do not let heels lift.',
        stepGuide: [
          'Hold one dumbbell vertically with both hands under your chin.',
          'Feet shoulder-width apart, toes turned out slightly.',
          'Lower down with slow and controlled motion into a squat.',
          'Pause for a second at the bottom with chest tall.',
          'Drive through heels to stand back up, squeezing glutes at the top.'
        ]
      },
      {
        id: 'db1-ex2',
        name: 'Single-Arm DB Step/Bumper Rows',
        targetArea: 'Back, Upper Back & Shoulders',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Non-working hand braced on cab lower step, fuel tank strap, or bumper',
        sets: 3,
        repsOrDuration: '12 reps per arm',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Pull your elbow toward your back hip pocket like starting a lawnmower. Squeeze your shoulder blade flat against your back."',
        posturalBenefit:
          'Directly pulls rounded shoulders back after hours gripping the steering wheel.',
        stepGuide: [
          'Place one hand firmly on the truck cab step or bumper for flat-back support.',
          'Hold dumbbell in opposite hand hanging straight down under shoulder.',
          'Pull elbow back toward hip, keeping arm close to ribs.',
          'Pause and squeeze upper back for a second, then lower with slow and controlled pace.'
        ]
      },
      {
        id: 'db1-ex3',
        name: 'Light DB Romanian Deadlift to Shrug',
        targetArea: 'Hamstrings, Glutes & Upper Back',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Asphalt beside drive tires',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Hinge backward from your hips like trying to tap your trailer mudflap with your backside. Stand up and finish with a smooth shoulder shrug."',
        posturalBenefit:
          'Strengthens the back of your thighs and neck to relieve steering stiffness.',
        stepGuide: [
          'Stand tall holding a dumbbell in each hand in front of thighs.',
          'Slight bend in knees, push hips back, sliding dumbbells down shins until you feel a hamstring stretch.',
          'Keep your back flat and straight.',
          'Drive hips forward to stand, then shrug shoulders up toward ears for a clean squeeze.'
        ]
      },
      {
        id: 'db1-ex4',
        name: 'Standing DB Shoulder Press with Twist',
        targetArea: 'Shoulders, Upper Back & Posture',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Beside driver door or sleeper berth',
        sets: 3,
        repsOrDuration: '10 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Start with palms facing you, then smoothly rotate out and press overhead. This keeps your shoulder joints healthy and moving freely."',
        posturalBenefit:
          'Strengthens shoulders and eases steering stiffness without chewing up your joints.',
        stepGuide: [
          'Hold dumbbells at chin height with palms facing your chest.',
          'As you press upward, rotate palms forward so they face front at the top.',
          'Pause briefly overhead without arching lower back.',
          'Lower down with slow and controlled motion back to chin level.'
        ]
      },
      {
        id: 'db1-ex5',
        name: 'Single-Arm DB Suitcase Carry March',
        targetArea: 'Side Abs, Core Stability & Grip',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Perimeter walkway along trailer or parking stall',
        sets: 3,
        repsOrDuration: '45 seconds per side',
        tempo: 'Slow and controlled',
        restSeconds: 30,
        coachingCue:
          'AJ Risner: "Hold the dumbbell in one hand only. Stand tall and don\'t lean sideways—walk like you have a steel rod through your spine."',
        posturalBenefit:
          'Builds core stiffness that protects your spine when lifting heavy hoods or dolly cranks.',
        stepGuide: [
          'Hold one dumbbell in right hand by your side like carrying a heavy toolbox.',
          'Brace core, square shoulders, and walk in a steady march.',
          'Keep your torso completely vertical with zero leaning.',
          'Switch hands after 45 seconds and repeat on opposite side.'
        ]
      }
    ]
  },
  {
    id: 'db-2',
    dayNumber: 2,
    title: 'The 15-Minute Asphalt Flush',
    subtitle: 'Circulation & energy boost during 30-min break',
    description:
      'A time-efficient circuit that gets your heart beating, pumps blood out of stagnant legs, and recharges alertness during mandatory 30-minute DOT breaks.',
    targetFocus: 'Legs, Shoulders, Upper Back & Heart Engine',
    durationMinutes: 15,
    equipmentRequired: ['Light Dumbbells (10-25 lbs)'],
    recommendedTime: 'Mandatory 30-minute DOT rest break',
    exercises: [
      {
        id: 'db2-ex1',
        name: 'Light DB Reverse Lunges',
        targetArea: 'Thighs, Glutes & Tight Driving Hips',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Clear lot asphalt beside tractor fuel tanks',
        sets: 3,
        repsOrDuration: '10 reps per leg',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Step back smoothly and lower your back knee until it hovers just above the pavement. Feel the front hip open up."',
        posturalBenefit:
          'Stretches tight driving hips that remain bent for hours in the driver seat.',
        stepGuide: [
          'Hold dumbbells by sides with neutral grip.',
          'Take a controlled step backward with one leg.',
          'Lower down until front thigh is parallel to ground.',
          'Drive through front heel to return to standing.'
        ]
      },
      {
        id: 'db2-ex2',
        name: 'Light DB Clean & Push Press',
        targetArea: 'Full Body, Shoulders & Heart Rate',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Asphalt beside front steer tires',
        sets: 4,
        repsOrDuration: '10 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Bring the dumbbells smoothly to your shoulders, then use a slight knee dip to press them overhead. Smooth and steady."',
        posturalBenefit:
          'Gets fresh oxygen and blood pumping through the brain to fight highway drowsiness.',
        stepGuide: [
          'Hold dumbbells hanging by knees with flat back.',
          'Stand up tall, bringing weights to your shoulders.',
          'Dip knees slightly and press weights overhead.',
          'Lower back to shoulders and down with slow and controlled motion.'
        ]
      },
      {
        id: 'db2-ex3',
        name: 'Bent-Over DB Rear Delt Flyes',
        targetArea: 'Rear Shoulders & Upper Back',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Beside truck cab',
        sets: 3,
        repsOrDuration: '15 reps',
        tempo: 'Slow and controlled',
        restSeconds: 30,
        coachingCue:
          'AJ Risner: "Keep your back flat. Raise dumbbells wide like wings and squeeze your upper back. This directly pulls rounded shoulders back."',
        posturalBenefit:
          'Reverses forward slouching and opens chest for easier breathing.',
        stepGuide: [
          'Hinge at hips with flat back, torso leaned forward.',
          'Dumbbells hang below chest with slight bend in elbows.',
          'Raise weights out to sides in a wide arc until level with back.',
          'Pinch shoulder blades together for a second, then lower with control.'
        ]
      },
      {
        id: 'db2-ex4',
        name: 'Light DB High Pulls from Knee',
        targetArea: 'Upper Back, Traps & Grip',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Asphalt beside cab step',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 30,
        coachingCue:
          'AJ Risner: "Lead with your elbows. Keep elbows higher than wrists as the dumbbells rise toward your chest."',
        posturalBenefit:
          'Improves upper-back strength and builds grip endurance for handling heavy cargo straps.',
        stepGuide: [
          'Hold dumbbells in front of thighs with overhand grip.',
          'Dip hips slightly, then pull elbows up and wide toward chest height.',
          'Keep weights close to body throughout.',
          'Lower smoothly back to thighs.'
        ]
      }
    ]
  },
  {
    id: 'db-3',
    dayNumber: 3,
    title: 'Sleeper Berth Core & Bunk Routine',
    subtitle: 'Zero outdoor space required • 100% in-cab or sleeper bunk',
    description:
      'Created specifically for severe winter weather, rain, or crowded truck stops. Done entirely on your sleeper berth mattress or cab floor with light dumbbells.',
    targetFocus: 'Chest, Arms, Abs & Core Stability',
    durationMinutes: 16,
    equipmentRequired: ['Light Dumbbells (10-25 lbs)', 'Sleeper Berth Mattress / Cab Floor'],
    recommendedTime: 'Bad weather shutdown or late night bunk routine',
    exercises: [
      {
        id: 'db3-ex1',
        name: 'Sleeper Bunk DB Floor Press',
        targetArea: 'Chest, Front Shoulders & Triceps',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Lying flat on sleeper berth mattress or cab floor mat',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "The bunk mattress protects your shoulders from hyperextending. Press up smoothly, lock your elbows, and keep your abs braced."',
        posturalBenefit:
          'Safe chest pressing that builds pushing strength without straining delicate shoulder joints.',
        stepGuide: [
          'Lie flat on back on the sleeper mattress with knees bent and feet flat.',
          'Hold dumbbells above chest.',
          'Lower arms until elbows gently touch the mattress.',
          'Pause for a beat, then press weights back up over chest.'
        ]
      },
      {
        id: 'db3-ex2',
        name: 'Light DB Pullover & Chest Stretch',
        targetArea: 'Ribcage, Lats & Upper Back',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Sleeper berth mattress',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 40,
        coachingCue:
          'AJ Risner: "As the dumbbell lowers behind your head, take a deep belly breath. Feel your entire ribcage stretch and expand."',
        posturalBenefit:
          'Releases tight back muscles and opens up shallow chest breathing caused by sitting.',
        stepGuide: [
          'Lie on bunk holding one dumbbell vertically with both hands over chest.',
          'Keep slight bend in elbows and slowly lower dumbbell back over head.',
          'Inhale deeply into belly at the stretch position.',
          'Pull dumbbell smoothly back over chest while exhaling.'
        ]
      },
      {
        id: 'db3-ex3',
        name: 'Bunk Edge Seated DB Shoulder Press',
        targetArea: 'Shoulders & Core Posture',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Seated tall on sleeper berth edge or floor with legs straight',
        sets: 3,
        repsOrDuration: '10 reps',
        tempo: 'Slow and controlled',
        restSeconds: 45,
        coachingCue:
          'AJ Risner: "Sitting flat with legs extended stops you from leaning back or cheating. All the work comes from your shoulders and core."',
        posturalBenefit:
          'Teaches your spine to stay upright and strengthens shoulders for steering control.',
        stepGuide: [
          'Sit on sleeper berth floor with legs extended out front.',
          'Hold dumbbells at shoulder level, sitting tall with chest out.',
          'Press dumbbells straight overhead without leaning back.',
          'Lower to shoulders with slow and controlled motion.'
        ]
      },
      {
        id: 'db3-ex4',
        name: 'Seated DB Torso Rotations',
        targetArea: 'Side Abs & Core Shield',
        equipment: 'Light Dumbbells',
        rigAnchor: 'Sleeper bunk mattress',
        sets: 3,
        repsOrDuration: '14 total rotations',
        tempo: 'Slow and controlled',
        restSeconds: 30,
        coachingCue:
          'AJ Risner: "Turn your shoulders with the dumbbell, not just your hands. Keeps your back strong for climbing 3-point in and out of the rig."',
        posturalBenefit:
          'Protects your lower back from twisting strains when handling cargo doors or landing gear.',
        stepGuide: [
          'Sit on sleeper mattress with knees bent, feet flat.',
          'Hold one light dumbbell with both hands at chest level, leaning torso back slightly.',
          'Rotate torso smoothly to right side, then rotate across to left side.',
          'Keep movement slow and controlled without swinging.'
        ]
      }
    ]
  }
];

export const ROAD_WARRIOR_PROTOCOLS: TrainingDay[] = [
  {
    id: 'rw-1',
    dayNumber: 1,
    title: 'Posterior Chain & Posture Focus',
    subtitle: 'Commercial Gym / Planet Fitness • Back, Glutes & Posture',
    description:
      'Objective: Reverse the "slouched" driving posture by strengthening the back and glutes. Counteracts tight hip flexors and rounded steering-wheel shoulders.',
    targetFocus: 'Back, Glutes, Hamstrings, Chest & Core',
    durationMinutes: 40,
    equipmentRequired: ['Dumbbell or Kettlebell', 'Seated Cable Row', 'Smith Machine', 'Incline Bench', 'Mat'],
    recommendedTime: 'Day 1 of 3-Day Split (e.g. Monday layover or 10-hr reset)',
    exercises: [
      {
        id: 'rw1-ex1',
        name: 'Goblet Squats (with Dumbbell or Kettlebell)',
        targetArea: 'Glutes, Quads & Upright Posture',
        equipment: 'Dumbbells',
        rigAnchor: 'Commercial Gym Floor / DB Area',
        sets: 3,
        repsOrDuration: '10-12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 75,
        coachingCue:
          'AJ Risner: "Cup the dumbbell vertically under your chin. Push knees out over toes, keep chest tall, and drive through heels to stand. Why: Wakes up glutes and quads while keeping the torso upright."',
        posturalBenefit:
          'Wakes up glutes and quads while keeping the torso upright.',
        stepGuide: [
          'Hold a dumbbell or kettlebell vertically against your chest with both hands.',
          'Stand with feet shoulder-width apart, toes turned slightly outward.',
          'Hinge hips back and bend knees, sinking down until thighs are parallel to floor.',
          'Pause for a second with an upright chest, then drive through heels to stand.'
        ]
      },
      {
        id: 'rw1-ex2',
        name: 'Seated Cable Rows',
        targetArea: 'Mid-Back, Upper Back & Rear Shoulders',
        equipment: 'Cable Machine',
        rigAnchor: 'Seated Cable Row Station (V-Bar or Neutral Grip Handle)',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 75,
        coachingCue:
          'AJ Risner: "Focus on squeezing shoulder blades together. Do not pull with just your arms—initiate with your back. Why: Pulls shoulders back and strengthens the mid-back."',
        posturalBenefit:
          'Pulls shoulders back and strengthens the mid-back. Focus on squeezing shoulder blades together.',
        stepGuide: [
          'Sit at the low cable row station with knees slightly bent and feet placed on the footplates.',
          'Grasp the handle with arms extended, sit tall with a flat back and proud chest.',
          'Pull handle into your midsection by driving elbows back, squeezing shoulder blades together.',
          'Hold the squeeze for a second, then return with slow and controlled motion.'
        ]
      },
      {
        id: 'rw1-ex3',
        name: 'Smith Machine Romanian Deadlifts (RDLs)',
        targetArea: 'Hamstrings (back of legs) & Glutes',
        equipment: 'Smith Machine',
        rigAnchor: 'Smith Machine Barbell (Set at mid-thigh height)',
        sets: 3,
        repsOrDuration: '10-12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 90,
        coachingCue:
          'AJ Risner: "Keep a slight bend in your knees. Push your hips back as if tapping a wall behind you. Do not round your lower back. Why: Stretches and strengthens the hamstrings and glutes, which get compressed while sitting."',
        posturalBenefit:
          'Stretches and strengthens the hamstrings and glutes, which get compressed while sitting.',
        stepGuide: [
          'Stand inside Smith Machine with bar unlocked at thigh level, feet hip-width apart.',
          'Brace core and push hips backward while sliding bar down along your shins.',
          'Lower bar until you feel a deep hamstring stretch with a flat spine.',
          'Drive hips forward and squeeze glutes hard to stand up tall.'
        ]
      },
      {
        id: 'rw1-ex4',
        name: 'Dumbbell Incline Bench Press',
        targetArea: 'Chest, Shoulders & Arms',
        equipment: 'Dumbbells',
        rigAnchor: 'Adjustable Bench (Set to 30-degree incline)',
        sets: 3,
        repsOrDuration: '10 reps',
        tempo: 'Slow and controlled',
        restSeconds: 75,
        coachingCue:
          'AJ Risner: "Set bench to a moderate 30-degree incline. Keep elbows at a 45-degree angle to your body. Why: Works the chest and shoulders without putting too much strain on the rotator cuffs."',
        posturalBenefit:
          'Works the chest and shoulders without putting too much strain on the rotator cuffs.',
        stepGuide: [
          'Set adjustable bench to a 30-degree incline. Sit back holding dumbbells on your thighs.',
          'Bring dumbbells to shoulder level and lie back, planting feet firmly on the floor.',
          'Lower weights with slow and controlled motion until dumbbells reach chest level.',
          'Press back up smoothly to full extension without banging weights together.'
        ]
      },
      {
        id: 'rw1-ex5',
        name: 'Planks',
        targetArea: 'Core & Lower Back Shield',
        equipment: 'Bodyweight',
        rigAnchor: 'Gym Mat / Floor',
        sets: 3,
        repsOrDuration: '30-45 seconds',
        tempo: 'Slow and controlled hold',
        restSeconds: 50,
        coachingCue:
          'AJ Risner: "Tighten your glutes and pull your stomach muscles tight. Breathe steadily. Why: A strong core acts as a natural back brace for long drives."',
        posturalBenefit:
          'A strong core acts as a natural back brace for long drives.',
        stepGuide: [
          'Lie on a gym mat with forearms flat on floor, elbows under shoulders.',
          'Raise body onto forearms and toes, forming a straight line from heels to head.',
          'Squeeze glutes and brace your stomach muscles firmly.',
          'Hold the position without letting your hips sag or hike up.'
        ]
      }
    ]
  },
  {
    id: 'rw-2',
    dayNumber: 2,
    title: 'Mobility, Unilateral Balance & Core',
    subtitle: 'Commercial Gym / Planet Fitness • Single-Leg Balance & Anti-Twist Core',
    description:
      'Objective: Balance the body\'s uneven usage from driving (e.g., working pedals). Unlocks tight hip flexors and strengthens the upper back and shoulders.',
    targetFocus: 'Legs, Hip Flexors, Lats, Shoulders, Hamstrings & Core',
    durationMinutes: 42,
    equipmentRequired: ['Dumbbells', 'Lat Pulldown Machine or Cable', 'Leg Curl Machine', 'Cable Machine'],
    recommendedTime: 'Day 2 of 3-Day Split (e.g. Wednesday rest stop or gym stopover)',
    exercises: [
      {
        id: 'rw2-ex1',
        name: 'Dumbbell Walking Lunges or Stationary Split Squats',
        targetArea: 'Tight Hip Flexors, Quads & Single-Leg Balance',
        equipment: 'Dumbbells',
        rigAnchor: 'Gym Floor / Dumbbell Lane',
        sets: 3,
        repsOrDuration: '10 reps per leg',
        tempo: 'Slow and controlled',
        restSeconds: 75,
        coachingCue:
          'AJ Risner: "Take long, smooth strides. Lower your back knee until it hovers an inch above the floor. Why: Stretches tight hip flexors while building single-leg stability."',
        posturalBenefit:
          'Stretches tight hip flexors while building single-leg stability.',
        stepGuide: [
          'Hold a pair of dumbbells at your sides with arms straight and shoulders back.',
          'Step forward with your lead leg and lower straight down until back knee is just above floor.',
          'Drive through front heel to step into the next stride or return to start.',
          'Perform 10 reps on each leg with an upright chest.'
        ]
      },
      {
        id: 'rw2-ex2',
        name: 'Lat Pulldowns (Machine or Cable)',
        targetArea: 'Upper Back, Lats & Spinal Decompression',
        equipment: 'Cable Machine',
        rigAnchor: 'Lat Pulldown Machine (Wide Overhand Grip Bar)',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 75,
        coachingCue:
          'AJ Risner: "Grip wide. Pull your shoulders down away from your ears, bring bar to upper chest, and let the weights give you a gentle spine stretch at the top. Why: Decompresses the spine and builds upper back width."',
        posturalBenefit:
          'Decompresses the spine and builds upper back width.',
        stepGuide: [
          'Sit at lat pulldown station with thighs secured under roller pads.',
          'Grip wide bar with an overhand grip wider than shoulder width.',
          'Pull bar smoothly down to your collarbones while leaning back slightly.',
          'Squeeze back for a second, then slowly control bar back up for a full stretch overhead.'
        ]
      },
      {
        id: 'rw2-ex3',
        name: 'Dumbbell Shoulder Press (Seated)',
        targetArea: 'Shoulders & Steering Posture',
        equipment: 'Dumbbells',
        rigAnchor: 'Upright Seated Bench (90-degree back support)',
        sets: 3,
        repsOrDuration: '10 reps',
        tempo: 'Slow and controlled',
        restSeconds: 75,
        coachingCue:
          'AJ Risner: "Sit tall with your lower back supported by the seat pad. Press dumbbells up without clanging them at the top. Why: Strengthens the shoulders for better steering control and posture."',
        posturalBenefit:
          'Strengthens the shoulders for better steering control and posture.',
        stepGuide: [
          'Sit on an upright bench holding dumbbells at shoulder level with palms facing forward.',
          'Brace core and plant feet flat on the floor.',
          'Press dumbbells straight overhead until arms are extended.',
          'Lower weights with slow and controlled motion back to ear level.'
        ]
      },
      {
        id: 'rw2-ex4',
        name: 'Leg Curl Machine',
        targetArea: 'Hamstrings (back of thighs)',
        equipment: 'Commercial Gym',
        rigAnchor: 'Seated or Lying Hamstring Leg Curl Machine',
        sets: 3,
        repsOrDuration: '12-15 reps',
        tempo: 'Slow and controlled',
        restSeconds: 60,
        coachingCue:
          'AJ Risner: "Curl the pad all the way toward your glutes, squeeze for a second, and resist on the way back down. Why: Isolates the hamstrings."',
        posturalBenefit:
          'Isolates the hamstrings.',
        stepGuide: [
          'Adjust machine pad so it rests comfortably against the back of your lower calves.',
          'Grip machine handles and keep your hips down in the seat.',
          'Curl weight toward your glutes through full range of motion.',
          'Pause at peak squeeze, then slowly extend legs back with slow and controlled control.'
        ]
      },
      {
        id: 'rw2-ex5',
        name: 'Pallof Press (using Cable Machine)',
        targetArea: 'Anti-Rotation Core & Lower Back Protection',
        equipment: 'Cable Machine',
        rigAnchor: 'Adjustable Cable Column (Chest height with single handle or D-ring)',
        sets: 3,
        repsOrDuration: '10 reps per side',
        tempo: 'Slow and controlled',
        restSeconds: 50,
        coachingCue:
          'AJ Risner: "Stand sideways to the cable. Press the handle straight out from your chest and hold it still. Fight the cable\'s pull. Why: An anti-rotation core exercise. It teaches the core to resist twisting, directly protecting the lower back."',
        posturalBenefit:
          'An anti-rotation core exercise. It teaches the core to resist twisting, directly protecting the lower back.',
        stepGuide: [
          'Set cable pulley to mid-chest height. Stand sideways to machine holding handle against chest with both hands.',
          'Take a couple steps away to create cable tension. Soften knees and brace stomach.',
          'Press handle straight out in front of chest; hold still against the twisting pull.',
          'Slowly bring hands back to chest. Complete 10 reps, then turn around and do the other side.'
        ]
      }
    ]
  },
  {
    id: 'rw-3',
    dayNumber: 3,
    title: 'Strength & Lower Back Protection',
    subtitle: 'Commercial Gym / Planet Fitness • Compound Strength & Spine Armor',
    description:
      'Objective: Build overall functional strength with a mix of compound movements. Replaces heavy barbell squats with Planet Fitness friendly machines and hangs for spinal decompression.',
    targetFocus: 'Thighs, Chest, Back, Lower Back Muscles & Abs',
    durationMinutes: 44,
    equipmentRequired: ['Smith Machine or Leg Press', 'Dumbbells & Flat Bench', 'Hyperextension Bench', 'Pull-Up Bar or Captain\'s Chair'],
    recommendedTime: 'Day 3 of 3-Day Split (e.g. Friday post-haul or weekend layover)',
    exercises: [
      {
        id: 'rw3-ex1',
        name: 'Smith Machine Squats or Leg Press',
        targetArea: 'Thighs & Glutes',
        equipment: 'Smith Machine',
        rigAnchor: 'Smith Machine or 45-Degree Leg Press Sled',
        sets: 3,
        repsOrDuration: '10 reps',
        tempo: 'Slow and controlled',
        restSeconds: 105,
        coachingCue:
          'AJ Risner: "On the Smith machine, place your feet 3 to 4 inches forward of the bar. This takes strain off knees and puts the work directly into your hips. Why: Replaces traditional barbell heavy leg work (ideal for Planet Fitness limitations)."',
        posturalBenefit:
          'Replaces traditional barbell heavy leg work (ideal for Planet Fitness limitations).',
        stepGuide: [
          'Position Smith machine bar across upper back, feet shoulder-width and slightly forward.',
          'Rotate bar to unrack, inhale into belly, and descend smoothly until thighs reach parallel.',
          'Pause for a beat at the bottom with upright chest.',
          'Drive through mid-foot and heels to stand back up.'
        ]
      },
      {
        id: 'rw3-ex2',
        name: 'Dumbbell Flat Bench Press',
        targetArea: 'Chest & Triceps',
        equipment: 'Dumbbells',
        rigAnchor: 'Flat Workout Bench',
        sets: 3,
        repsOrDuration: '10 reps',
        tempo: 'Slow and controlled',
        restSeconds: 75,
        coachingCue:
          'AJ Risner: "Plant both feet flat on the floor. Lower the weights with control and press up smooth. Why: Standard chest and tricep strength."',
        posturalBenefit:
          'Standard chest and tricep strength.',
        stepGuide: [
          'Sit on flat bench with dumbbells resting on thighs. Lie back, bringing weights to chest level.',
          'Feet flat on the floor, shoulder blades pulled back into bench.',
          'Lower weights smoothly with elbows at a 45-degree angle until level with chest.',
          'Press weights back up over chest to full extension.'
        ]
      },
      {
        id: 'rw3-ex3',
        name: 'Single-Arm Dumbbell Rows',
        targetArea: 'Back & Core Stability',
        equipment: 'Dumbbells',
        rigAnchor: 'Flat Bench (One hand and knee supported)',
        sets: 3,
        repsOrDuration: '10 reps per arm',
        tempo: 'Slow and controlled',
        restSeconds: 60,
        coachingCue:
          'AJ Risner: "Support your torso with one hand and knee on the bench. Pull the dumbbell back toward your hip pocket. Why: Isolates each side of the back and forces the core to stabilize the torso."',
        posturalBenefit:
          'Isolates each side of the back and forces the core to stabilize the torso.',
        stepGuide: [
          'Place left knee and left hand on bench, torso flat like a table, right foot on floor.',
          'Hold dumbbell in right hand with arm hanging straight down.',
          'Pull dumbbell up toward your hip, keeping elbow close to side.',
          'Squeeze your back at the top for a second, then lower with slow and controlled motion.'
        ]
      },
      {
        id: 'rw3-ex4',
        name: 'Back Extensions (Hyperextension Bench)',
        targetArea: 'Lower Back Muscles & Glutes',
        equipment: 'Commercial Gym',
        rigAnchor: '45-Degree or Horizontal Hyperextension Bench',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 60,
        coachingCue:
          'AJ Risner: "Adjust pad so your hips can hinge. Lower down, then raise your upper body until your body forms a straight line. Do not hyperextend or fling your neck back. Why: Directly targets and strengthens the lower back muscles (erector spinae) to prevent driving fatigue."',
        posturalBenefit:
          'Directly targets and strengthens the lower back muscles (erector spinae) to prevent driving fatigue.',
        stepGuide: [
          'Step into hyperextension bench with heels locked under rear pads and hips against front pads.',
          'Cross arms over chest and hinge forward at the hips toward the floor.',
          'Engage lower back and glutes to lift torso until your body forms a straight line.',
          'Hold for a second, then lower down with slow and controlled motion.'
        ]
      },
      {
        id: 'rw3-ex5',
        name: 'Hanging Leg Raises (or Knee Tucks on the Captain\'s Chair)',
        targetArea: 'Lower Abs & Spinal Decompression Stretch',
        equipment: 'Commercial Gym',
        rigAnchor: 'Pull-Up Bar or Captain\'s Chair Dip Tower',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Slow and controlled',
        restSeconds: 50,
        coachingCue:
          'AJ Risner: "Let your dead hang stretch your spine. Curl your knees up toward your chest by tucking your pelvis upward instead of swinging your legs. Why: Targets the lower abs and provides spinal decompression (stretch) while hanging."',
        posturalBenefit:
          'Targets the lower abs and provides spinal decompression (stretch) while hanging.',
        stepGuide: [
          'Hang from a pull-up bar with overhand grip or rest forearms on Captain\'s chair pads.',
          'Let legs hang straight down, feeling your spine stretch and lengthen.',
          'Curl knees up toward chest by curling your hips upward.',
          'Lower legs back down with slow and controlled motion without swinging.'
        ]
      }
    ]
  }
];

export const ROAD_WARRIOR_TIPS = {
  title: 'Linehaul Strong: Road Warrior Driver Quick Tips',
  frequencyNote: 'Train 3 days a week with at least one rest day between sessions (e.g., Monday, Wednesday, Friday).',
  restPeriodsNote: 'Resting between sets is crucial for recovery. Stick to the suggested rest times to keep the workout efficient and effective.',
  warmupProtocol: {
    title: 'Mandatory Pre-Workout Warm-Up (5-10 Minutes)',
    description: 'Driving keeps joints stiff. Spend 5-10 minutes warming up to prevent injury.',
    cardioNote: 'Cardio: 5 minutes on the elliptical or stair stepper to promote blood flow.',
    steps: [
      { name: 'Cardio Primer', detail: '5 minutes on the elliptical or stair stepper to promote blood flow.' },
      { name: 'Arm Circles', detail: '10 forward, 10 backward to mobilize shoulders and rotator cuffs.' },
      { name: 'Torso Twists', detail: '10 each side to loosen the back after sitting in the cab.' },
      { name: 'Bodyweight Squats', detail: '15 reps to open the hips and wake up glutes.' }
    ]
  },
  gymSpecifics: [
    {
      title: 'Use the 30-Minute Circuit Room',
      icon: 'zap',
      tip: 'If short on time, use the dedicated 30-Minute Express Circuit room. It combines resistance machines with step boxes for a quick full-body routine.'
    },
    {
      title: 'Stretch Post-Workout',
      icon: 'shield',
      tip: 'Before getting back in the vehicle, spend 5 minutes stretching. Focus heavily on stretching the chest in a doorway/rack and doing standing quad/hip flexor stretches.'
    },
    {
      title: 'HydroMassage',
      icon: 'bed',
      tip: 'If holding a PF Black Card, utilize the HydroMassage beds or massage chairs post-workout to loosen up a stiff lower back after a long route.'
    }
  ]
};

export const FOUNDER_PROFILE = {
  name: 'AJ Risner',
  email: 'risnerathletics@gmail.com',
  credentials: 'ISSA Elite Trainer, CPT, Certified Strength & Conditioning Specialist',
  militaryBackground: 'Military Motor Transport (88M) Veteran',
  commercialExperience: 'Commercial Heavy Haul & Hazmat Linehaul Operator',
  quote:
    'The road will break your posture and drain your engine if you let it. We train with the rig, we master recovery, and we stay combat-ready for the long haul.',
  coachingProgram: {
    title: '1-on-1 Driver Tactical Human Performance',
    email: 'risnerathletics@gmail.com',
    responseSla: 'Direct reply from Coach AJ within 24-48 hours between road shifts',
    description:
      'Personalized remote coaching designed for linehaul and OTR drivers: individualized programming around your specific cab layout, trailer types, shift schedules, custom running coaching (available separately 1-on-1 upon request), and truck stop nutrition strategy.'
  },
  pillars: [
    {
      title: 'Zero Gym Dependency',
      description: 'You carry everything you need: your bodyweight, your rig frame, a single band, or a light pair of dumbbells stowed in the bunk.'
    },
    {
      title: 'Postural Realignment',
      description: 'Engineered specifically to counteract the forward-head slouch, tight hip flexors, and compressed spine of 11-hour driving shifts.'
    },
    {
      title: 'Tactical Safety Protocols',
      description: 'Road training protocols built by professional drivers who know exactly where blind spots, fueling lanes, and security zones lie.'
    }
  ]
};

// ============================================================================
// FLATBED READY: 5-WEEK OTR HITCH PROGRAM ($30 PRO & 14-DAY FREE TRIAL)
// ============================================================================
export const FLATBED_READY_PDF_URL =
  '/assets/aistudio/Flatbed_Ready__5-Week_OTR_Hitch_Program_e3f910a8.pdf';

export const FLATBED_READY_WEEKS: FlatbedWeekConfig[] = [
  {
    weekNumber: 1,
    label: 'Week 1',
    otrPhase: 'Break-In & Mobility',
    setsAndVolume: 'Base sets (3–4 sets)',
    tempoAndIntensityRule:
      'Smooth control at moderate effort (~3 clean reps left). Focus on post-drive hip and shoulder decompression.',
    day4MetconLabel: '3 rounds · 90s rest',
    day4MetconRounds: 3,
    day4MetconRestSeconds: 90,
    repBonus: 0,
    setDeltaMainLifts: 0,
    targetRpe: 7,
    tempoNote: 'Smooth control · steady bar speed'
  },
  {
    weekNumber: 2,
    label: 'Week 2',
    otrPhase: 'Volume Build',
    setsAndVolume: 'Add +2 reps per set',
    tempoAndIntensityRule:
      'Maintain strict form at hard effort. Add a 2-second pause at the bottom of lunges and rows.',
    day4MetconLabel: '4 rounds · 90s rest',
    day4MetconRounds: 4,
    day4MetconRestSeconds: 90,
    repBonus: 2,
    setDeltaMainLifts: 0,
    targetRpe: 8,
    tempoNote: 'Strict form · 2-sec pause on lunges & rows'
  },
  {
    weekNumber: 3,
    label: 'Week 3',
    otrPhase: 'Time Under Tension',
    setsAndVolume: 'Keep Week 2 reps',
    tempoAndIntensityRule:
      'Use a 3-second lowering (eccentric) phase on all step-ups, push-ups, RDLs, and presses.',
    day4MetconLabel: '4 rounds · 60s rest',
    day4MetconRounds: 4,
    day4MetconRestSeconds: 60,
    repBonus: 2,
    setDeltaMainLifts: 0,
    targetRpe: 8,
    tempoNote: '3-sec eccentric lowering on step-ups, push-ups, RDLs & presses'
  },
  {
    weekNumber: 4,
    label: 'Week 4',
    otrPhase: 'Peak Yard Capacity',
    setsAndVolume: 'Add +1 set to main lifts',
    tempoAndIntensityRule:
      'Increase band tension or load to hard peak sets (1–2 clean reps left). Simulates heavy lumber/steel tarp days back-to-back.',
    day4MetconLabel: '5 rounds · 60s rest',
    day4MetconRounds: 5,
    day4MetconRestSeconds: 60,
    repBonus: 2,
    setDeltaMainLifts: 1,
    targetRpe: 9,
    tempoNote: 'Increased band tension/load · peak yard capacity'
  },
  {
    weekNumber: 5,
    label: 'Week 5',
    otrPhase: 'Home-Time Deload',
    setsAndVolume: 'Cut 1 set (2–3 sets)',
    tempoAndIntensityRule:
      'Fast, crisp reps at easy deload effort. Flush out fatigue so you arrive home or at orientation fresh and pain-free.',
    day4MetconLabel: '3 rounds · 90s rest (easy pace)',
    day4MetconRounds: 3,
    day4MetconRestSeconds: 90,
    repBonus: 0,
    setDeltaMainLifts: -1,
    setDeltaAll: -1,
    targetRpe: 6,
    tempoNote: 'Fast, crisp reps · fatigue flush'
  }
];

export const FLATBED_READY_RULES = {
  missedDaysRule: {
    title: 'Missed Days & Live Unloads',
    detail:
      'If a tight dispatch window forces you to skip a workout, simply pick up on the next session in sequence—stretch a training week into 8 or 9 days rather than doubling up workouts.'
  },
  dailyReset: {
    title: 'Daily 5-Minute Reset (Every Driving Day)',
    summary:
      'At fuel islands or before climbing into the bunk, perform 30 seconds per side of Half-Kneeling Hip Flexor Stretches, Cab-Step Hamstring Stretches (heel on bottom step), and Trailer-Edge Chest Openers, followed by 5 slow thoracic spine twists each way.',
    steps: [
      {
        name: 'Half-Kneeling Hip Flexor Stretch',
        prescription: '30 sec / side',
        detail: 'Drop one knee on a mat or step pad, tuck pelvis, and open shortened driving hip flexors.'
      },
      {
        name: 'Cab-Step Hamstring Stretch',
        prescription: '30 sec / side',
        detail: 'Place heel on the bottom cab step, keep spine flat, and hinge slightly forward.'
      },
      {
        name: 'Trailer-Edge Chest Openers',
        prescription: '30 sec / side',
        detail: 'Anchor forearm along trailer edge or grab rail and gently rotate torso away to open tight pecs.'
      },
      {
        name: 'Slow Thoracic Spine Twists',
        prescription: '5 slow twists / side',
        detail: 'Controlled mid-back rotations each way to unlock steering-wheel stiffness before bunk rest.'
      }
    ]
  }
};

export const FLATBED_READY_PROTOCOLS: TrainingDay[] = [
  {
    id: 'fb-1',
    dayNumber: 1,
    title: 'Tarp Haul & Deck Climb',
    subtitle: 'Lower Body & Hinge Power • Flatbed Ready 5-Week OTR Hitch',
    description:
      'Builds leg drive and posterior chain strength to deadlift heavy tarps off the dunnage rack and step onto high decks safely.',
    targetFocus: 'Leg Drive, Glutes, Hamstrings, Hip Flexors & Grip Endurance',
    durationMinutes: 30,
    equipmentRequired: ['High Cab Step / Sturdy Bench', 'Heavy Resistance Band', 'Sleeper Berth / Mat', 'Heavy Buckets / Kettlebell / Band'],
    recommendedTime: 'Day 1 of 4-Day Flexible Split (25–35 Minutes)',
    exercises: [
      {
        id: 'fb1-ex1',
        name: 'Alternating Step-Ups',
        targetArea: 'Quads, Glutes & 5-Foot Deck Climbing Drive',
        equipment: 'Cab Step',
        rigAnchor: 'High cab step, sturdy bench, or low wall',
        sets: 4,
        repsOrDuration: '12 / leg',
        tempo: 'Smooth, controlled tempo',
        restSeconds: 60,
        coachingCue:
          'Use a high cab step, sturdy bench, or low wall. Drive through the heel; avoid pushing off the back foot.',
        posturalBenefit:
          'Builds single-leg climbing power for mounting 5-foot flatbed decks safely without knee collapse.',
        hazardNote: 'Ensure cab step or bench surface is dry and oil-free before loading heel drive.',
        stepGuide: [
          'Face a high cab step, sturdy bench, or low wall with feet hip-width apart.',
          'Plant full lead foot firmly on the step and drive straight up through your heel.',
          'Avoid pushing off the trailing foot; stand tall at the top with glutes locked.',
          'Lower under control and alternate legs for 12 reps per leg.'
        ]
      },
      {
        id: 'fb1-ex2',
        name: 'Banded / Single-Leg RDL',
        targetArea: 'Posterior Chain, Hamstrings & Lumbar Spine Protection',
        equipment: 'Resistance Band',
        rigAnchor: 'Heavy band underfoot (or kettlebell in hand)',
        sets: 4,
        repsOrDuration: '12 / leg',
        tempo: 'Smooth, controlled tempo',
        restSeconds: 60,
        coachingCue:
          'Stand on the heavy band (or hold a kettlebell). Hinge at the hips with a flat back to protect your lumbar spine.',
        posturalBenefit:
          'Builds hip-hinge mechanics to deadlift 80–120 lb lumber and steel tarps off the dunnage rack without straining the lower back.',
        stepGuide: [
          'Stand on the heavy band with your working foot (or hold a kettlebell), gripping ends tightly.',
          'Keep a soft knee bend, brace core, and hinge hips straight backward with a flat spine.',
          'Lower torso until you feel a loaded stretch through the working hamstring.',
          'Drive hips forward and squeeze glutes to stand tall; complete 12 reps per leg.'
        ]
      },
      {
        id: 'fb1-ex3',
        name: 'Reverse Lunges',
        targetArea: 'Quads, Glutes & Shortened Driving Hip Flexors',
        equipment: 'Bodyweight',
        rigAnchor: 'Flat asphalt / truck-stop lane beside trailer',
        sets: 3,
        repsOrDuration: '10 / leg',
        tempo: 'Smooth, controlled tempo',
        restSeconds: 60,
        coachingCue:
          'Step backward to spare the knees and open up hip flexors shortened by driving.',
        posturalBenefit:
          'Spares knee tendons while actively lengthening tight hip flexors from long hours in the driver seat.',
        stepGuide: [
          'Stand tall beside your rig with chest lifted and core braced.',
          'Step smoothly backward into a lunge until your back knee hovers gently above the ground.',
          'Keep front shin vertical and drive up through the front heel.',
          'Alternate or complete 10 reps per leg with strict upright posture.'
        ]
      },
      {
        id: 'fb1-ex4',
        name: 'Glute Bridges (2-sec hold)',
        targetArea: 'Glutes & Lumbar Stabilization',
        equipment: 'Sleeper Berth',
        rigAnchor: 'Sleeper berth mattress or floor mat',
        sets: 3,
        repsOrDuration: '15 reps',
        tempo: 'Smooth control · 2-sec top hold',
        restSeconds: 45,
        coachingCue:
          'Perform in the sleeper berth or on a mat to reactivate glutes shut off by sitting.',
        posturalBenefit:
          'Wakes up dormant glutes shut off by 11-hour driving shifts so your hips—not your lower back—power heavy tarp pulls.',
        stepGuide: [
          'Lie flat on your back in the sleeper berth or on a mat with knees bent and heels tucked near glutes.',
          'Drive through your heels to lift hips until shoulders, hips, and knees align.',
          'Squeeze glutes hard for a full 2-second hold at the top without overarching your low back.',
          'Lower slowly and repeat for 15 controlled reps.'
        ]
      },
      {
        id: 'fb1-ex5',
        name: "Farmer's Carry / Band Hold",
        targetArea: 'Grip Endurance, Forearms, Traps & Core Bracing',
        equipment: 'Resistance Band',
        rigAnchor: 'Tractor/trailer perimeter lane (heavy buckets, kettlebells, or high-tension bands)',
        sets: 3,
        repsOrDuration: '45 sec',
        tempo: 'Brisk steady carry / isometric hold',
        restSeconds: 60,
        coachingCue:
          'Walk briskly around the tractor/trailer carrying heavy buckets, kettlebells, or high-tension bands for grip endurance.',
        posturalBenefit:
          'Directly builds loaded carry stamina and iron grip for hauling heavy chains, binders, and rolled tarps around the deck.',
        hazardNote: 'Stay alert for yard traffic and backing rigs when walking the tractor/trailer perimeter.',
        stepGuide: [
          'Grip heavy buckets, kettlebells, or stand inside high-tension bands pulled tight at your sides.',
          'Pack shoulders down and back, brace abs tight, and keep chest proud.',
          'Walk briskly around the tractor/trailer (or hold max isometric band tension) for 45 seconds.',
          'Set load down with a flat back and rest 60 seconds between sets.'
        ]
      }
    ]
  },
  {
    id: 'fb-2',
    dayNumber: 2,
    title: 'Winch Bar & Strap Throw',
    subtitle: 'Upper Push, Pull & Grip • Flatbed Ready 5-Week OTR Hitch',
    description:
      'Builds unilateral pressing, pulling, and grip strength for cranking stubborn winches, throwing straps over 13\'6" loads, and unrolling tarps.',
    targetFocus: 'Unilateral Push/Pull, Rotator Cuff Armor, Upper Back & Crush Grip',
    durationMinutes: 30,
    equipmentRequired: ['Bumper / Cab Step', 'Heavy Resistance Band', 'Mirror Bracket / Grab Handle', 'Sturdy Bar or Rolled-Up Towel'],
    recommendedTime: 'Day 2 of 4-Day Flexible Split (25–35 Minutes)',
    exercises: [
      {
        id: 'fb2-ex1',
        name: 'Incline or Floor Push-Ups',
        targetArea: 'Chest, Anterior Shoulders, Triceps & Rotator Cuff',
        equipment: 'Bodyweight',
        rigAnchor: 'Ground or solid truck bumper / cab step',
        sets: 4,
        repsOrDuration: '10–15 reps',
        tempo: 'Smooth, controlled tempo',
        restSeconds: 60,
        coachingCue:
          'Hands on ground or a solid bumper/step. Keep elbows tucked at 45 degrees to protect the rotator cuff.',
        posturalBenefit:
          'Builds pressing power for pushing tarps and shoving cargo into place while safeguarding shoulder joints.',
        stepGuide: [
          'Place hands firmly on the ground or a solid bumper/step slightly wider than shoulder width.',
          'Lock body into a rigid plank from heels to head with glutes squeezed.',
          'Lower chest under control while keeping elbows tucked at a 45-degree angle.',
          'Press smoothly to full lockout for 10–15 reps.'
        ]
      },
      {
        id: 'fb2-ex2',
        name: 'Bent-Over Single-Arm Rows',
        targetArea: 'Lats, Rhomboids, Grip & Unilateral Pulling',
        equipment: 'Resistance Band',
        rigAnchor: 'Band under lead foot (or dumbbell), free hand braced on knee or cab step',
        sets: 4,
        repsOrDuration: '12 / arm',
        tempo: 'Smooth, controlled tempo',
        restSeconds: 60,
        coachingCue:
          'Brace one hand on your knee or step; pull elbow toward hip to mimic pulling slack out of chains and binders.',
        posturalBenefit:
          'Directly trains the unilateral pulling mechanics used to yank slack out of chains, straps, and stubborn winch bars.',
        stepGuide: [
          'Anchor heavy band under front foot (or hold dumbbell) and hinge forward with a flat back.',
          'Brace your non-working hand firmly on your knee or cab step for stability.',
          'Drive working elbow smoothly toward your hip, squeezing your shoulder blade tight.',
          'Lower with control and complete 12 reps per arm.'
        ]
      },
      {
        id: 'fb2-ex3',
        name: 'Single-Arm Overhead Press',
        targetArea: 'Deltoids, Overhead Stability & Core Anti-Tilt',
        equipment: 'Resistance Band',
        rigAnchor: 'Stand on heavy band (or press a dumbbell)',
        sets: 3,
        repsOrDuration: '10 / arm',
        tempo: 'Smooth, controlled tempo',
        restSeconds: 60,
        coachingCue:
          'Stand on the band or press a dumbbell. Mimics hoisting tarp rolls and corner protectors overhead.',
        posturalBenefit:
          'Builds overhead press strength and shoulder control for hoisting 4-inch straps, edge protectors, and rolled tarps over 13\'6" loads.',
        stepGuide: [
          'Step on the heavy band with same-side foot (or hold dumbbell at shoulder height).',
          'Brace ribs down and squeeze glutes so your lower back does not arch.',
          'Press straight overhead to full arm lockout without shrugging your shoulder.',
          'Lower smoothly back to shoulder height; perform 10 reps per arm.'
        ]
      },
      {
        id: 'fb2-ex4',
        name: 'Banded Face Pulls',
        targetArea: 'Rear Delts, Mid-Traps & Rotator Cuff Posture',
        equipment: 'Resistance Band',
        rigAnchor: 'Mirror bracket or cab grab handle at face height',
        sets: 3,
        repsOrDuration: '15 reps',
        tempo: 'Smooth, controlled tempo',
        restSeconds: 45,
        coachingCue:
          'Loop band around a mirror bracket or grab handle at face height. Pull apart to reverse steering-wheel posture.',
        posturalBenefit:
          'Pulls rounded steering-wheel shoulders back into alignment and strengthens external rotators before strap-throwing sessions.',
        hazardNote: 'Loop only around solid metal mirror brackets or cab grab handles—never plastic cowling or air lines.',
        stepGuide: [
          'Loop resistance band around a solid mirror bracket or grab handle at face height.',
          'Step back until band is taut, gripping band with thumbs pointing back toward you.',
          'Pull band directly toward your forehead while spreading elbows wide and pulling hands apart.',
          'Pause briefly with shoulder blades pinched, then return smoothly for 15 reps.'
        ]
      },
      {
        id: 'fb2-ex5',
        name: 'Dead Hang or Towel Wring',
        targetArea: 'Crush Grip, Forearms, Wrists & Spine Decompression',
        equipment: 'Rig / Grab Rail',
        rigAnchor: 'Sturdy overhead bar/rail or heavy rolled-up towel',
        sets: 3,
        repsOrDuration: '30 sec',
        tempo: 'Isometric crush grip hold / aggressive wring',
        restSeconds: 45,
        coachingCue:
          'Hang from a sturdy bar or twist a rolled-up towel aggressively to build crush grip strength for winch bars.',
        posturalBenefit:
          'Forges hand and forearm crush grip needed to torque winch bars safely without slipping while decompressing the shoulders.',
        stepGuide: [
          'Option A: Grip a sturdy overhead bar and hang with active shoulders for 30 seconds.',
          'Option B: Roll up a thick towel tightly and wring it aggressively in alternating directions for 30 seconds.',
          'Keep grip pressure maximal throughout the full 30-second clock.',
          'Rest 45 seconds and shake out forearms between sets.'
        ]
      }
    ]
  },
  {
    id: 'fb-3',
    dayNumber: 3,
    title: 'Load Securement & Anti-Rotation',
    subtitle: 'Core & Stamina • Flatbed Ready 5-Week OTR Hitch',
    description:
      'Trains rotational stability so you protect your spine when leaning into a cheater bar or walking across uneven dunnage.',
    targetFocus: 'Anti-Rotation Core, Deep Spinal Stability, Coordination & Cardio Stamina',
    durationMinutes: 30,
    equipmentRequired: ['Heavy Resistance Band', 'Grab Handle / Mirror Anchor', 'Mat / Asphalt Lane', '70–80 ft Tractor-Trailer Loop'],
    recommendedTime: 'Day 3 of 4-Day Flexible Split (25–35 Minutes)',
    exercises: [
      {
        id: 'fb3-ex1',
        name: 'Banded Pallof Press',
        targetArea: 'Obliques, Deep Transverse Abdominis & Spine Protection',
        equipment: 'Resistance Band',
        rigAnchor: 'Anchor band at chest height on grab handle or trailer rail',
        sets: 3,
        repsOrDuration: '12 / side',
        tempo: 'Smooth, controlled tempo',
        restSeconds: 45,
        coachingCue:
          'Anchor band at chest height, step out for tension, and press straight forward without letting your torso twist.',
        posturalBenefit:
          'Trains anti-rotation bracing so your lumbar discs stay locked and protected when leaning heavy weight into a cheater bar.',
        stepGuide: [
          'Anchor resistance band at chest height and stand sideways to the anchor.',
          'Step out to establish strong lateral tension, clasping band tightly at your sternum.',
          'Press hands straight out in front of your chest, fighting the band so hips and shoulders never twist.',
          'Return to chest under control; perform 12 reps per side.'
        ]
      },
      {
        id: 'fb3-ex2',
        name: 'Bird-Dog (3-sec hold)',
        targetArea: 'Deep Spinal Stabilizers, Glutes & Shoulder Control',
        equipment: 'Sleeper Berth',
        rigAnchor: 'Sleeper berth mattress or clean ground mat',
        sets: 3,
        repsOrDuration: '10 / side',
        tempo: 'Slow control · 3-sec hold per rep',
        restSeconds: 45,
        coachingCue:
          'Extend opposite arm and leg slowly. Builds deep spinal stability against road vibration.',
        posturalBenefit:
          'Reinforces deep multifidus and lumbar stabilizers battered by 600 miles of cab seat vibration.',
        stepGuide: [
          'Start on hands and knees with wrists under shoulders, knees under hips, and spine neutral.',
          'Slowly extend your right arm straight forward and left leg straight back without rotating hips.',
          'Hold fully extended for a strict 3-second count while bracing abs.',
          'Return smoothly and switch sides for 10 reps per side.'
        ]
      },
      {
        id: 'fb3-ex3',
        name: 'Plank Shoulder Taps',
        targetArea: 'Anti-Rotation Core, Shoulders & Pelvis Control',
        equipment: 'Bodyweight',
        rigAnchor: 'Sleeper mat or clean parking surface',
        sets: 3,
        repsOrDuration: '20 total',
        tempo: 'Smooth control (zero hip sway)',
        restSeconds: 45,
        coachingCue:
          'Widen your feet and tap opposite shoulders without letting your hips sway.',
        posturalBenefit:
          'Builds three-point stability and shoulder-to-hip bracing for working along narrow deck edges and uneven loads.',
        stepGuide: [
          'Assume a high push-up plank with hands stacked under shoulders and feet widened for stability.',
          'Squeeze glutes and lock your pelvis flat toward the ground.',
          'Lift one hand to tap the opposite shoulder without letting hips shift or rotate.',
          'Alternate smoothly for 20 total taps (10 per side).'
        ]
      },
      {
        id: 'fb3-ex4',
        name: 'Bear Crawl (Forward/Back)',
        targetArea: 'Full-Body Coordination, Core, Quads & Shoulders',
        equipment: 'Bodyweight',
        rigAnchor: 'Truck-stop lane or clean lot strip (20-yard stretch)',
        sets: 3,
        repsOrDuration: '20 yards',
        tempo: 'Controlled low-knee crawl',
        restSeconds: 60,
        coachingCue:
          'Keep knees 1 inch off the ground. Builds full-body coordination for crawling over tarped loads to secure bungees.',
        posturalBenefit:
          'Directly develops cross-crawl shoulder, hip, and core stamina for climbing across tarped freight to hook bungees.',
        hazardNote: 'Check ground for glass, gravel, or diesel slicks before hands touch pavement; wear work gloves if needed.',
        stepGuide: [
          'Start on hands and toes with shins parallel to the ground and knees hovering 1 inch off the floor.',
          'Move opposite hand and foot together in short, controlled steps forward for 10 yards.',
          'Reverse smoothly backward for 10 yards (20 yards total) without letting hips rise.',
          'Rest 60 seconds before the next set.'
        ]
      },
      {
        id: 'fb3-ex5',
        name: 'Brisk Trailer-Lap Walk',
        targetArea: 'Low-Impact Cardiovascular Conditioning & Active Flush',
        equipment: 'Bodyweight',
        rigAnchor: '70–80 ft tractor-trailer perimeter (15–18 laps = ~0.5 miles)',
        sets: 1,
        repsOrDuration: '10–15 min',
        tempo: 'Brisk continuous pace',
        restSeconds: 0,
        coachingCue:
          '15–18 laps around a 70–80 ft tractor-trailer equals ~0.5 miles of low-impact cardiovascular conditioning.',
        posturalBenefit:
          'Flushes lower-leg blood pooling from long sitting legs and builds aerobic work capacity for multi-tarp dispatch days.',
        hazardNote: 'Stay visible in high-traffic truck stops and watch blind spots around neighboring parked tractors.',
        stepGuide: [
          'Set a 10–15 minute timer and walk briskly around your 70–80 ft tractor-trailer.',
          'Keep shoulders back, swing arms naturally, and breathe rhythmically through your nose.',
          'Aim for 15–18 full laps (~0.5 miles) of continuous low-impact conditioning.',
          'Use this finisher to visually inspect tires, straps, and securement while cooling down.'
        ]
      }
    ]
  },
  {
    id: 'fb-4',
    dayNumber: 4,
    title: 'Full-Body Tarp Conditioning',
    subtitle: 'Metcon Circuit • Flatbed Ready 5-Week OTR Hitch',
    description:
      'Simulates the high-heart-rate anaerobic grind of tarping a load in the wind or heat. Complete the prescribed rounds from the 5-Week Roadmap table (3 to 5 rounds), resting 60–90 seconds between rounds.',
    targetFocus: 'Anaerobic Work Capacity, Tarp-Grind Stamina & Full-Body Conditioning',
    durationMinutes: 25,
    equipmentRequired: ['Bodyweight', 'Heavy Resistance Band', 'Bumper / Cab Step (Optional)'],
    recommendedTime: 'Day 4 of 4-Day Flexible Split (Metcon Circuit • 3–5 Rounds per Week)',
    exercises: [
      {
        id: 'fb4-ex1',
        name: '1. Bodyweight Squats',
        targetArea: 'Quads, Glutes & Lower-Body Conditioning',
        equipment: 'Bodyweight',
        rigAnchor: 'Flat truck-stop lane / beside rig',
        sets: 3,
        repsOrDuration: '15 reps',
        tempo: 'Continuous',
        restSeconds: 90,
        coachingCue:
          'Chest up, hips below parallel, drive knees out over toes.',
        posturalBenefit:
          'Opens hips and builds high-rep lower-body stamina for crouching and hauling heavy tarps in wind or heat.',
        stepGuide: [
          'Stand with feet shoulder-width apart and toes turned slightly outward.',
          'Drop hips down below parallel while keeping chest tall and knees tracking over toes.',
          'Drive smoothly back to full stand and flow directly into Station 2 (Push-Ups).'
        ]
      },
      {
        id: 'fb4-ex2',
        name: '2. Push-Ups',
        targetArea: 'Chest, Shoulders & Pushing Endurance',
        equipment: 'Bodyweight',
        rigAnchor: 'Standard floor or hands-elevated on bumper/step',
        sets: 3,
        repsOrDuration: '10 reps',
        tempo: 'Continuous',
        restSeconds: 90,
        coachingCue:
          'Standard floor or hands-elevated on bumper/step; full lockout at top.',
        posturalBenefit:
          'Sustains upper-body pushing output under elevated heart rate while keeping shoulders protected.',
        stepGuide: [
          'Drop into floor push-ups or place hands on a solid bumper/step.',
          'Keep core rigid and elbows at 45 degrees through each rep.',
          'Press to full lockout at the top for 10 continuous reps, then move straight to Banded Rows.'
        ]
      },
      {
        id: 'fb4-ex3',
        name: '3. Banded Rows',
        targetArea: 'Upper Back, Lats & Pulling Stamina',
        equipment: 'Resistance Band',
        rigAnchor: 'Seated with band looped around feet or bent-over',
        sets: 3,
        repsOrDuration: '12 reps',
        tempo: 'Continuous',
        restSeconds: 90,
        coachingCue:
          'Seated with band looped around feet or bent-over; squeeze shoulder blades together.',
        posturalBenefit:
          'Simulates repeated high-fatigue pulling of wet or wind-caught tarps across steel and lumber loads.',
        stepGuide: [
          'Loop heavy band around feet (seated) or stand on band in a hinged bent-over stance.',
          'Pull band firmly toward midsection, squeezing shoulder blades tightly together.',
          'Complete 12 continuous reps and immediately transition to Reverse Lunges.'
        ]
      },
      {
        id: 'fb4-ex4',
        name: '4. Reverse Lunges',
        targetArea: 'Legs, Balance & Anaerobic Grit',
        equipment: 'Bodyweight',
        rigAnchor: 'Truck-stop lane / flat ground',
        sets: 3,
        repsOrDuration: '8 / leg',
        tempo: 'Continuous',
        restSeconds: 90,
        coachingCue:
          'Alternate legs smoothly; lightly tap back knee and stand tall.',
        posturalBenefit:
          'Builds single-leg stability and lung capacity under fatigue for stepping and securing around the deck.',
        stepGuide: [
          'Step smoothly backward, lightly tapping or hovering back knee near the ground.',
          'Drive up through the front heel to stand tall.',
          'Alternate smoothly for 8 reps per leg (16 total) before dropping straight into Front Plank.'
        ]
      },
      {
        id: 'fb4-ex5',
        name: '5. Front Plank',
        targetArea: 'Core Bracing & Fatigue Control',
        equipment: 'Bodyweight',
        rigAnchor: 'Forearms or hands on mat / clean surface',
        sets: 3,
        repsOrDuration: '30 seconds',
        tempo: 'Rest after (60–90s between rounds)',
        restSeconds: 90,
        coachingCue:
          'Forearms or hands; squeeze glutes and tuck ribs down before taking round rest.',
        posturalBenefit:
          'Locks down spinal bracing when breathing hard, preventing low-back breakdown at the end of a tarp job.',
        stepGuide: [
          'Hold a rigid plank on forearms or hands with glutes squeezed and ribs tucked down.',
          'Control breathing steadily for the full 30 seconds without sagging hips.',
          'Take the prescribed round rest (60–90 seconds per Roadmap week) before starting the next round.'
        ]
      }
    ]
  }
];

/**
 * Applies the exact 5-Week OTR Progression Roadmap rules to any Flatbed Ready TrainingDay.
 */
export function getFlatbedDayForWeek(day: TrainingDay, weekNumber: 1 | 2 | 3 | 4 | 5): TrainingDay {
  const week = FLATBED_READY_WEEKS.find((w) => w.weekNumber === weekNumber) || FLATBED_READY_WEEKS[0];
  const weekEffortLabel = rpeToEffort(week.targetRpe).label;

  // Day 4 is the Metcon Circuit: update rounds (sets) and round rest from the Roadmap table
  if (day.id === 'fb-4') {
    const isDeload = week.weekNumber === 5;
    return {
      ...day,
      title: `${day.title} — ${week.label} (${week.otrPhase})`,
      subtitle: `Metcon Circuit • ${week.day4MetconLabel} • ${weekEffortLabel} EFFORT`,
      durationMinutes: week.day4MetconRounds >= 5 ? 32 : week.day4MetconRounds === 4 ? 28 : 24,
      exercises: day.exercises.map((ex, idx) => ({
        ...ex,
        sets: week.day4MetconRounds,
        restSeconds: week.day4MetconRestSeconds,
        targetRpe: week.targetRpe,
        tempo:
          idx === day.exercises.length - 1
            ? `Rest ${week.day4MetconRestSeconds}s after round${isDeload ? ' (easy pace)' : ''}`
            : isDeload
            ? 'Continuous (easy deload pace)'
            : 'Continuous'
      }))
    };
  }

  // Helper to apply Week 2/3/4 "+2 reps per set" to rep-based exercises (keeps timed holds, yards, and min intact)
  const addRepBonus = (repsStr: string, bonus: number): string => {
    if (bonus <= 0) return repsStr;
    if (/\b(sec|min|yards?)\b/i.test(repsStr)) return repsStr;

    const rangeMatch = repsStr.match(/^(\d+)\s*[–-]\s*(\d+)(.*)$/);
    if (rangeMatch) {
      const lo = parseInt(rangeMatch[1], 10) + bonus;
      const hi = parseInt(rangeMatch[2], 10) + bonus;
      return `${lo}–${hi}${rangeMatch[3]}`;
    }

    const singleMatch = repsStr.match(/^(\d+)(.*)$/);
    if (singleMatch) {
      const val = parseInt(singleMatch[1], 10) + bonus;
      return `${val}${singleMatch[2]}`;
    }

    return repsStr;
  };

  // Main lifts on Days 1-3 are the primary first 3 exercises of each day
  const isMainLift = (exIndex: number) => exIndex < 3;

  return {
    ...day,
    title: `${day.title} — ${week.label} (${week.otrPhase})`,
    subtitle: `${day.subtitle.split('•')[0].trim()} • ${week.label}: ${week.otrPhase} (${weekEffortLabel} EFFORT)`,
    durationMinutes:
      week.weekNumber === 4 ? 35 : week.weekNumber === 5 ? 25 : week.weekNumber >= 2 ? 32 : 30,
    exercises: day.exercises.map((ex, idx) => {
      const isWalkFinisher = ex.id === 'fb3-ex5';
      let nextSets = ex.sets;

      if (!isWalkFinisher) {
        if (week.setDeltaAll) {
          nextSets = Math.max(2, ex.sets + week.setDeltaAll);
        } else if (week.setDeltaMainLifts && isMainLift(idx)) {
          nextSets = ex.sets + week.setDeltaMainLifts;
        }
      }

      const nextReps = isWalkFinisher ? ex.repsOrDuration : addRepBonus(ex.repsOrDuration, week.repBonus);

      // Apply specific tempo rules per week from the Roadmap
      let nextTempo = ex.tempo;
      if (week.weekNumber === 1) {
        nextTempo = isWalkFinisher ? 'Brisk continuous pace' : 'Smooth, controlled tempo';
      } else if (week.weekNumber === 2) {
        const hasPause = /lunge|row/i.test(ex.name);
        nextTempo = hasPause
          ? 'Strict form · 2-sec pause at bottom'
          : isWalkFinisher
          ? 'Brisk continuous pace'
          : 'Strict form (+2 reps volume build)';
      } else if (week.weekNumber === 3) {
        const hasEccentric = /step-up|push-up|rdl|press/i.test(ex.name);
        nextTempo = hasEccentric
          ? '3-sec lowering (eccentric) phase'
          : isWalkFinisher
          ? 'Brisk continuous pace'
          : 'Controlled time under tension';
      } else if (week.weekNumber === 4) {
        nextTempo = isWalkFinisher
          ? 'Brisk continuous pace'
          : 'Heavy band tension / controlled power';
      } else if (week.weekNumber === 5) {
        nextTempo = isWalkFinisher ? 'Easy recovery walk (10–15 min)' : 'Fast, crisp deload reps';
      }

      return {
        ...ex,
        sets: nextSets,
        repsOrDuration: nextReps,
        tempo: nextTempo,
        targetRpe: isWalkFinisher ? 6 : week.targetRpe
      };
    })
  };
}
