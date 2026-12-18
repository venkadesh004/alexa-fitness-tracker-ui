
import { useMemo, useState } from "react";
import {
  Activity,
  Dumbbell,
  Shield,
  PersonStanding,
  Hand,
  Waves,
  ChevronDown,
  Search,
  BookOpen,
  Info,
} from "lucide-react";

import DashboardLayout from "../components/layout/DashboardLayout";

interface Exercise {
  name: string;
  level: string;
  duration: string;
  target: string;
  bodyPart: string;
  secondaryMuscles: string;
  category: string;
  steps: string[];
  breathing: string;
  mistakes: string[];
  progression: string[];
  recommendation: string;
}

interface Pillar {
  id: string;
  title: string;
  description: string;
  purpose: string;
  icon: typeof Activity;
  exercises: Exercise[];
}

const pillars: Pillar[] = [
  {
    id: "cardio",
    title: "Cardiovascular endurance",
    description: "Build stamina and improve your ability to sustain physical activity.",
    purpose: "Develop aerobic capacity, heart and lung fitness, and endurance.",
    icon: Activity,
    exercises: [
      {
        name: "Brisk walking",
        level: "Beginner",
        duration: "10–30 minutes",
        target: "Cardiovascular endurance",
        bodyPart: "Heart and lungs",
        secondaryMuscles: "Legs and hips",
        category: "Aerobic exercise",
        steps: [
          "Stand upright and look ahead.",
          "Walk at a comfortable but purposeful pace.",
          "Allow your arms to swing naturally.",
          "Maintain a pace at which you can still speak in sentences.",
          "Slow down gradually before stopping.",
        ],
        breathing: "Breathe naturally and continuously.",
        mistakes: [
          "Taking unnecessarily long strides.",
          "Looking down continuously.",
          "Increasing speed before building basic endurance.",
        ],
        progression: [
          "10-minute easy walk",
          "15-minute walk",
          "20-minute brisk walk",
          "30-minute brisk walk",
          "Walk-jog intervals",
        ],
        recommendation: "Start with 10–20 minutes at an easy pace. Increase duration gradually.",
      },
      {
        name: "Jogging",
        level: "Intermediate",
        duration: "5–20 minutes",
        target: "Aerobic endurance",
        bodyPart: "Heart, lungs and legs",
        secondaryMuscles: "Glutes and core",
        category: "Aerobic exercise",
        steps: [
          "Begin with a 5-minute walking warm-up.",
          "Use short, relaxed strides.",
          "Keep your shoulders relaxed.",
          "Land comfortably without forcing your stride.",
          "Finish with an easy walk.",
        ],
        breathing: "Maintain steady breathing. You should be able to speak short sentences at an easy pace.",
        mistakes: [
          "Starting too fast.",
          "Taking exaggerated strides.",
          "Ignoring pain or unusual breathlessness.",
        ],
        progression: [
          "Comfortable walking",
          "Short walk-jog intervals",
          "Longer jogging intervals",
          "Continuous easy jogging",
        ],
        recommendation: "Introduce jogging only after comfortable walking and gradual conditioning. Get recurring calf cramps or unexplained fatigue assessed before starting running.",
      },
      {
        name: "Cycling",
        level: "Beginner",
        duration: "10–30 minutes",
        target: "Aerobic endurance and leg endurance",
        bodyPart: "Quadriceps and glutes",
        secondaryMuscles: "Hamstrings and calves",
        category: "Aerobic exercise",
        steps: [
          "Adjust the seat so your knee remains slightly bent at the bottom of the pedal stroke.",
          "Start at a low resistance.",
          "Pedal smoothly without bouncing.",
          "Keep your shoulders relaxed.",
          "Reduce effort gradually before finishing.",
        ],
        breathing: "Breathe rhythmically and avoid holding your breath.",
        mistakes: [
          "Using excessive resistance.",
          "Setting the seat too low.",
          "Increasing duration and resistance simultaneously.",
        ],
        progression: [
          "10 minutes at low resistance",
          "15 minutes",
          "20 minutes",
          "Increase resistance gradually",
        ],
        recommendation: "Start with easy cycling for 10–15 minutes.",
      },
    ],
  },
  {
    id: "strength",
    title: "Strength",
    description: "Develop full-body strength using controlled resistance and bodyweight.",
    purpose: "Improve the ability of muscles to generate force.",
    icon: Dumbbell,
    exercises: [
      {
        name: "Bodyweight squat",
        level: "Beginner",
        duration: "2 sets × 6–10 repetitions",
        target: "Lower-body strength",
        bodyPart: "Quadriceps and glutes",
        secondaryMuscles: "Hamstrings and core",
        category: "Squat pattern",
        steps: [
          "Stand with feet approximately shoulder-width apart.",
          "Keep your chest comfortable and your spine neutral.",
          "Push your hips back and bend your knees.",
          "Lower only as far as you can maintain control.",
          "Push through your feet to return to standing.",
        ],
        breathing: "Inhale while lowering and exhale while standing.",
        mistakes: [
          "Allowing the knees to collapse inward.",
          "Lifting the heels.",
          "Dropping too quickly.",
        ],
        progression: [
          "Supported squat",
          "Bodyweight squat",
          "Deeper controlled squat",
          "Tempo squat",
          "Loaded squat",
        ],
        recommendation: "Start with a comfortable range of motion. Use a stable chair behind you if needed.",
      },
      {
        name: "Wall push-up",
        level: "Beginner",
        duration: "2 sets × 5–10 repetitions",
        target: "Chest and pushing strength",
        bodyPart: "Chest",
        secondaryMuscles: "Triceps, front shoulders and core",
        category: "Horizontal push",
        steps: [
          "Stand facing a wall, approximately an arm's length away.",
          "Place your palms against the wall at shoulder width.",
          "Keep your body aligned from head to heels.",
          "Bend your elbows and bring your chest toward the wall.",
          "Push back to the starting position.",
        ],
        breathing: "Inhale while lowering and exhale while pushing away.",
        mistakes: [
          "Bending only at the hips.",
          "Flaring the elbows excessively.",
          "Moving too quickly.",
        ],
        progression: [
          "Wall push-up",
          "High incline push-up",
          "Low incline push-up",
          "Knee push-up",
          "Standard push-up",
        ],
        recommendation: "Start with wall push-ups. Progress to a stable elevated surface when you can complete the movement comfortably.",
      },
      {
        name: "Incline push-up",
        level: "Beginner to intermediate",
        duration: "2 sets × 5–10 repetitions",
        target: "Chest and upper-body pushing strength",
        bodyPart: "Chest",
        secondaryMuscles: "Triceps, front shoulders and core",
        category: "Horizontal push",
        steps: [
          "Place your hands on a stable, non-slippery elevated surface.",
          "Position your hands slightly wider than shoulder width.",
          "Walk your feet backward until your body forms a straight line.",
          "Lower your chest toward the surface under control.",
          "Push yourself back to the starting position.",
        ],
        breathing: "Inhale while lowering and exhale while pushing up.",
        mistakes: [
          "Using an unstable surface.",
          "Allowing the hips to sag.",
          "Moving the head forward instead of lowering the chest.",
        ],
        progression: [
          "High incline push-up",
          "Medium incline push-up",
          "Low incline push-up",
          "Knee push-up",
          "Standard push-up",
        ],
        recommendation: "Use a sturdy elevated surface. Lower the height gradually as your strength improves.",
      },
      {
        name: "Knee push-up",
        level: "Beginner to intermediate",
        duration: "2 sets × 5–10 repetitions",
        target: "Chest and upper-body pushing strength",
        bodyPart: "Chest",
        secondaryMuscles: "Triceps, front shoulders and core",
        category: "Horizontal push",
        steps: [
          "Start on your hands and knees.",
          "Place your hands slightly wider than shoulder width.",
          "Keep your head, hips and knees aligned.",
          "Bend your elbows and lower your chest toward the floor.",
          "Push back up under control.",
        ],
        breathing: "Inhale while lowering and exhale while pushing up.",
        mistakes: [
          "Bending at the hips.",
          "Allowing the head to drop.",
          "Using a very short range of motion.",
        ],
        progression: [
          "Wall push-up",
          "Incline push-up",
          "Knee push-up",
          "Standard push-up",
        ],
        recommendation: "Use a controlled range of motion. Progress to standard push-ups when you can perform consistent repetitions.",
      },
      {
        name: "Standard push-up",
        level: "Intermediate",
        duration: "2–3 sets × 5–12 repetitions",
        target: "Chest and upper-body pushing strength",
        bodyPart: "Chest",
        secondaryMuscles: "Triceps, front shoulders and core",
        category: "Horizontal push",
        steps: [
          "Start in a high plank position with hands slightly wider than shoulder width.",
          "Keep your head, hips and heels aligned.",
          "Brace your core gently.",
          "Bend your elbows and lower your chest toward the floor.",
          "Push the floor away until your arms are extended.",
        ],
        breathing: "Inhale while lowering and exhale while pushing up.",
        mistakes: [
          "Allowing the lower back to sag.",
          "Flaring elbows excessively.",
          "Moving only the upper body.",
          "Dropping rapidly without control.",
        ],
        progression: [
          "Wall push-up",
          "Incline push-up",
          "Knee push-up",
          "Standard push-up",
          "Decline push-up",
          "Weighted push-up",
        ],
        recommendation: "Master incline push-ups first. Prioritize controlled repetitions over chasing a high number.",
      },
      {
        name: "Pike push-up",
        level: "Intermediate",
        duration: "2 sets × 4–8 repetitions",
        target: "Shoulder pushing strength",
        bodyPart: "Shoulders",
        secondaryMuscles: "Triceps and upper chest",
        category: "Vertical push",
        steps: [
          "Start in a downward-facing V position with hips raised.",
          "Keep your hands approximately shoulder-width apart.",
          "Bend your elbows and lower your head toward the floor, slightly ahead of your hands.",
          "Push through your palms to return to the starting position.",
        ],
        breathing: "Inhale while lowering and exhale while pushing up.",
        mistakes: [
          "Dropping the head too quickly.",
          "Allowing the elbows to flare excessively.",
          "Attempting the exercise without sufficient shoulder control.",
        ],
        progression: [
          "Incline pike hold",
          "Pike push-up",
          "Feet-elevated pike push-up",
        ],
        recommendation: "Begin with a short-range pike position. Do not force the movement if your shoulders are uncomfortable.",
      },
      {
        name: "Glute bridge",
        level: "Beginner",
        duration: "2 sets × 8–12 repetitions",
        target: "Posterior-chain strength",
        bodyPart: "Glutes",
        secondaryMuscles: "Hamstrings and core",
        category: "Hip extension",
        steps: [
          "Lie on your back with knees bent and feet flat.",
          "Keep your feet approximately hip-width apart.",
          "Tighten your abdominal muscles gently.",
          "Lift your hips until your body forms a comfortable straight line from shoulders to knees.",
          "Lower your hips slowly.",
        ],
        breathing: "Exhale while lifting and inhale while lowering.",
        mistakes: [
          "Arching the lower back excessively.",
          "Pushing through the toes only.",
          "Rushing the movement.",
        ],
        progression: [
          "Glute bridge",
          "Longer bridge hold",
          "Single-leg assisted bridge",
        ],
        recommendation: "Use a controlled range and pause briefly at the top.",
      },
      {
        name: "Standing calf raise",
        level: "Beginner",
        duration: "2 sets × 8–12 repetitions",
        target: "Calf strength",
        bodyPart: "Gastrocnemius and soleus",
        secondaryMuscles: "Foot and ankle stabilizers",
        category: "Plantar flexion",
        steps: [
          "Stand near a stable support for balance.",
          "Keep your feet approximately hip-width apart.",
          "Rise onto the balls of your feet.",
          "Pause briefly at the top.",
          "Lower slowly and under control.",
        ],
        breathing: "Breathe continuously throughout the movement.",
        mistakes: [
          "Bouncing at the bottom.",
          "Using momentum.",
          "Forcing the movement through discomfort.",
        ],
        progression: [
          "Supported bilateral calf raise",
          "Unassisted calf raise",
          "Slow eccentric calf raise",
          "Single-leg calf raise",
        ],
        recommendation: "Start with a small, comfortable range. Stop if you experience cramping or pain.",
      },
      {
        name: "Dead hang",
        level: "Beginner",
        duration: "2 sets × 5–15 seconds",
        target: "Grip endurance and shoulder tolerance",
        bodyPart: "Forearms and upper back",
        secondaryMuscles: "Shoulder stabilizers and hand muscles",
        category: "Vertical pull preparation",
        steps: [
          "Use a securely installed pull-up bar.",
          "Hold the bar with both hands.",
          "Keep your grip secure and your shoulders comfortable.",
          "Allow your body to hang without swinging.",
          "Step down safely before your grip fails.",
        ],
        breathing: "Breathe normally throughout the hold.",
        mistakes: [
          "Using an unstable bar.",
          "Swinging the body.",
          "Continuing after grip control is lost.",
        ],
        progression: [
          "Supported hang with feet on the floor",
          "Short dead hang",
          "Longer dead hang",
        ],
        recommendation: "Use foot support initially if needed. Avoid hanging if you experience shoulder pain.",
      },
      {
        name: "Scapular pull-up",
        level: "Beginner to intermediate",
        duration: "2 sets × 5–8 repetitions",
        target: "Shoulder-blade control",
        bodyPart: "Upper back",
        secondaryMuscles: "Lats and shoulder stabilizers",
        category: "Vertical pull preparation",
        steps: [
          "Hold a securely installed pull-up bar.",
          "Begin from a comfortable hang.",
          "Without bending your elbows, gently draw your shoulder blades downward.",
          "Allow your body to rise slightly.",
          "Return slowly to the starting position.",
        ],
        breathing: "Exhale as you draw your shoulder blades down.",
        mistakes: [
          "Bending the elbows.",
          "Swinging the body.",
          "Forcing the shoulders into an uncomfortable position.",
        ],
        progression: [
          "Supported scapular depression",
          "Scapular pull-up",
          "Assisted pull-up",
        ],
        recommendation: "Use foot assistance if necessary. Only practise if your shoulders tolerate hanging comfortably.",
      },
      {
        name: "Assisted pull-up",
        level: "Beginner to intermediate",
        duration: "2 sets × 3–6 repetitions",
        target: "Back and pulling strength",
        bodyPart: "Latissimus dorsi",
        secondaryMuscles: "Biceps, forearms and shoulder stabilizers",
        category: "Vertical pull",
        steps: [
          "Use a stable pull-up bar and a safe assistance method.",
          "Hold the bar with a comfortable grip.",
          "Start with your arms extended and shoulders controlled.",
          "Pull your elbows downward toward your sides.",
          "Raise your body without swinging.",
          "Lower slowly and under control.",
        ],
        breathing: "Exhale while pulling up and inhale while lowering.",
        mistakes: [
          "Kicking or swinging to gain momentum.",
          "Pulling only with the arms.",
          "Dropping rapidly from the top.",
        ],
        progression: [
          "Foot-assisted pull-up",
          "Resistance-band-assisted pull-up",
          "Reduced assistance",
          "Standard pull-up",
        ],
        recommendation: "Use assistance that allows controlled repetitions. Do not improvise with unsecured bands or furniture.",
      },
      {
        name: "Negative pull-up",
        level: "Intermediate",
        duration: "2 sets × 2–5 repetitions",
        target: "Pulling strength",
        bodyPart: "Latissimus dorsi",
        secondaryMuscles: "Biceps and forearms",
        category: "Eccentric vertical pull",
        steps: [
          "Use a stable step or platform to reach the top position safely.",
          "Hold the bar with your chin above it.",
          "Step off the platform while maintaining control.",
          "Lower your body slowly over several seconds.",
          "Return to the platform before repeating.",
        ],
        breathing: "Breathe continuously while lowering.",
        mistakes: [
          "Jumping into the top position.",
          "Dropping rapidly.",
          "Continuing after losing shoulder control.",
        ],
        progression: [
          "Assisted pull-up",
          "Short negative",
          "Controlled 3–5 second negative",
          "Standard pull-up",
        ],
        recommendation: "Use a stable platform and assistance for mounting. Avoid this exercise if you cannot control the descent.",
      },
      {
        name: "Standard pull-up",
        level: "Advanced",
        duration: "2–3 sets × 1–5 repetitions",
        target: "Back and upper-body pulling strength",
        bodyPart: "Latissimus dorsi",
        secondaryMuscles: "Biceps, forearms and shoulder stabilizers",
        category: "Vertical pull",
        steps: [
          "Grip a securely installed bar with hands slightly wider than shoulder-width.",
          "Begin from a controlled hang.",
          "Draw your shoulder blades down and engage your upper back.",
          "Pull your body upward until your chin clears the bar without straining your neck.",
          "Lower slowly until your arms are extended.",
        ],
        breathing: "Exhale while pulling up and inhale while lowering.",
        mistakes: [
          "Kipping or swinging.",
          "Straining the neck to reach the bar.",
          "Dropping too quickly.",
          "Continuing when shoulder control is lost.",
        ],
        progression: [
          "Dead hang",
          "Scapular pull-up",
          "Assisted pull-up",
          "Negative pull-up",
          "Standard pull-up",
        ],
        recommendation: "Build up through assisted variations first. Full pull-ups are a later progression, not a beginner requirement.",
      },
      {
        name: "Wrist extension",
        level: "Beginner",
        duration: "2 sets × 10 repetitions",
        target: "Wrist extensor strength",
        bodyPart: "Forearms",
        secondaryMuscles: "Wrist stabilizers",
        category: "Wrist extension",
        steps: [
          "Sit and rest your forearm on your thigh or a table.",
          "Keep your palm facing downward.",
          "Move your wrist upward slowly.",
          "Lower it under control.",
          "Repeat without moving the forearm.",
        ],
        breathing: "Breathe normally.",
        mistakes: [
          "Moving the entire forearm.",
          "Using momentum.",
          "Forcing the wrist through discomfort.",
        ],
        progression: [
          "Unloaded wrist movement",
          "Light resistance",
          "Gradually increased resistance",
        ],
        recommendation: "Start without additional weight. Introduce light resistance only if comfortable.",
      },
    ],
  },
  {
    id: "core",
    title: "Core stability",
    description: "Build control around your trunk, pelvis and spine.",
    purpose: "Improve stability during everyday movement and exercise.",
    icon: Shield,
    exercises: [
      {
        name: "Dead bug",
        level: "Beginner",
        duration: "2 sets × 5 repetitions per side",
        target: "Deep abdominal control",
        bodyPart: "Abdominals",
        secondaryMuscles: "Hip flexors and spinal stabilizers",
        category: "Anti-extension",
        steps: [
          "Lie on your back with arms pointing upward.",
          "Raise your legs with hips and knees bent at approximately 90 degrees.",
          "Gently brace your abdomen.",
          "Slowly extend one arm and the opposite leg.",
          "Return to the starting position and alternate sides.",
        ],
        breathing: "Exhale while extending and inhale while returning.",
        mistakes: [
          "Allowing the lower back to arch excessively.",
          "Moving too quickly.",
          "Extending farther than you can control.",
        ],
        progression: [
          "Single-leg heel tap",
          "Dead bug with arm movement",
          "Full opposite arm and leg extension",
        ],
        recommendation: "Begin by moving only one limb at a time if necessary.",
      },
      {
        name: "Bird dog",
        level: "Beginner",
        duration: "2 sets × 5 repetitions per side",
        target: "Core and spinal stability",
        bodyPart: "Core and lower back",
        secondaryMuscles: "Glutes and shoulders",
        category: "Anti-rotation",
        steps: [
          "Start on your hands and knees.",
          "Keep your hands beneath your shoulders and knees beneath your hips.",
          "Extend one arm and the opposite leg.",
          "Keep your hips facing the floor.",
          "Return slowly and alternate sides.",
        ],
        breathing: "Exhale during extension and inhale while returning.",
        mistakes: [
          "Rotating the hips.",
          "Raising the leg excessively.",
          "Arching the lower back.",
        ],
        progression: [
          "Arm extension only",
          "Leg extension only",
          "Opposite arm and leg extension",
          "Longer controlled holds",
        ],
        recommendation: "Prioritize balance and control over how high your limbs move.",
      },
      {
        name: "Knee plank",
        level: "Beginner",
        duration: "2 sets × 10–20 seconds",
        target: "Abdominal stability",
        bodyPart: "Abdominals",
        secondaryMuscles: "Shoulders and glutes",
        category: "Anti-extension",
        steps: [
          "Place your forearms on the floor.",
          "Rest your knees on the floor.",
          "Align your shoulders, hips and knees.",
          "Gently brace your abdomen.",
          "Hold while maintaining normal breathing.",
        ],
        breathing: "Breathe continuously. Do not hold your breath.",
        mistakes: [
          "Allowing the hips to sag.",
          "Raising the hips excessively.",
          "Holding beyond your ability to maintain form.",
        ],
        progression: [
          "Knee plank",
          "Longer knee plank",
          "Full plank",
          "Longer full plank",
        ],
        recommendation: "Build duration gradually while preserving alignment.",
      },
    ],
  },
  {
    id: "posture",
    title: "Posture",
    description: "Improve postural awareness and upper-body control.",
    purpose: "Develop comfortable alignment and control during sitting, standing and movement.",
    icon: PersonStanding,
    exercises: [
      {
        name: "Wall angel",
        level: "Beginner",
        duration: "2 sets × 6–10 repetitions",
        target: "Shoulder mobility and upper-back control",
        bodyPart: "Upper back and shoulders",
        secondaryMuscles: "Rotator cuff and scapular stabilizers",
        category: "Postural control",
        steps: [
          "Stand with your back near a wall.",
          "Keep your ribs relaxed rather than flaring them.",
          "Position your arms in a comfortable goalpost shape.",
          "Slowly slide your arms upward.",
          "Return to the starting position without forcing the range.",
        ],
        breathing: "Breathe naturally throughout.",
        mistakes: [
          "Forcing the hands against the wall.",
          "Arching the lower back.",
          "Shrugging the shoulders.",
        ],
        progression: [
          "Small-range wall slides",
          "Wall angels",
          "Larger comfortable range of motion",
        ],
        recommendation: "Move only through a comfortable range.",
      },
      {
        name: "Chin tuck",
        level: "Beginner",
        duration: "2 sets × 8 repetitions",
        target: "Neck control and postural awareness",
        bodyPart: "Deep neck flexors",
        secondaryMuscles: "Cervical stabilizers",
        category: "Neck control",
        steps: [
          "Sit or stand upright.",
          "Look straight ahead.",
          "Gently draw your chin backward, as if making a small double chin.",
          "Keep your head level rather than looking down.",
          "Hold briefly and release.",
        ],
        breathing: "Breathe normally.",
        mistakes: [
          "Tilting the head downward.",
          "Using excessive force.",
          "Holding your breath.",
        ],
        progression: [
          "Gentle chin tuck",
          "Short controlled holds",
          "Longer comfortable holds",
        ],
        recommendation: "Use gentle movements. Stop if you experience neck pain, dizziness or tingling.",
      },
      {
        name: "Scapular retraction",
        level: "Beginner",
        duration: "2 sets × 8–12 repetitions",
        target: "Upper-back and shoulder-blade control",
        bodyPart: "Middle trapezius and rhomboids",
        secondaryMuscles: "Rear shoulders",
        category: "Scapular control",
        steps: [
          "Stand or sit with your arms relaxed.",
          "Gently draw your shoulder blades toward each other.",
          "Keep your shoulders away from your ears.",
          "Hold for two seconds.",
          "Relax slowly.",
        ],
        breathing: "Exhale while drawing the shoulder blades together.",
        mistakes: [
          "Shrugging the shoulders.",
          "Overarching the lower back.",
          "Forcing the shoulder blades together.",
        ],
        progression: [
          "Unloaded scapular retraction",
          "Longer controlled holds",
          "Light resistance band rows",
        ],
        recommendation: "Use small, controlled movements.",
      },
    ],
  },
  {
    id: "grip",
    title: "Grip strength",
    description: "Build hand and forearm strength with controlled resistance.",
    purpose: "Improve gripping capacity and forearm endurance.",
    icon: Hand,
    exercises: [
      {
        name: "Hand-gripper squeeze",
        level: "Beginner",
        duration: "2 sets × 8–12 repetitions per hand",
        target: "Grip strength",
        bodyPart: "Finger flexors and forearms",
        secondaryMuscles: "Hand muscles and wrist stabilizers",
        category: "Crushing grip",
        steps: [
          "Hold the gripper comfortably in one hand.",
          "Position the handles securely in your palm and fingers.",
          "Squeeze until you reach a comfortable controlled contraction.",
          "Hold briefly.",
          "Release slowly rather than allowing the handles to snap open.",
        ],
        breathing: "Exhale while squeezing and inhale while releasing.",
        mistakes: [
          "Using excessive resistance.",
          "Releasing the handles suddenly.",
          "Training through wrist or finger pain.",
        ],
        progression: [
          "Light resistance",
          "More controlled repetitions",
          "Additional sets",
          "Gradually increased resistance",
        ],
        recommendation: "Start with manageable resistance and leave recovery time between sessions.",
      },
      {
        name: "Wrist extension",
        level: "Beginner",
        duration: "2 sets × 10 repetitions",
        target: "Wrist extensor muscles",
        bodyPart: "Forearms",
        secondaryMuscles: "Wrist stabilizers",
        category: "Wrist extension",
        steps: [
          "Sit and rest your forearm on your thigh or a table.",
          "Keep your palm facing downward.",
          "Move your wrist upward slowly.",
          "Lower it under control.",
          "Repeat without moving the forearm.",
        ],
        breathing: "Breathe normally.",
        mistakes: [
          "Moving the entire forearm.",
          "Using momentum.",
          "Forcing the wrist through discomfort.",
        ],
        progression: [
          "Unloaded wrist movement",
          "Light resistance",
          "Gradually increased resistance",
        ],
        recommendation: "Start without additional weight.",
      },
      {
        name: "Towel hold",
        level: "Beginner",
        duration: "2 sets × 10–20 seconds",
        target: "Grip endurance",
        bodyPart: "Finger flexors and forearms",
        secondaryMuscles: "Hand and wrist stabilizers",
        category: "Grip endurance",
        steps: [
          "Roll a small towel into a firm shape.",
          "Hold it securely in one hand.",
          "Squeeze gently but firmly.",
          "Maintain the hold without excessive wrist tension.",
          "Release and switch hands.",
        ],
        breathing: "Keep breathing normally.",
        mistakes: [
          "Squeezing as hard as possible.",
          "Holding until the hand loses control.",
          "Ignoring discomfort.",
        ],
        progression: [
          "Short towel holds",
          "Longer holds",
          "More controlled repetitions",
        ],
        recommendation: "Use short, controlled holds and gradually increase duration.",
      },
    ],
  },
  {
    id: "mobility",
    title: "Mobility",
    description: "Maintain comfortable joint movement and control.",
    purpose: "Improve movement quality and access to comfortable ranges of motion.",
    icon: Waves,
    exercises: [
      {
        name: "Cat-cow",
        level: "Beginner",
        duration: "2 sets × 8 repetitions",
        target: "Spinal mobility",
        bodyPart: "Spine",
        secondaryMuscles: "Abdominals and back muscles",
        category: "Spinal mobility",
        steps: [
          "Start on your hands and knees.",
          "Gently round your back upward.",
          "Return toward a comfortable neutral position.",
          "Allow a gentle extension of your spine without forcing it.",
          "Repeat slowly.",
        ],
        breathing: "Exhale while rounding and inhale while returning toward extension.",
        mistakes: [
          "Forcing the lower back.",
          "Moving too quickly.",
          "Trying to maximize the stretch.",
        ],
        progression: [
          "Small-range cat-cow",
          "Full comfortable range",
          "Slow coordinated repetitions",
        ],
        recommendation: "Use a comfortable range and move smoothly.",
      },
      {
        name: "Ankle circles",
        level: "Beginner",
        duration: "10 circles per direction, each ankle",
        target: "Ankle mobility",
        bodyPart: "Ankles",
        secondaryMuscles: "Foot stabilizers",
        category: "Joint mobility",
        steps: [
          "Sit comfortably with one foot slightly raised.",
          "Slowly draw circles with your toes.",
          "Complete circles in one direction.",
          "Reverse the direction.",
          "Switch feet.",
        ],
        breathing: "Breathe naturally.",
        mistakes: [
          "Moving too quickly.",
          "Forcing the ankle into painful positions.",
          "Moving the entire leg instead of the ankle.",
        ],
        progression: [
          "Small ankle circles",
          "Larger comfortable circles",
          "Controlled circles in both directions",
        ],
        recommendation: "Keep the circles smooth and pain-free.",
      },
      {
        name: "Hip flexor stretch",
        level: "Beginner",
        duration: "15–20 seconds per side",
        target: "Hip mobility",
        bodyPart: "Hip flexors",
        secondaryMuscles: "Quadriceps",
        category: "Static stretch",
        steps: [
          "Start in a half-kneeling position with one foot forward.",
          "Keep your torso upright.",
          "Gently tuck your pelvis.",
          "Shift forward slightly until you feel a mild stretch in the front of the rear hip.",
          "Hold and switch sides.",
        ],
        breathing: "Breathe slowly and normally.",
        mistakes: [
          "Arching the lower back.",
          "Pushing too far forward.",
          "Bouncing during the stretch.",
        ],
        progression: [
          "Short comfortable hold",
          "Longer hold",
          "Improved controlled hip extension",
        ],
        recommendation: "The stretch should feel mild, never painful.",
      },
      {
        name: "Thoracic rotation",
        level: "Beginner",
        duration: "2 sets × 6 repetitions per side",
        target: "Upper-back rotation",
        bodyPart: "Thoracic spine",
        secondaryMuscles: "Shoulder and trunk stabilizers",
        category: "Spinal mobility",
        steps: [
          "Lie on your side with knees comfortably bent.",
          "Extend both arms in front of you.",
          "Slowly rotate the upper arm and chest toward the opposite side.",
          "Follow your hand with your eyes if comfortable.",
          "Return slowly and repeat.",
        ],
        breathing: "Exhale during rotation and inhale while returning.",
        mistakes: [
          "Forcing the shoulder toward the floor.",
          "Allowing the knees to separate.",
          "Moving too quickly.",
        ],
        progression: [
          "Small-range rotation",
          "Larger comfortable rotation",
          "Controlled repeated rotations",
        ],
        recommendation: "Rotate only as far as comfortable.",
      },
    ],
  },
];

