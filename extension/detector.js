const DARK_PATTERN_RULES = [
  {
    category: "Hidden Auto-Renewal / Subscription Trap",
    regex: /(automatic(?:ally)? renew|billed every|recurring charge|unless canceled|subscription continues)/i,
    points: 35,
    severity: "high",
    explanation: "Free trial or checkout quietly converts into a recurring paid subscription."
  },
  {
    category: "Obstruction / Hard-to-Cancel Maze",
    regex: /(calling our support|call to cancel|business days prior|cancellation fee|non-refundable)/i,
    points: 30,
    severity: "high",
    explanation: "Makes canceling intentionally difficult or penalizes you with hidden exit fees."
  },
  {
    category: "Sneak into Basket / Pre-Checked Add-On",
    regex: /(\[x\]|pre-selected|protection insurance|added to your cart|optional coverage included)/i,
    points: 30,
    severity: "high",
    explanation: "Extra paid add-on appears pre-selected or bundled without clear consent."
  },
  {
    category: "Fake Urgency & Scarcity Pressure",
    regex: /(only \d+ (?:item|left)|expires in \d+:\d+|people are viewing|hurry!|act now before)/i,
    points: 20,
    severity: "medium",
    explanation: "Uses artificial countdowns or low-stock alerts to rush your decision."
  },
  {
    category: "Confirmshaming (Guilt-Trip Opt-Out)",
    regex: /(hate saving money|prefer paying full price|no thanks, i don't want|i like losing)/i,
    points: 20,
    severity: "medium",
    explanation: "Uses manipulative guilt-tripping language to pressure you into clicking Accept."
  }
];

function analyzeDarkPatterns(text) {
  let score = 0;
  const findings = [];

  DARK_PATTERN_RULES.forEach(rule => {
    const match = text.match(rule.regex);
    if (match) {
      score += rule.points;
      findings.push({
        category: rule.category,
        explanation: rule.explanation,
        points: rule.points,
        severity: rule.severity,
        matched: match[0]
      });
    }
  });

  score = Math.min(score, 100);
  const level = score >= 60 ? "HIGH RISK" : score >= 25 ? "MODERATE RISK" : "LOW RISK";
  return { score, level, findings };
}