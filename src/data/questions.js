export const QUESTIONS = {
  q1_crisis: {
    id: 'q1_crisis',
    kicker: 'Opening Scenario',
    text: 'When your city faces an unexpected crisis, what is your immediate instinct?',
    options: [
      {
        label: 'Step forward immediately to shield those in danger.',
        weights: { courage: 18, empathy: 12, determination: 14 },
      },
      {
        label: 'Analyze the threat and uncover the hidden pattern behind it.',
        weights: { intelligence: 18, strategy: 15, independence: 8 },
      },
      {
        label: 'Unite people around a clear plan and coordinate the response.',
        weights: { leadership: 18, strategy: 12, courage: 10 },
      },
      {
        label: 'Improvise an unconventional solution nobody else considered.',
        weights: { creativity: 18, independence: 14, intelligence: 10 },
      },
    ],
  },
  q2_protect: {
    id: 'q2_protect',
    kicker: 'Under Pressure',
    text: 'A close ally is outnumbered and losing ground. How do you intervene?',
    options: [
      {
        label: 'Draw the danger toward yourself so they can regroup.',
        weights: { courage: 16, empathy: 16, determination: 12 },
      },
      {
        label: 'Create a sudden diversion that shifts the terrain in your favor.',
        weights: { creativity: 14, strategy: 15, intelligence: 10 },
      },
      {
        label: 'Rally nearby allies and establish a defensive perimeter.',
        weights: { leadership: 17, empathy: 11, courage: 10 },
      },
      {
        label: 'Strike the key weak point alone with total precision.',
        weights: { independence: 16, determination: 15, courage: 11 },
      },
    ],
  },
  q2_analyze: {
    id: 'q2_analyze',
    kicker: 'Deep Investigation',
    text: 'You discover the crisis is far more complex than it first appeared. What guides your next move?',
    options: [
      {
        label: 'Build a prototype or tool to neutralize the root cause.',
        weights: { intelligence: 17, creativity: 16, determination: 10 },
      },
      {
        label: 'Map out every faction’s motives before revealing your hand.',
        weights: { strategy: 18, intelligence: 14, independence: 10 },
      },
      {
        label: 'Share your findings with trusted partners to act faster together.',
        weights: { leadership: 14, empathy: 14, intelligence: 10 },
      },
      {
        label: 'Follow an instinct others dismiss as impossible.',
        weights: { independence: 15, creativity: 14, courage: 12 },
      },
    ],
  },
  q2_unite: {
    id: 'q2_unite',
    kicker: 'Command & Trust',
    text: 'Your team disagrees sharply on the best path forward. How do you resolve the standoff?',
    options: [
      {
        label: 'Listen to every voice, then commit to the most principled choice.',
        weights: { leadership: 16, empathy: 16, courage: 10 },
      },
      {
        label: 'Present cold logic and probabilities until the optimal route is clear.',
        weights: { intelligence: 16, strategy: 16, leadership: 9 },
      },
      {
        label: 'Split into agile cells so each person plays to their strengths.',
        weights: { strategy: 15, creativity: 12, leadership: 14 },
      },
      {
        label: 'Take responsibility yourself and move while others debate.',
        weights: { independence: 16, determination: 15, courage: 12 },
      },
    ],
  },
  q2_unconventional: {
    id: 'q2_unconventional',
    kicker: 'Breaking the Rules',
    text: 'Traditional methods have failed completely. What kind of breakthrough do you trust?',
    options: [
      {
        label: 'Bending technology or knowledge in a way never tried before.',
        weights: { creativity: 17, intelligence: 16, independence: 10 },
      },
      {
        label: 'Using humor, misdirection, and surprise to rattle the opposition.',
        weights: { creativity: 18, independence: 14, courage: 10 },
      },
      {
        label: 'Trusting raw emotion and intuition when logic reaches its limit.',
        weights: { empathy: 15, creativity: 13, determination: 14 },
      },
      {
        label: 'Refusing to quit and forcing a path through sheer willpower.',
        weights: { determination: 18, courage: 15, independence: 11 },
      },
    ],
  },
  q3_sacrifice: {
    id: 'q3_sacrifice',
    kicker: 'Moral Crossroads',
    text: 'You can save a few people with certainty, or risk everything to save everyone. What do you choose?',
    options: [
      {
        label: 'Risk everything—no one gets left behind on my watch.',
        weights: { courage: 17, empathy: 16, determination: 14 },
      },
      {
        label: 'Calculate the odds and engineer a third option.',
        weights: { intelligence: 16, creativity: 15, strategy: 13 },
      },
      {
        label: 'Secure the certain victory first, then build from strength.',
        weights: { strategy: 17, determination: 13, independence: 10 },
      },
      {
        label: 'Ask the group to stand together and share the risk.',
        weights: { leadership: 16, empathy: 14, courage: 11 },
      },
    ],
  },
  q3_intel: {
    id: 'q3_intel',
    kicker: 'Information Advantage',
    text: 'You uncover a secret that could shatter your team’s morale if revealed right now. What do you do?',
    options: [
      {
        label: 'Tell the truth immediately; trust cannot survive deception.',
        weights: { courage: 14, leadership: 15, empathy: 13 },
      },
      {
        label: 'Hold the secret until you have a countermeasure ready.',
        weights: { strategy: 18, intelligence: 14, independence: 11 },
      },
      {
        label: 'Share it privately with one person you trust most.',
        weights: { empathy: 15, strategy: 11, leadership: 10 },
      },
      {
        label: 'Use the secret as leverage to outmaneuver your rivals.',
        weights: { independence: 15, creativity: 13, strategy: 14 },
      },
    ],
  },
  q4_environment: {
    id: 'q4_environment',
    kicker: 'Your Element',
    text: 'Where do you feel most capable and alive?',
    options: [
      {
        label: 'Inside a workshop or lab building what does not exist yet.',
        weights: { intelligence: 16, creativity: 16, independence: 10 },
      },
      {
        label: 'On the front line where conviction is tested in real time.',
        weights: { courage: 17, determination: 15, leadership: 10 },
      },
      {
        label: 'In quiet contemplation, studying forces others overlook.',
        weights: { intelligence: 14, independence: 14, strategy: 13 },
      },
      {
        label: 'Surrounded by people you care about, keeping everyone steady.',
        weights: { empathy: 18, leadership: 12, determination: 9 },
      },
    ],
  },
  q5_conflict: {
    id: 'q5_conflict',
    kicker: 'Approach to Conflict',
    text: 'When someone challenges your authority or vision, how do you respond?',
    options: [
      {
        label: 'Outthink them with preparation they never saw coming.',
        weights: { strategy: 17, intelligence: 15, independence: 9 },
      },
      {
        label: 'Stand your ground calmly and let your actions speak.',
        weights: { determination: 16, courage: 15, leadership: 11 },
      },
      {
        label: 'Disarm the tension with wit and unexpected charm.',
        weights: { creativity: 16, empathy: 11, independence: 12 },
      },
      {
        label: 'Seek to understand what drives them before escalating.',
        weights: { empathy: 17, leadership: 12, intelligence: 10 },
      },
    ],
  },
  q6_power: {
    id: 'q6_power',
    kicker: 'Nature of Strength',
    text: 'If you could master one extraordinary capability, which resonates most?',
    options: [
      {
        label: 'Command over storms, energy, or raw elemental force.',
        weights: { courage: 15, determination: 15, independence: 11 },
      },
      {
        label: 'Insight into time, perception, and hidden dimensions.',
        weights: { intelligence: 17, strategy: 14, creativity: 13 },
      },
      {
        label: 'Unmatched precision, agility, and sensory awareness.',
        weights: { determination: 14, independence: 14, courage: 13 },
      },
      {
        label: 'The ability to heal, shield, and uplift those around you.',
        weights: { empathy: 18, leadership: 14, courage: 10 },
      },
    ],
  },
  q7_solo_vs_team: {
    id: 'q7_solo_vs_team',
    kicker: 'Working Style',
    text: 'On a high-stakes mission, what role brings out your best?',
    options: [
      {
        label: 'The solitary specialist who handles the impossible leg alone.',
        weights: { independence: 18, determination: 14, courage: 11 },
      },
      {
        label: 'The architect designing the master plan from start to finish.',
        weights: { strategy: 18, intelligence: 15, leadership: 10 },
      },
      {
        label: 'The commander keeping the entire squad united and focused.',
        weights: { leadership: 18, courage: 13, empathy: 11 },
      },
      {
        label: 'The wildcard who adapts on the fly when plans collapse.',
        weights: { creativity: 17, independence: 13, courage: 12 },
      },
    ],
  },
  q8_flaw: {
    id: 'q8_flaw',
    kicker: 'Shadow Side',
    text: 'Which personal tendency are you most likely to struggle with?',
    options: [
      {
        label: 'Carrying too much responsibility alone instead of asking for help.',
        weights: { independence: 15, determination: 14, empathy: 9 },
      },
      {
        label: 'Overanalyzing every angle before trusting the moment.',
        weights: { intelligence: 16, strategy: 15, creativity: 8 },
      },
      {
        label: 'Letting pride or intensity push people away.',
        weights: { independence: 14, courage: 12, determination: 13 },
      },
      {
        label: 'Feeling others’ pain so deeply it weighs on every decision.',
        weights: { empathy: 18, courage: 10, leadership: 9 },
      },
    ],
  },
  q9_legacy: {
    id: 'q9_legacy',
    kicker: 'Core Motivation',
    text: 'What matters most to you when a long chapter finally comes to an end?',
    options: [
      {
        label: 'Knowing the people I love are safe and free.',
        weights: { empathy: 17, courage: 14, determination: 12 },
      },
      {
        label: 'Leaving behind ideas or creations that outlive me.',
        weights: { creativity: 16, intelligence: 16, strategy: 10 },
      },
      {
        label: 'Proving that I stayed true to my own code without compromise.',
        weights: { independence: 16, determination: 16, courage: 11 },
      },
      {
        label: 'Building a stronger, fairer world that stands together.',
        weights: { leadership: 17, empathy: 13, strategy: 12 },
      },
    ],
  },
  q10_order: {
    id: 'q10_order',
    kicker: 'Worldview',
    text: 'When a system is broken and unfair, what is the right response?',
    options: [
      {
        label: 'Reform it from within through steady, principled leadership.',
        weights: { leadership: 16, strategy: 13, empathy: 12 },
      },
      {
        label: 'Build a smarter alternative that makes the old system obsolete.',
        weights: { intelligence: 16, creativity: 16, independence: 10 },
      },
      {
        label: 'Protect the vulnerable directly, regardless of what the rules say.',
        weights: { courage: 16, empathy: 15, independence: 12 },
      },
      {
        label: 'Tear down the old order so something stronger can rise.',
        weights: { determination: 17, independence: 15, strategy: 12 },
      },
    ],
  },
  q11_intuition: {
    id: 'q11_intuition',
    kicker: 'Decision Rhythm',
    text: 'With only seconds left to decide, what do you trust most?',
    options: [
      {
        label: 'Pattern recognition and rapid mental calculation.',
        weights: { intelligence: 17, strategy: 15, creativity: 9 },
      },
      {
        label: 'Gut instinct honed by hard experience.',
        weights: { courage: 15, independence: 15, determination: 12 },
      },
      {
        label: 'Reading the faces and emotions of the people beside me.',
        weights: { empathy: 17, leadership: 14, courage: 9 },
      },
      {
        label: 'A bold leap that no opponent would ever predict.',
        weights: { creativity: 17, courage: 14, independence: 12 },
      },
    ],
  },
  q12_finale: {
    id: 'q12_finale',
    kicker: 'Final Resonance',
    text: 'If a portal opened to a universe shaped by your spirit, what would define it?',
    options: [
      {
        label: 'Boundless invention, gleaming horizon, and endless discovery.',
        weights: { intelligence: 16, creativity: 16, strategy: 10 },
      },
      {
        label: 'Unbreakable loyalty, shared purpose, and luminous hope.',
        weights: { empathy: 16, leadership: 16, courage: 12 },
      },
      {
        label: 'Fierce independence, untamed skies, and absolute resolve.',
        weights: { independence: 17, determination: 16, courage: 13 },
      },
      {
        label: 'Hidden mysteries, shifting realities, and cosmic order.',
        weights: { strategy: 16, intelligence: 13, creativity: 14 },
      },
    ],
  },
};