export default function Guide() {
  const [activePillar, setActivePillar] = useState("strength");
  const [expandedExercise, setExpandedExercise] = useState<string | null>(
    "Bodyweight squat"
  );
  const [search, setSearch] = useState("");

  const selected = pillars.find((pillar) => pillar.id === activePillar)!;
  const Icon = selected.icon;

  const filteredPillars = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return pillars;

    return pillars
      .map((pillar) => ({
        ...pillar,
        exercises: pillar.exercises.filter((exercise) =>
          [
            exercise.name,
            exercise.target,
            exercise.bodyPart,
            exercise.secondaryMuscles,
            exercise.category,
            pillar.title,
          ]
            .join(" ")
            .toLowerCase()
            .includes(query)
        ),
      }))
      .filter((pillar) => pillar.exercises.length > 0);
  }, [search]);

  function selectPillar(id: string) {
    setActivePillar(id);
    setExpandedExercise(null);
    setSearch("");
  }

  return (
    <DashboardLayout>
      <section className="page-intro">
        <div>
          <div className="eyebrow">ATHENA FITNESS / EXERCISE LIBRARY</div>
          <h2>Train every part of your body</h2>
          <p>
            Explore exercises by fitness pillar, understand which muscles
            they train and learn how to progress safely.
          </p>
        </div>
        <BookOpen size={36} />
      </section>

      <section className="panel guide-intro-panel">
        <h2>Train the whole athlete</h2>
        <p>
          A balanced fitness routine develops endurance, strength, core
          stability, posture, grip and mobility. You do not need to train
          everything intensely every day. Build consistency with manageable
          sessions and allow your body to recover.
        </p>
      </section>

      <section className="panel guide-search-panel">
        <div className="guide-search-input">
          <Search size={18} />
          <input
            type="search"
            placeholder="Search push-ups, pull-ups, chest, back, legs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {search && (
          <p className="guide-search-count">
            {filteredPillars.reduce(
              (total, pillar) => total + pillar.exercises.length,
              0
            )}{" "}
            exercises found
          </p>
        )}
      </section>

      {!search && (
        <section className="guide-pillar-grid">
          {pillars.map((pillar) => {
            const PillarIcon = pillar.icon;

            return (
              <button
                type="button"
                key={pillar.id}
                className={`guide-pillar-card ${
                  activePillar === pillar.id ? "active" : ""
                }`}
                onClick={() => selectPillar(pillar.id)}
              >
                <PillarIcon size={22} />
                <strong>{pillar.title}</strong>
                <span>{pillar.exercises.length} exercises</span>
              </button>
            );
          })}
        </section>
      )}

      {search ? (
        <section className="panel guide-detail-panel">
          <div className="section-heading">
            <div>
              <h2>Search results</h2>
              <p>Matching exercises and body parts</p>
            </div>
          </div>

          {filteredPillars.length === 0 ? (
            <div className="history-empty">
              <Search size={28} />
              <strong>No matching exercises</strong>
              <span>Try searching for a muscle group or exercise name.</span>
            </div>
          ) : (
            filteredPillars.map((pillar) => (
              <div key={pillar.id} className="guide-search-group">
                <h3>{pillar.title}</h3>

                {pillar.exercises.map((exercise) => (
                  <article className="guide-exercise" key={exercise.name}>
                    <button
                      type="button"
                      className="guide-exercise-toggle"
                      onClick={() =>
                        setExpandedExercise(
                          expandedExercise === exercise.name
                            ? null
                            : exercise.name
                        )
                      }
                      aria-expanded={expandedExercise === exercise.name}
                    >
                      <div>
                        <strong>{exercise.name}</strong>
                        <span>
                          {exercise.bodyPart} · {exercise.level}
                        </span>
                      </div>
                      <ChevronDown
                        size={20}
                        className={
                          expandedExercise === exercise.name
                            ? "guide-chevron open"
                            : "guide-chevron"
                        }
                      />
                    </button>

                    {expandedExercise === exercise.name && (
                      <ExerciseDetails exercise={exercise} />
                    )}
                  </article>
                ))}
              </div>
            ))
          )}
        </section>
      ) : (
        <section className="panel guide-detail-panel">
          <div className="guide-section-heading">
            <div className="guide-heading-icon">
              <Icon size={24} />
            </div>
            <div>
              <div className="eyebrow">TRAINING PILLAR</div>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
            </div>
          </div>

          <div className="guide-purpose">
            <strong>Why train this?</strong>
            <p>{selected.purpose}</p>
          </div>

          <div className="guide-exercise-list">
            {selected.exercises.map((exercise) => (
              <article className="guide-exercise" key={exercise.name}>
                <button
                  type="button"
                  className="guide-exercise-toggle"
                  onClick={() =>
                    setExpandedExercise(
                      expandedExercise === exercise.name
                        ? null
                        : exercise.name
                    )
                  }
                  aria-expanded={expandedExercise === exercise.name}
                >
                  <div>
                    <strong>{exercise.name}</strong>
                    <span>
                      {exercise.bodyPart} · {exercise.level} ·{" "}
                      {exercise.duration}
                    </span>
                  </div>
                  <ChevronDown
                    size={20}
                    className={
                      expandedExercise === exercise.name
                        ? "guide-chevron open"
                        : "guide-chevron"
                    }
                  />
                </button>

                {expandedExercise === exercise.name && (
                  <ExerciseDetails exercise={exercise} />
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="panel guide-safety-panel">
        <div className="section-heading">
          <div>
            <h2>Training principles</h2>
            <p>Rules for safe and sustainable progression</p>
          </div>
          <Info size={20} />
        </div>

        <ul>
          <li>Warm up for approximately 5 minutes before strength or cardio sessions.</li>
          <li>Prioritize controlled technique over repetitions or speed.</li>
          <li>Increase duration, repetitions or resistance gradually, not all at once.</li>
          <li>Allow recovery between demanding strength sessions.</li>
          <li>Use a properly installed pull-up bar. Never improvise with unstable furniture or doors.</li>
          <li>Stop an exercise if you experience sharp pain, dizziness or unusual symptoms.</li>
          <li>Finish with gentle movement and allow your breathing to return to normal.</li>
        </ul>
      </section>
    </DashboardLayout>
  );
}

function ExerciseDetails({ exercise }: { exercise: Exercise }) {
  return (
    <div className="guide-exercise-content">
      <div className="guide-target">
        <strong>Primary body part</strong>
        <span>{exercise.bodyPart}</span>

        <strong>Secondary muscles</strong>
        <span>{exercise.secondaryMuscles}</span>

        <strong>Movement category</strong>
        <span>{exercise.category}</span>

        <strong>Primary target</strong>
        <span>{exercise.target}</span>
      </div>

      <h3>How to perform</h3>
      <ol>
        {exercise.steps.map((step, index) => (
          <li key={index}>{step}</li>
        ))}
      </ol>

      <div className="guide-info-block">
        <strong>Breathing</strong>
        <p>{exercise.breathing}</p>
      </div>

      <div className="guide-info-block">
        <strong>Common mistakes</strong>
        <ul>
          {exercise.mistakes.map((mistake) => (
            <li key={mistake}>{mistake}</li>
          ))}
        </ul>
      </div>

      <div className="guide-info-block">
        <strong>Exercise progression</strong>
        <ol>
          {exercise.progression.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>

      <div className="guide-recommendation">
        <strong>Beginner recommendation</strong>
        <p>{exercise.recommendation}</p>
        <p>
          <strong>Suggested starting volume:</strong> {exercise.duration}
        </p>
      </div>
    </div>
  );
}
