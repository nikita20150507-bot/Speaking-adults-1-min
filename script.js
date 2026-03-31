document.addEventListener("DOMContentLoaded", () => {
  const topics = [
    // WORK & CAREER (10)
    {
      topic: "What makes a job truly satisfying?",
      support: "salary, meaning, growth, people, balance",
      followup: "1. Define a satisfying job<br>2. Give two reasons<br>3. Use a real example"
    },
    {
      topic: "Is it better to follow passion or choose stability?",
      support: "career, money, security, interests, risk",
      followup: "1. Choose a side<br>2. Explain why<br>3. Mention the downside of the other option"
    },
    {
      topic: "What skills matter most in the modern workplace?",
      support: "communication, adaptability, problem-solving, digital skills",
      followup: "1. Name the skill<br>2. Explain why it matters<br>3. Give a workplace example"
    },
    {
      topic: "Should people change careers if they feel stuck?",
      support: "growth, fear, money, identity, change",
      followup: "1. Give your opinion<br>2. Explain when change is a good idea<br>3. Mention one risk"
    },
    {
      topic: "What makes a good manager?",
      support: "leadership, fairness, communication, trust, feedback",
      followup: "1. Name key qualities<br>2. Explain why they matter<br>3. Compare good and bad management"
    },
    {
      topic: "Is remote work better than office work?",
      support: "freedom, focus, teamwork, routine, productivity",
      followup: "1. Compare both options<br>2. Say which one you prefer<br>3. Explain why"
    },
    {
      topic: "How important is networking for career success?",
      support: "connections, opportunities, skills, visibility, trust",
      followup: "1. Give your opinion<br>2. Explain how networking helps<br>3. Say whether it has limits"
    },
    {
      topic: "Should people keep work and personal life strictly separate?",
      support: "boundaries, stress, identity, balance, relationships",
      followup: "1. State your position<br>2. Explain the benefits<br>3. Mention one possible drawback"
    },
    {
      topic: "What is more important at work: talent or consistency?",
      support: "results, discipline, effort, growth, reliability",
      followup: "1. Choose one<br>2. Explain why<br>3. Use a practical example"
    },
    {
      topic: "Can a job still be worth doing if it is not your dream job?",
      support: "realism, money, growth, meaning, temporary choices",
      followup: "1. Give your opinion<br>2. Explain your reasoning<br>3. Mention when such a job makes sense"
    },

    // MONEY & LIFESTYLE (10)
    {
      topic: "What does financial freedom mean to you?",
      support: "security, independence, choices, debt, peace of mind",
      followup: "1. Define it<br>2. Explain why it matters<br>3. Say what helps people reach it"
    },
    {
      topic: "Is it better to spend money on experiences or things?",
      support: "travel, memories, comfort, status, value",
      followup: "1. Compare both<br>2. Say what you prefer<br>3. Explain why"
    },
    {
      topic: "Should adults learn personal finance at school?",
      support: "budgeting, savings, taxes, debt, planning",
      followup: "1. Give your opinion<br>2. Say what should be taught<br>3. Explain why it matters"
    },
    {
      topic: "Do people spend too much money trying to impress others?",
      support: "status, appearance, social pressure, lifestyle, insecurity",
      followup: "1. State your view<br>2. Explain why it happens<br>3. Give an example"
    },
    {
      topic: "Is saving money more important than enjoying life now?",
      support: "balance, future, pleasure, responsibility, priorities",
      followup: "1. Compare both sides<br>2. Say what balance looks like<br>3. Give a real-life example"
    },
    {
      topic: "What purchases are usually worth paying more for?",
      support: "quality, health, comfort, durability, value",
      followup: "1. Name one category<br>2. Explain why quality matters<br>3. Give an example"
    },
    {
      topic: "Should adults avoid debt whenever possible?",
      support: "loans, stress, opportunity, housing, education",
      followup: "1. Give your opinion<br>2. Explain when debt is risky<br>3. Mention when it may be useful"
    },
    {
      topic: "Why do people tend to spend more as they earn more?",
      support: "salary, spending, habits, expectations, satisfaction",
      followup: "1. Explain the idea<br>2. Say why it happens<br>3. Give an example"
    },
    {
      topic: "Do people need a budget to feel in control of life?",
      support: "money, stress, planning, awareness, discipline",
      followup: "1. State your view<br>2. Explain the benefits<br>3. Say whether budgeting suits everyone"
    },
    {
      topic: "What is the difference between being rich and being secure?",
      support: "wealth, stability, freedom, pressure, responsibility",
      followup: "1. Compare the ideas<br>2. Explain which matters more<br>3. Say why"
    },

    // RELATIONSHIPS & COMMUNICATION (10)
    {
      topic: "What makes communication truly effective?",
      support: "clarity, listening, tone, honesty, timing",
      followup: "1. Name the key factor<br>2. Explain why it matters<br>3. Give an example"
    },
    {
      topic: "Is honesty always the best policy in relationships?",
      support: "truth, kindness, timing, trust, conflict",
      followup: "1. Give your opinion<br>2. Explain the limits<br>3. Use a real-life example"
    },
    {
      topic: "What ruins relationships more often: poor communication or unmet expectations?",
      support: "conflict, assumptions, disappointment, clarity, trust",
      followup: "1. Choose one<br>2. Explain why<br>3. Compare it with the other factor"
    },
    {
      topic: "How important is emotional maturity in  relationships?",
      support: "conflict, self-control, empathy, growth, respect",
      followup: "1. Define it<br>2. Explain why it matters<br>3. Give an example"
    },
    {
      topic: "Should adults say what they feel more directly?",
      support: "clarity, fear, conflict, boundaries, honesty",
      followup: "1. State your view<br>2. Explain the benefits<br>3. Mention one risk"
    },
    {
      topic: "Can people stay close if they have very different lifestyles?",
      support: "values, routine, friendship, compromise, distance",
      followup: "1. Give your opinion<br>2. Explain what helps<br>3. Mention what makes it difficult"
    },
    {
      topic: "What makes someone easy to trust?",
      support: "consistency, honesty, reliability, actions, boundaries",
      followup: "1. Name the main quality<br>2. Explain why<br>3. Give an example"
    },
    {
      topic: "Is it healthy to avoid conflict to keep peace?",
      support: "silence, tension, communication, resentment, harmony",
      followup: "1. Give your opinion<br>2. Explain the cost of avoidance<br>3. Say when peacekeeping is useful"
    },
    {
      topic: "What is more important in friendship: loyalty or honesty?",
      support: "support, truth, conflict, trust, values",
      followup: "1. Choose one<br>2. Explain why<br>3. Mention the role of the other"
    },
    {
      topic: "How can adults maintain strong friendships over time?",
      support: "effort, distance, priorities, communication, routine",
      followup: "1. Name what matters most<br>2. Explain why<br>3. Give a practical example"
    },

    // TECHNOLOGY & AI (10)
    {
      topic: "Is technology making adult life easier or more overwhelming?",
      support: "speed, convenience, distraction, expectations, stress",
      followup: "1. Compare both sides<br>2. Say which is stronger<br>3. Explain why"
    },
    {
      topic: "How should adults use AI responsibly?",
      support: "support, ethics, thinking, accuracy, dependence",
      followup: "1. State your view<br>2. Give two rules<br>3. Explain why they matter"
    },
    {
      topic: "Are people becoming too dependent on digital tools?",
      support: "memory, convenience, independence, habits, skills",
      followup: "1. Give your opinion<br>2. Explain how dependence shows up<br>3. Give an example"
    },
    {
      topic: "Should people worry about privacy in everyday digital life?",
      support: "apps, data, tracking, safety, convenience",
      followup: "1. State your position<br>2. Explain the risks<br>3. Say what people can do"
    },
    {
      topic: "Is social media more useful for connection or comparison?",
      support: "community, insecurity, habits, image, mental health",
      followup: "1. Compare both roles<br>2. Say which is stronger<br>3. Explain why"
    },
    {
      topic: "Can adults stay informed without becoming overwhelmed by news?",
      support: "stress, habits, awareness, balance, media diet",
      followup: "1. Give your opinion<br>2. Explain what balance looks like<br>3. Give one practical habit"
    },
    {
      topic: "What modern technology would be hardest to live without?",
      support: "phone, maps, messaging, internet, payments",
      followup: "1. Name the technology<br>2. Explain why<br>3. Describe life without it"
    },
    {
      topic: "Does convenience make people less patient?",
      support: "speed, expectations, habits, frustration, culture",
      followup: "1. State your view<br>2. Explain why<br>3. Give an everyday example"
    },
    {
      topic: "Should adults limit screen time intentionally?",
      support: "focus, sleep, stress, habits, self-control",
      followup: "1. Give your opinion<br>2. Explain the benefits<br>3. Say what realistic limits look like"
    },
    {
      topic: "Can technology improve relationships, or does it mostly weaken them?",
      support: "distance, convenience, attention, misunderstanding, routine",
      followup: "1. Compare both sides<br>2. Say which effect is stronger<br>3. Explain why"
    },

    // HEALTH & BALANCE (10)
    {
      topic: "What does a balanced life look like for an adult?",
      support: "work, rest, health, relationships, time",
      followup: "1. Define balance<br>2. Explain why it is difficult<br>3. Give an example"
    },
    {
      topic: "Why do so many adults struggle to rest without guilt?",
      support: "productivity, pressure, value, habits, burnout",
      followup: "1. Explain the problem<br>2. Say why it happens<br>3. Suggest one solution"
    },
    {
      topic: "Is discipline more important than motivation for healthy habits?",
      support: "exercise, sleep, food, routine, consistency",
      followup: "1. Choose one<br>2. Explain why<br>3. Give a real-life example"
    },
    {
      topic: "What habit has the biggest effect on everyday well-being?",
      support: "sleep, movement, food, stress, boundaries",
      followup: "1. Name the habit<br>2. Explain why it matters<br>3. Give an example"
    },
    {
      topic: "How can adults protect their energy better?",
      support: "boundaries, people, work, sleep, priorities",
      followup: "1. Give your view<br>2. Name two ways<br>3. Explain why they help"
    },
    {
      topic: "Should adults take mental health as seriously as physical health?",
      support: "stress, stigma, balance, support, prevention",
      followup: "1. State your opinion<br>2. Explain why<br>3. Mention one practical habit"
    },
    {
      topic: "What is the difference between being busy and being productive?",
      support: "results, priorities, appearance, focus, habits",
      followup: "1. Compare the ideas<br>2. Explain why people confuse them<br>3. Give an example"
    },
    {
      topic: "Is burnout mainly a personal problem or a system problem?",
      support: "work culture, boundaries, pressure, expectations, recovery",
      followup: "1. Give your opinion<br>2. Explain your reasoning<br>3. Mention the other side"
    },
    {
      topic: "How important is sleep for good decision-making?",
      support: "clarity, mood, health, stress, judgment",
      followup: "1. Give your view<br>2. Explain the effect of poor sleep<br>3. Give a practical example"
    },
    {
      topic: "What does self-care actually mean beyond trends and marketing?",
      support: "rest, boundaries, habits, honesty, health",
      followup: "1. Define real self-care<br>2. Explain what it is not<br>3. Give an example"
    },

    // PERSONAL GROWTH & MINDSET (10)
    {
      topic: "Can adults still change in a meaningful way?",
      support: "habits, identity, effort, growth, age",
      followup: "1. Give your opinion<br>2. Explain what helps change happen<br>3. Give an example"
    },
    {
      topic: "What usually holds people back more: fear or comfort?",
      support: "risk, routine, confidence, change, growth",
      followup: "1. Choose one<br>2. Explain why<br>3. Compare it with the other"
    },
    {
      topic: "Is confidence built through action or through mindset first?",
      support: "experience, self-talk, courage, practice, progress",
      followup: "1. Give your opinion<br>2. Explain why<br>3. Use a real example"
    },
    {
      topic: "Why do some adults stop trying new things?",
      support: "fear, routine, embarrassment, energy, identity",
      followup: "1. Explain the reason<br>2. Say what people lose because of it<br>3. Suggest one solution"
    },
    {
      topic: "What makes a goal realistic and sustainable?",
      support: "time, energy, systems, priorities, motivation",
      followup: "1. Define a realistic goal<br>2. Explain why many goals fail<br>3. Give an example"
    },
    {
      topic: "How important is self-awareness for personal growth?",
      support: "patterns, emotions, habits, feedback, reflection",
      followup: "1. Give your opinion<br>2. Explain why it matters<br>3. Give a practical example"
    },
    {
      topic: "Should people focus more on strengths or on weaknesses?",
      support: "improvement, confidence, growth, strategy, effort",
      followup: "1. Choose one approach<br>2. Explain why<br>3. Mention the role of the other"
    },
    {
      topic: "What is the healthiest way to deal with failure?",
      support: "ego, reflection, learning, recovery, perspective",
      followup: "1. Describe a healthy response<br>2. Explain why it works<br>3. Give an example"
    },
    {
      topic: "Do adults need ambition to live a meaningful life?",
      support: "purpose, peace, success, goals, values",
      followup: "1. Give your opinion<br>2. Explain your reasoning<br>3. Mention another path to meaning"
    },
    {
      topic: "What helps people stay consistent when motivation disappears?",
      support: "systems, habits, identity, discipline, environment",
      followup: "1. Name the key factor<br>2. Explain why<br>3. Give a practical example"
    },

    // SOCIETY & CULTURE (10)
    {
      topic: "Are modern adults under too much pressure to optimize everything?",
      support: "productivity, self-improvement, image, stress, perfection",
      followup: "1. State your view<br>2. Explain why it happens<br>3. Give an example"
    },
    {
      topic: "What does success look like in today’s society?",
      support: "money, status, peace, freedom, recognition",
      followup: "1. Describe the common view<br>2. Say whether you agree<br>3. Explain why"
    },
    {
      topic: "Do people care too much about being liked?",
      support: "approval, image, social media, confidence, fear",
      followup: "1. Give your opinion<br>2. Explain why it happens<br>3. Mention the cost"
    },
    {
      topic: "Should adults be more selective about whose opinions they value?",
      support: "boundaries, confidence, criticism, influence, trust",
      followup: "1. State your position<br>2. Explain why<br>3. Give a practical example"
    },
    {
      topic: "How has modern life changed the way adults form communities?",
      support: "online spaces, loneliness, convenience, distance, belonging",
      followup: "1. Describe the change<br>2. Explain one benefit<br>3. Explain one drawback"
    },
    {
      topic: "Is it harder now to focus deeply on one task?",
      support: "distraction, notifications, habits, attention, work",
      followup: "1. Give your opinion<br>2. Explain why<br>3. Suggest one solution"
    },
    {
      topic: "Are people becoming more open-minded or more defensive?",
      support: "identity, disagreement, media, values, discussion",
      followup: "1. Choose one trend<br>2. Explain why<br>3. Give an example"
    },
    {
      topic: "What role should tradition play in modern life?",
      support: "family, culture, identity, change, values",
      followup: "1. Give your view<br>2. Explain when tradition helps<br>3. Mention when it limits people"
    },
    {
      topic: "Should adults try to live more simply?",
      support: "stress, consumption, priorities, peace, focus",
      followup: "1. State your opinion<br>2. Explain the benefits<br>3. Give one example"
    },
    {
      topic: "Is modern life giving people more freedom or more confusion?",
      support: "choice, identity, pressure, direction, opportunity",
      followup: "1. Compare both sides<br>2. Say which is stronger<br>3. Explain why"
    },

    // TRAVEL & EXPERIENCE (10)
    {
      topic: "What makes travel meaningful rather than just entertaining?",
      support: "culture, perspective, novelty, reflection, comfort",
      followup: "1. Define meaningful travel<br>2. Explain why it matters<br>3. Give an example"
    },
    {
      topic: "Is it better to take frequent short trips or fewer longer trips?",
      support: "budget, rest, depth, routine, experience",
      followup: "1. Compare both options<br>2. Say which you prefer<br>3. Explain why"
    },
    {
      topic: "Do people learn more from travel or from daily life?",
      support: "perspective, habits, reflection, environment, growth",
      followup: "1. Choose one<br>2. Explain why<br>3. Compare it with the other"
    },
    {
      topic: "What kind of trip helps people reset mentally?",
      support: "nature, cities, solitude, comfort, pace",
      followup: "1. Describe the trip<br>2. Explain why it helps<br>3. Give an example"
    },
    {
      topic: "Should adults prioritize experiences over possessions?",
      support: "memories, value, identity, comfort, meaning",
      followup: "1. Give your opinion<br>2. Explain why<br>3. Mention one exception"
    },
    {
      topic: "What can travel teach people about themselves?",
      support: "adaptability, patience, fear, preferences, confidence",
      followup: "1. Name one lesson<br>2. Explain why travel reveals it<br>3. Give an example"
    },
    {
      topic: "Is solo travel valuable for adults?",
      support: "independence, confidence, safety, reflection, freedom",
      followup: "1. State your view<br>2. Explain the benefits<br>3. Mention one challenge"
    },
    {
      topic: "What matters more in travel: planning or spontaneity?",
      support: "structure, freedom, stress, surprises, safety",
      followup: "1. Choose one<br>2. Explain why<br>3. Mention when the other is useful"
    },
    {
      topic: "How does travel change the way people see home?",
      support: "comparison, appreciation, culture, routine, perspective",
      followup: "1. Explain the effect<br>2. Give an example<br>3. Say whether it is positive"
    },
    {
      topic: "What is one place every adult should experience at least once?",
      support: "nature, city, culture, history, meaning",
      followup: "1. Name the place<br>2. Explain why it matters<br>3. Describe the experience"
    },

    // VALUES & DECISIONS (10)
    {
      topic: "What value should guide major life decisions most strongly?",
      support: "freedom, security, honesty, growth, family",
      followup: "1. Name the value<br>2. Explain why it matters<br>3. Give a life example"
    },
    {
      topic: "How do adults know when they are living according to their values?",
      support: "choices, habits, priorities, peace, consistency",
      followup: "1. Explain the signs<br>2. Say why this matters<br>3. Give an example"
    },
    {
      topic: "Is peace more valuable than excitement?",
      support: "stability, novelty, stress, happiness, personality",
      followup: "1. Compare both<br>2. Say which matters more to you<br>3. Explain why"
    },
    {
      topic: "Should adults make decisions based more on logic or intuition?",
      support: "thinking, feeling, risk, experience, judgment",
      followup: "1. Compare both<br>2. Say which you trust more<br>3. Give an example"
    },
    {
      topic: "What is one life decision people often underestimate?",
      support: "career, partner, location, habits, timing",
      followup: "1. Name the decision<br>2. Explain why it matters<br>3. Give an example"
    },
    {
      topic: "How important is timing in life decisions?",
      support: "readiness, pressure, opportunity, fear, patience",
      followup: "1. Give your opinion<br>2. Explain why timing matters<br>3. Mention one example"
    },
    {
      topic: "Should people trust their feelings when making important choices?",
      support: "intuition, fear, clarity, bias, wisdom",
      followup: "1. State your view<br>2. Explain when feelings help<br>3. Explain when they mislead"
    },
    {
      topic: "What usually matters more in the long run: comfort or courage?",
      support: "risk, growth, stability, fear, opportunity",
      followup: "1. Choose one<br>2. Explain why<br>3. Give a real-life example"
    },
    {
      topic: "Can people have a good life without a clear purpose?",
      support: "meaning, peace, direction, goals, contentment",
      followup: "1. Give your opinion<br>2. Explain your reasoning<br>3. Mention an alternative view"
    },
    {
      topic: "What does it mean to live intentionally?",
      support: "choices, awareness, habits, priorities, values",
      followup: "1. Define the idea<br>2. Explain why it matters<br>3. Give one practical example"
    }
  ];

  const starterSets = [
    [
      "From my perspective...",
      "One important point is that...",
      "A clear example of this is...",
      "On the other hand...",
      "What matters most here is...",
      "Overall, I would say that..."
    ]
  ];

  const timeButtons = document.querySelectorAll(".time-btn");
  const timerDisplay = document.getElementById("timerDisplay");
  const timerStatus = document.getElementById("timerStatus");
  const progressBar = document.getElementById("progressBar");

  const startBtn = document.getElementById("startBtn");
  const stopBtn = document.getElementById("stopBtn");
  const resetBtn = document.getElementById("resetBtn");

  const spinBtn = document.getElementById("spinBtn");
  const nextBtn = document.getElementById("nextBtn");

  const topicBadge = document.getElementById("topicBadge");
  const topicText = document.getElementById("topicText");
  const supportText = document.getElementById("supportText");
  const followupText = document.getElementById("followupText");
  const starterList = document.getElementById("starterList");

  let selectedMinutes = 1;
  let totalSeconds = 60;
  let remainingSeconds = 60;
  let timerInterval = null;
  let spinInterval = null;
  let lastTopicIndex = -1;

  const radius = 132;
  const circumference = 2 * Math.PI * radius;

  progressBar.style.strokeDasharray = `${circumference}`;
  progressBar.style.strokeDashoffset = "0";
  topicBadge.textContent = `${topics.length} topics`;

  function formatTime(seconds) {
    const min = Math.floor(seconds / 60).toString().padStart(2, "0");
    const sec = (seconds % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
  }

  function updateTimerUI() {
    timerDisplay.textContent = formatTime(remainingSeconds);
    const progress = remainingSeconds / totalSeconds;
    progressBar.style.strokeDashoffset = `${circumference * (1 - progress)}`;
    timerStatus.textContent = `Selected time: ${selectedMinutes} minute${selectedMinutes > 1 ? "s" : ""}`;
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimer() {
    if (timerInterval) return;

    if (remainingSeconds <= 0) {
      remainingSeconds = totalSeconds;
      updateTimerUI();
    }

    timerInterval = setInterval(() => {
      remainingSeconds -= 1;

      if (remainingSeconds <= 0) {
        remainingSeconds = 0;
        updateTimerUI();
        stopTimer();
        timerStatus.textContent = "Time is up. Finish your final sentence.";
        return;
      }

      updateTimerUI();
    }, 1000);
  }

  function resetTimer() {
    stopTimer();
    remainingSeconds = totalSeconds;
    updateTimerUI();
  }

  function setMinutes(minutes) {
    selectedMinutes = minutes;
    totalSeconds = minutes * 60;
    remainingSeconds = totalSeconds;
    stopTimer();

    timeButtons.forEach((btn) => btn.classList.remove("active"));
    const activeBtn = document.querySelector(`.time-btn[data-minutes="${minutes}"]`);
    if (activeBtn) activeBtn.classList.add("active");

    updateTimerUI();
  }

  function randomIndex(max) {
    return Math.floor(Math.random() * max);
  }

  function getNewTopic() {
    let index;
    do {
      index = randomIndex(topics.length);
    } while (index === lastTopicIndex && topics.length > 1);

    lastTopicIndex = index;
    return topics[index];
  }

  function renderStarterSet() {
    const set = starterSets[0];
    starterList.innerHTML = "";

    set.forEach((starter) => {
      const chip = document.createElement("span");
      chip.className = "starter-chip";
      chip.textContent = starter;
      starterList.appendChild(chip);
    });
  }

  function showTopic(topicObj) {
    topicText.textContent = topicObj.topic;
    supportText.textContent = topicObj.support;
    followupText.innerHTML = topicObj.followup;
    renderStarterSet();
  }

  function spinTopic() {
    if (spinInterval) return;

    topicText.classList.add("flash");
    supportText.textContent = "ideas, reasons, examples, consequences, personal perspective";
    followupText.innerHTML = "1. Take a position<br>2. Develop your reasoning<br>3. Add an example";

    let ticks = 0;

    spinInterval = setInterval(() => {
      const quickTopic = topics[randomIndex(topics.length)];
      topicText.textContent = quickTopic.topic;
      ticks += 1;

      if (ticks >= 14) {
        clearInterval(spinInterval);
        spinInterval = null;
        topicText.classList.remove("flash");

        const finalTopic = getNewTopic();
        showTopic(finalTopic);
      }
    }, 85);
  }

  timeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const minutes = Number(btn.dataset.minutes);
      setMinutes(minutes);
    });
  });

  startBtn.addEventListener("click", startTimer);
  stopBtn.addEventListener("click", stopTimer);
  resetBtn.addEventListener("click", resetTimer);

  spinBtn.addEventListener("click", spinTopic);
  nextBtn.addEventListener("click", spinTopic);

  updateTimerUI();
  renderStarterSet();
});