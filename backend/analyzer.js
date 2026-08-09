const RULES = [
  {
    id: "BURNOUT",
    keywords: ["tired", "exhausted", "burnout", "burned out", "no energy", "worn out", "drained", "fatigued"],
    errorType: "BurnoutException",
    severity: "HIGH",
    trace: [
      "at SleepQuality.check() — insufficient rest detected",
      "at FocusModule.render() — attention span degraded",
      "at Patience.handle() — irritability threshold exceeded"
    ],
    fixes: [
      "Aim for 7-8 hours of uninterrupted sleep",
      "Take a 20-minute screen-free break each day",
      "Cut today's task list by 50%"
    ]
  },
  {
    id: "ANXIETY",
    keywords: ["anxious", "worried", "nervous", "panic", "scared", "afraid", "anxiety", "restless"],
    errorType: "AnxietyOverflowError",
    severity: "HIGH",
    trace: [
      "at ThoughtLoop.run() — infinite worst-case scenario loop detected",
      "at NervousSystem.spike() — cortisol level above baseline",
      "at PresentMoment.access() — permission denied, stuck in future state"
    ],
    fixes: [
      "Try the 4-7-8 breathing technique",
      "Write down the worry and rate its real likelihood",
      "Spend 5 minutes grounding yourself in the present moment"
    ]
  },
  {
    id: "ANGER",
    keywords: ["angry", "furious", "irritated", "mad", "frustrated", "rage", "annoyed"],
    errorType: "RageStackOverflow",
    severity: "MEDIUM",
    trace: [
      "at TriggerListener.onEvent() — unhandled frustration event",
      "at ToleranceBuffer.push() — buffer capacity exceeded",
      "at CalmState.restore() — rollback failed"
    ],
    fixes: [
      "Count to 10 before responding",
      "Release the energy through physical activity (walk, run)",
      "Step away from the situation for 15 minutes, then return"
    ]
  },
  {
    id: "SADNESS",
    keywords: ["sad", "depressed", "down", "lonely", "hopeless", "upset", "crying", "low"],
    errorType: "LowMoodSignal",
    severity: "MEDIUM",
    trace: [
      "at MotivationEngine.init() — startup failed, low fuel",
      "at SocialConnection.ping() — no response, isolation detected",
      "at Hope.render() — component returned null"
    ],
    fixes: [
      "Talk to someone you trust for 10 minutes",
      "Set one small, easy-to-complete task",
      "If this feeling persists, consider reaching out to a professional"
    ]
  },
  {
    id: "OVERWHELM",
    keywords: ["overwhelmed", "too much", "no time", "can't keep up", "overloaded", "swamped", "pressure"],
    errorType: "TaskQueueOverflow",
    severity: "HIGH",
    trace: [
      "at PriorityQueue.push() — capacity exceeded, tasks unprocessed",
      "at TimeManager.allocate() — insufficient resources",
      "at DecisionMaker.select() — too many candidates, deadlock"
    ],
    fixes: [
      "Sort tasks using the Eisenhower matrix",
      "Pick only the 3 most important tasks for today",
      "Don't hesitate to ask for help when needed"
    ]
  }
];

const DEFAULT_RULE = {
  id: "STABLE",
  errorType: "NoCriticalErrorFound",
  severity: "LOW",
  trace: [
    "at EmotionalState.scan() — no critical exceptions detected",
    "at Baseline.compare() — within normal range"
  ],
  fixes: [
    "Keep up your current routine",
    "Continue tracking your daily emotions",
    "Give yourself regular breaks throughout the day"
  ]
};

function normalize(text) {
  return text.toLowerCase();
}

function analyzeText(rawText) {
  const text = normalize(rawText || "");
  let matched = null;
  let matchCount = 0;

  for (const rule of RULES) {
    const count = rule.keywords.filter((k) => text.includes(k)).length;
    if (count > matchCount) {
      matchCount = count;
      matched = rule;
    }
  }

  const rule = matched || DEFAULT_RULE;

  return {
    input: rawText,
    status: matched ? "ERROR" : "OK",
    errorType: rule.errorType,
    severity: rule.severity,
    stackTrace: rule.trace,
    fixes: rule.fixes,
    timestamp: new Date().toISOString()
  };
}

module.exports = { analyzeText };
