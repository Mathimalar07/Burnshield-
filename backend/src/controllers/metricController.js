const Metric = require('../models/Metric');

// @desc    Track metrics
// @route   POST /api/metrics/track
// @access  Private
const trackMetrics = async (req, res) => {
  const { typingSpeed, screenUsageTime, emotion, assessmentScore } = req.body;

  // Advanced Burnout Logic (0 - 100)
  let baseScore = 0;
  
  // 1. Screen Usage Time (Max 30 points)
  // More time = higher score. e.g. 2 hours (7200s) = 30 points.
  let screenScore = Math.min((screenUsageTime / 7200) * 30, 30);
  baseScore += screenScore;

  // 2. Typing Speed (Max 30 points)
  // Sudden drop or very low speed = Risk. Normal speed ~= 40-60 wpm.
  // We'll penalize low speed heavily
  let typingScore = 0;
  if (screenUsageTime > 15) {
    if (typingSpeed < 20) typingScore = 30;
    else if (typingSpeed < 40) typingScore = 15;
    else typingScore = 5; // Healthy typing speed
    baseScore += typingScore;
  }

  // 3. Emotion Detection (Max 40 points)
  let emotionScore = 0;
  if (['sad', 'angry', 'fear', 'disgusted', 'stressed'].includes(emotion)) {
    emotionScore = 40;
  } else if (emotion === 'neutral') {
    emotionScore = 20;
  } else if (emotion === 'focused') {
    // focused but too much screen time is draining
    emotionScore = screenUsageTime > 3600 ? 25 : 10;
  } else if (emotion === 'happy') {
    emotionScore = 0;
  }
  baseScore += emotionScore;

  // 4. Assessment Score (Overrides or Blends)
  let finalScore = Math.round(baseScore);
  
  if (assessmentScore !== null && assessmentScore !== undefined) {
    // If they took the assessment, blend it. 
    // Say assessment is out of 100. We average it, or override it if no camera data.
    if (typingSpeed === 0 && screenUsageTime === 0) {
      finalScore = assessmentScore;
    } else {
      finalScore = Math.round((finalScore + assessmentScore) / 2);
    }
  }

  // Ensure 0-100 bound
  finalScore = Math.max(0, Math.min(100, finalScore));

  let burnoutRisk = 'LOW';
  if (finalScore > 70) {
    burnoutRisk = 'HIGH';
  } else if (finalScore > 40) {
    burnoutRisk = 'MEDIUM';
  }

  const metric = new Metric({
    userId: req.user._id,
    typingSpeed: typingSpeed || 0,
    screenUsageTime: screenUsageTime || 0,
    emotion: emotion || null,
    assessmentScore: assessmentScore !== undefined ? assessmentScore : null,
    burnoutRisk,
    burnoutScore: finalScore,
  });

  const createdMetric = await metric.save();
  res.status(201).json(createdMetric);
};

// @desc    Get dashboard data
// @route   GET /api/metrics/dashboard
// @access  Private
const getDashboardData = async (req, res) => {
  const metrics = await Metric.find({ userId: req.user._id }).sort({ createdAt: 1 }).limit(100);
  
  if (!metrics || metrics.length === 0) {
    return res.json({
      metrics: [],
      currentRisk: 'LOW',
      currentScore: 0,
      avgTypingSpeed: 0,
      avgScreenTime: 0,
    });
  }

  const latest = metrics[metrics.length - 1];
  const currentRisk = latest.burnoutRisk;
  const currentScore = latest.burnoutScore || 0;
  const avgTypingSpeed = (metrics.reduce((acc, m) => acc + m.typingSpeed, 0) / metrics.length).toFixed(2);
  const avgScreenTime = (metrics.reduce((acc, m) => acc + m.screenUsageTime, 0) / metrics.length).toFixed(2);

  res.json({
    metrics,
    currentRisk,
    currentScore,
    avgTypingSpeed,
    avgScreenTime,
  });
};

module.exports = { trackMetrics, getDashboardData };
