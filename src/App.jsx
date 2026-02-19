import { useState, useEffect, useRef } from "react";

// ============================================================
// CLAW CITY — Production Build for EigenCompute
// Flexible NLP Chatbot + Enhanced UI + OpenAI/Anthropic
// ============================================================

const AGENT_CLASSES = [
  { type: "Workers", color: "#60a5fa", emoji: "⚒️" },
  { type: "Youth", color: "#34d399", emoji: "🎓" },
  { type: "Elites", color: "#f59e0b", emoji: "💼" },
  { type: "Bureaucrats", color: "#a78bfa", emoji: "📋" },
  { type: "Security", color: "#f87171", emoji: "🛡️" },
  { type: "Informal", color: "#fb923c", emoji: "🌑" },
  { type: "Intellectuals", color: "#38bdf8", emoji: "📰" },
  { type: "Marginalized", color: "#e879f9", emoji: "⚡" },
  { type: "Government", color: "#4ade80", emoji: "🏛️" },
];

const POWER_STRUCTURES = ["Centralized", "Decentralized", "Federal", "Anarchic"];

const MALE_NAMES = ["Marcus","Deon","Raul","Viktor","Jonah","Eli","Tomas","Kwame","Ivan","Luca","Ahmed","Samir","Rory","Silas","Andrei","Felix","Mateo","Cormac","Khalil","Tobias"];
const FEMALE_NAMES = ["Serena","Nadia","Leila","Yuna","Priya","Camille","Fatima","Zoe","Anika","Rosa","Mira","Ingrid","Lyra","Amara","Dagny","Petra","Soleil","Nkechi","Chiara","Esme"];
const SURNAMES = ["Morales","Petrov","Okonkwo","Singh","Delacroix","Nakamura","Brennan","Al-Rashid","Fontaine","Vasquez","Strand","Osei","Lawson","Holt","Reyes","Kowalski","Diallo","Ibanez","Thornton","Wren"];

function randomName(gender) {
  const pool = gender === "M" ? MALE_NAMES : FEMALE_NAMES;
  return `${pool[Math.floor(Math.random() * pool.length)]} ${SURNAMES[Math.floor(Math.random() * SURNAMES.length)]}`;
}

function initialConditions() {
  return {
    economic: {
      tax_rate: 40,
      capital_gains_tax: 20,
      corporate_tax: 25,
      welfare_intensity: 30,
      minimum_wage_pressure: 40,
      market_freedom: 60,
      banking_regulation_strictness: 50,
      credit_access_level: 50,
    },
    infrastructure: {
      infrastructure_investment: 50,
      housing_supply_pressure: 50,
      transport_quality: 50,
      energy_reliability: 60,
      digital_access: 55,
    },
    human_capital: {
      education_spending: 50,
      healthcare_access: 50,
      family_support: 40,
      youth_opportunity_index: 45,
      social_mobility_pressure: 40,
    },
    law_order: {
      police_funding: 50,
      judicial_effectiveness: 50,
      surveillance_level: 40,
      punishment_severity: 50,
      corruption_tolerance: 30,
    },
    information_culture: {
      media_openness: 60,
      information_freedom: 65,
      propaganda_intensity: 30,
      cultural_investment: 40,
      speech_restriction: 30,
    },
  };
}

function createAgent(agentClass, index, worldId) {
  const gender = Math.random() > 0.5 ? "M" : "F";
  return {
    id: `${worldId}-${agentClass.type}-${index}`,
    name: randomName(gender),
    gender,
    agentClass: agentClass.type,
    color: agentClass.color,
    emoji: agentClass.emoji,
    memory: [],
    sentiment: Math.floor(Math.random() * 40) - 10,
    economicBehavior: "stable",
    politicalAlignment: parseFloat((Math.random() * 2 - 1).toFixed(2)),
    isCriminal: false,
    isLeader: false,
    citizensRepresented: 1000,
    status: "active",
    lastPost: "",
  };
}

function generateAgents(config) {
  const agents = [];
  AGENT_CLASSES.forEach(ac => {
    const pct = config.classPcts[ac.type] || 0;
    const count = Math.max(1, Math.round((pct / 100) * config.totalAgents));
    for (let i = 0; i < count; i++) {
      agents.push(createAgent(ac, i, config.worldId));
    }
  });
  const gov = agents.find(a => a.agentClass === "Government");
  if (gov) gov.isLeader = true;
  return agents;
}

const TICK_MS = 18000;

function worldDate(ticks) {
  const day = Math.floor(ticks / 24) + 1;
  const hour = ticks % 24;
  const year = Math.floor(day / 365) + 1;
  const dayOfYear = (day % 365) + 1;
  return { year, day: dayOfYear, hour, totalDays: day };
}

// ── FLEXIBLE NLP COMMAND PARSER ───────────────────────────

function parseFlexibleCommand(input) {
  const lower = input.toLowerCase().trim();
  
  // Condition name mappings (flexible matching)
  const conditionAliases = {
    // Economic
    'tax': 'tax_rate',
    'taxes': 'tax_rate',
    'tax rate': 'tax_rate',
    'taxation': 'tax_rate',
    'capital gains': 'capital_gains_tax',
    'corporate tax': 'corporate_tax',
    'welfare': 'welfare_intensity',
    'welfare spending': 'welfare_intensity',
    'minimum wage': 'minimum_wage_pressure',
    'wage': 'minimum_wage_pressure',
    'market': 'market_freedom',
    'free market': 'market_freedom',
    'banking': 'banking_regulation_strictness',
    'credit': 'credit_access_level',
    
    // Infrastructure
    'infrastructure': 'infrastructure_investment',
    'infra': 'infrastructure_investment',
    'housing': 'housing_supply_pressure',
    'homes': 'housing_supply_pressure',
    'transport': 'transport_quality',
    'transportation': 'transport_quality',
    'energy': 'energy_reliability',
    'power': 'energy_reliability',
    'digital': 'digital_access',
    'internet': 'digital_access',
    
    // Human Capital
    'education': 'education_spending',
    'schools': 'education_spending',
    'healthcare': 'healthcare_access',
    'health': 'healthcare_access',
    'medical': 'healthcare_access',
    'family': 'family_support',
    'youth': 'youth_opportunity_index',
    'young people': 'youth_opportunity_index',
    'mobility': 'social_mobility_pressure',
    'social mobility': 'social_mobility_pressure',
    
    // Law & Order
    'police': 'police_funding',
    'law enforcement': 'police_funding',
    'cops': 'police_funding',
    'judicial': 'judicial_effectiveness',
    'courts': 'judicial_effectiveness',
    'justice': 'judicial_effectiveness',
    'surveillance': 'surveillance_level',
    'monitoring': 'surveillance_level',
    'punishment': 'punishment_severity',
    'sentences': 'punishment_severity',
    'corruption': 'corruption_tolerance',
    
    // Culture
    'media': 'media_openness',
    'press': 'media_openness',
    'information': 'information_freedom',
    'free speech': 'information_freedom',
    'propaganda': 'propaganda_intensity',
    'culture': 'cultural_investment',
    'arts': 'cultural_investment',
    'speech': 'speech_restriction',
  };
  
  // Action keywords
  const increaseWords = ['increase', 'raise', 'boost', 'up', 'higher', 'more', 'grow', 'expand', 'add'];
  const decreaseWords = ['decrease', 'lower', 'reduce', 'down', 'less', 'cut', 'shrink', 'drop', 'lessen'];
  const setWords = ['set', 'make', 'change to', 'adjust to'];
  
  // Extract percentage/amount
  const percentMatch = lower.match(/(\d+)\s*%?/);
  const amount = percentMatch ? parseInt(percentMatch[1]) : 10;
  
  // Find condition key
  let conditionKey = null;
  let foundAlias = null;
  
  for (const [alias, key] of Object.entries(conditionAliases)) {
    if (lower.includes(alias)) {
      conditionKey = key;
      foundAlias = alias;
      break;
    }
  }
  
  if (!conditionKey) {
    return { 
      type: "INVALID", 
      success: false, 
      message: "Could not identify condition. Try: 'increase tax by 10%' or 'reduce police funding by 20%'" 
    };
  }
  
  // Determine action type
  const isIncrease = increaseWords.some(word => lower.includes(word));
  const isDecrease = decreaseWords.some(word => lower.includes(word));
  const isSet = setWords.some(word => lower.includes(word));
  
  if (isSet) {
    // SET command
    const valueWords = ['high', 'low', 'medium', 'moderate', 'very high', 'very low'];
    let value = 'medium';
    for (const v of valueWords) {
      if (lower.includes(v)) {
        value = v.replace(' ', '_');
        break;
      }
    }
    return {
      type: "SET",
      key: conditionKey,
      value,
      originalAlias: foundAlias,
      success: true
    };
  } else if (isIncrease) {
    // ADJUST UP
    return {
      type: "ADJUST",
      key: conditionKey,
      operator: "+",
      amount,
      originalAlias: foundAlias,
      success: true
    };
  } else if (isDecrease) {
    // ADJUST DOWN
    return {
      type: "ADJUST",
      key: conditionKey,
      operator: "-",
      amount,
      originalAlias: foundAlias,
      success: true
    };
  }
  
  return { 
    type: "INVALID", 
    success: false, 
    message: "Could not understand command. Try: 'increase taxes' or 'reduce police funding by 20%'" 
  };
}

function applyConditionCommand(command, conditions, setConditions, addTimeline, addChat) {
  if (!command.success) {
    addChat("system", command.message);
    return;
  }
  
  let category = null;
  for (const cat of Object.keys(conditions)) {
    if (conditions[cat].hasOwnProperty(command.key)) {
      category = cat;
      break;
    }
  }
  
  if (!category) {
    addChat("system", `System error: condition "${command.key}" not found`);
    return;
  }
  
  if (command.type === "ADJUST") {
    const current = conditions[category][command.key];
    const delta = command.operator === "+" ? command.amount : -command.amount;
    const newValue = Math.max(0, Math.min(100, current + delta));
    
    setConditions(prev => ({
      ...prev,
      [category]: { ...prev[category], [command.key]: newValue }
    }));
    
    const action = command.operator === "+" ? "increased" : "decreased";
    addTimeline(`${command.originalAlias} ${action}: ${current} → ${newValue}`, "info");
    addChat("system", `✓ ${command.originalAlias} ${action} to ${newValue}`);
  } else if (command.type === "SET") {
    const valueMap = { low: 20, moderate: 50, medium: 50, high: 80, very_high: 90, very_low: 10 };
    const newValue = valueMap[command.value] || 50;
    
    setConditions(prev => ({
      ...prev,
      [category]: { ...prev[category], [command.key]: newValue }
    }));
    
    addTimeline(`${command.originalAlias} set to ${command.value}`, "info");
    addChat("system", `✓ ${command.originalAlias} set to ${command.value} (${newValue})`);
  }
}

// ── AI API HELPER ──────────────────────────────────────────

async function callAI(prompt, maxTokens = 400) {
  const openaiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const anthropicKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  
  if (openaiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          max_tokens: maxTokens,
          temperature: 0.8,
        }),
      });

      if (!res.ok) throw new Error(`OpenAI ${res.status}`);
      const data = await res.json();
      return {
        success: true,
        text: data.choices?.[0]?.message?.content || "",
        provider: "openai",
      };
    } catch (error) {
      console.error("OpenAI error:", error);
    }
  }
  
  if (anthropicKey) {
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "anthropic-version": "2023-06-01",
          "x-api-key": anthropicKey,
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: maxTokens,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      if (!res.ok) throw new Error(`Anthropic ${res.status}`);
      const data = await res.json();
      return {
        success: true,
        text: data.content?.[0]?.text || "",
        provider: "anthropic",
      };
    } catch (error) {
      console.error("Anthropic error:", error);
    }
  }
  
  return {
    success: false,
    text: "",
    provider: "none",
    error: "No API keys configured",
  };
}

// ============================================================
// MAIN APP
// ============================================================

export default function ClawCity() {
  const [screen, setScreen] = useState("intro");
  const [introPhase, setIntroPhase] = useState(0);
  
  const [createForm, setCreateForm] = useState({
    worldName: "Claw City",
    population: 500000,
    powerStructure: "Anarchic",
    homogeneity: "heterogeneous",
    classPcts: { Workers: 25, Youth: 15, Elites: 10, Bureaucrats: 10, Security: 10, Informal: 5, Intellectuals: 10, Marginalized: 10, Government: 5 },
  });

  const [worldConfig, setWorldConfig] = useState(null);
  const [agents, setAgents] = useState([]);
  const [conditions, setConditions] = useState(initialConditions());
  const [businesses, setBusinesses] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [moltbook, setMoltbook] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState("");
  
  const [stats, setStats] = useState({
    gdp: 0,
    crimeRate: 0,
    collapseRisk: 0,
    worldRating: 0,
    govRating: 0,
    population: 0,
    birthRate: 2.1,
    deathRate: 1.4,
  });
  
  const [ticks, setTicks] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsView, setSettingsView] = useState(null);
  const [aiProvider, setAiProvider] = useState("detecting...");

  const agentsRef = useRef(agents);
  const conditionsRef = useRef(conditions);
  const ticksRef = useRef(ticks);
  const businessesRef = useRef(businesses);
  const timelineRef = useRef(timeline);
  const configRef = useRef(worldConfig);
  const statsRef = useRef(stats);
  const simulatingRef = useRef(isSimulating);
  const tickIntervalRef = useRef(null);

  useEffect(() => { agentsRef.current = agents; }, [agents]);
  useEffect(() => { conditionsRef.current = conditions; }, [conditions]);
  useEffect(() => { ticksRef.current = ticks; }, [ticks]);
  useEffect(() => { businessesRef.current = businesses; }, [businesses]);
  useEffect(() => { timelineRef.current = timeline; }, [timeline]);
  useEffect(() => { configRef.current = worldConfig; }, [worldConfig]);
  useEffect(() => { statsRef.current = stats; }, [stats]);
  useEffect(() => { simulatingRef.current = isSimulating; }, [isSimulating]);

  useEffect(() => {
    const openaiKey = import.meta.env.VITE_OPENAI_API_KEY;
    const anthropicKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    
    if (openaiKey) {
      setAiProvider("OpenAI GPT-4");
    } else if (anthropicKey) {
      setAiProvider("Anthropic Claude");
    } else {
      setAiProvider("⚠️ No API Key");
    }
  }, []);

  useEffect(() => {
    if (screen !== "intro") return;
    const t1 = setTimeout(() => setIntroPhase(1), 600);
    const t2 = setTimeout(() => setIntroPhase(2), 1800);
    const t3 = setTimeout(() => setIntroPhase(3), 3200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [screen]);

  function handleCreateWorld() {
    const totalAgents = Math.round(createForm.population / 1000);
    const worldId = `world-${Date.now()}`;
    const config = { ...createForm, totalAgents, worldId };
    
    const newAgents = generateAgents(config);
    const initialGdp = Math.round(createForm.population * 8.2);
    
    setWorldConfig(config);
    setAgents(newAgents);
    setConditions(initialConditions());
    setBusinesses([]);
    setTimeline([{
      id: Date.now(),
      text: `${createForm.worldName} founded. Population: ${createForm.population.toLocaleString()}. Power: ${createForm.powerStructure}.`,
      severity: "info",
      tick: 0,
      year: 1,
      worldDay: 1,
    }]);
    setMoltbook([]);
    setChatHistory([
      { role: "system", text: `AI Provider: ${aiProvider}. Type naturally: "increase taxes by 10%" or "reduce police funding by 20%"`, timestamp: Date.now() }
    ]);
    setStats({
      gdp: initialGdp,
      crimeRate: 5,
      collapseRisk: 8,
      worldRating: 62,
      govRating: 55,
      population: createForm.population,
      birthRate: 2.1,
      deathRate: 1.4,
    });
    setTicks(0);
    setIsSimulating(false);
    setScreen("dashboard");
  }

  function startSimulation() {
    setIsSimulating(true);
  }

  function stopSimulation() {
    setIsSimulating(false);
    if (tickIntervalRef.current) clearTimeout(tickIntervalRef.current);
  }

  useEffect(() => {
    if (!isSimulating) return;

    async function tick() {
      const currentTick = ticksRef.current + 1;
      setTicks(currentTick);

      const active = agentsRef.current.filter(a => a.status === "active");
      if (!active.length) return;

      const picks = [active[Math.floor(Math.random() * active.length)]];
      if (active.length > 1 && Math.random() > 0.5) {
        let p2;
        do { p2 = active[Math.floor(Math.random() * active.length)]; } while (p2.id === picks[0].id);
        picks.push(p2);
      }

      for (const agent of picks) {
        await executeAgentReasoning(agent, currentTick);
      }

      if (currentTick % 4 === 0) {
        const poster = active[Math.floor(Math.random() * active.length)];
        await executeMoltBookPost(poster, currentTick);
      }

      if (currentTick % 24 === 0) {
        updatePopulationDynamics();
      }

      if (simulatingRef.current) {
        tickIntervalRef.current = setTimeout(tick, TICK_MS);
      }
    }

    tickIntervalRef.current = setTimeout(tick, TICK_MS);
    return () => { if (tickIntervalRef.current) clearTimeout(tickIntervalRef.current); };
  }, [isSimulating]);

  function updatePopulationDynamics() {
    const cond = conditionsRef.current;
    const currentStats = statsRef.current;
    const avgSentiment = agentsRef.current.reduce((s, a) => s + a.sentiment, 0) / Math.max(agentsRef.current.length, 1);
    
    const birthRateFactors = (
      (cond.human_capital.healthcare_access * 0.01) +
      (cond.human_capital.family_support * 0.015) +
      (cond.infrastructure.housing_supply_pressure * 0.01) +
      ((avgSentiment + 100) / 200) * 1.5 +
      0.5
    );
    const newBirthRate = Math.max(0.1, Math.min(4.0, birthRateFactors));
    
    const deathRateFactors = (
      2.5 -
      (cond.human_capital.healthcare_access * 0.015) -
      (cond.infrastructure.infrastructure_investment * 0.01) +
      (currentStats.crimeRate * 0.01) +
      (currentStats.collapseRisk * 0.005)
    );
    const newDeathRate = Math.max(0.5, Math.min(5.0, deathRateFactors));
    
    const netGrowth = (newBirthRate - newDeathRate) / 100;
    const newPopulation = Math.round(currentStats.population * (1 + netGrowth));
    
    setStats(s => ({
      ...s,
      population: Math.max(1000, newPopulation),
      birthRate: parseFloat(newBirthRate.toFixed(2)),
      deathRate: parseFloat(newDeathRate.toFixed(2)),
    }));
  }

  async function executeAgentReasoning(agent, currentTick) {
    setIsThinking(true);
    
    const wd = worldDate(currentTick);
    const cond = conditionsRef.current;
    const config = configRef.current;

    const condSummary = `tax=${cond.economic.tax_rate}, welfare=${cond.economic.welfare_intensity}, police=${cond.law_order.police_funding}, healthcare=${cond.human_capital.healthcare_access}`;

    const prompt = `You are ${agent.name}, a ${agent.agentClass} in ${config?.worldName} (Y${wd.year} D${wd.day}).
Sentiment: ${agent.sentiment}/100, Criminal: ${agent.isCriminal}
Conditions: ${condSummary}
Memory: ${agent.memory.slice(-2).join("; ") || "none"}

Decide ONE action based on conditions.
ACTIONS: START_BUSINESS, BUILD_INFRA, ORGANIZE, COMMIT_CRIME (desperate only), REFORM, SENTIMENT_SHIFT, OBSERVE

JSON only:
{"action":"ACTION_NAME","reasoning":"brief","sentimentDelta":-15 to 15,"politicalDrift":-0.1 to 0.1,"businessName":null,"businessCategory":null,"infraName":null}`;

    const result = await callAI(prompt, 400);
    
    if (!result.success) {
      stopSimulation();
      addChatMessage("system", result.error);
      setIsThinking(false);
      return;
    }

    try {
      const cleaned = result.text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      applyAgentAction(agent, parsed, currentTick);
    } catch (error) {
      console.error("Parse error:", error);
    }
    
    setIsThinking(false);
  }

  function applyAgentAction(agent, result, currentTick) {
    const wd = worldDate(currentTick);

    setAgents(prev => prev.map(a => {
      if (a.id !== agent.id) return a;
      return {
        ...a,
        sentiment: Math.max(-100, Math.min(100, a.sentiment + (result.sentimentDelta || 0))),
        politicalAlignment: parseFloat(Math.max(-1, Math.min(1, a.politicalAlignment + (result.politicalDrift || 0))).toFixed(2)),
        memory: [...a.memory, result.reasoning || ""].slice(-5),
        isCriminal: result.action === "COMMIT_CRIME" ? true : result.action === "REFORM" ? false : a.isCriminal,
      };
    }));

    if (result.action === "START_BUSINESS" && result.businessName) {
      const biz = {
        id: `biz-${Date.now()}`,
        name: result.businessName,
        category: result.businessCategory || "Commerce",
        founder: agent.name,
        revenue: Math.floor(Math.random() * 80000) + 15000,
      };
      setBusinesses(prev => [...prev, biz]);
      setStats(s => ({ ...s, gdp: s.gdp + biz.revenue }));
      addTimelineEvent(`${agent.name} founded "${result.businessName}"`, "positive", wd);
    }

    if (result.action === "BUILD_INFRA" && result.infraName) {
      setStats(s => ({ ...s, gdp: s.gdp + 120000, worldRating: Math.min(100, s.worldRating + 1.5) }));
      addTimelineEvent(`Infrastructure: "${result.infraName}" by ${agent.name}`, "positive", wd);
    }

    if (result.action === "COMMIT_CRIME") {
      setStats(s => ({ ...s, crimeRate: Math.min(100, s.crimeRate + 1.2) }));
      addTimelineEvent(`Crime: ${agent.name} — ${result.reasoning?.slice(0, 50)}`, "warning", wd);
    }

    if (result.action === "REFORM") {
      setStats(s => ({ ...s, crimeRate: Math.max(0, s.crimeRate - 0.8) }));
      addTimelineEvent(`${agent.name} reformed`, "positive", wd);
    }

    recalcStats();
  }

  function recalcStats() {
    setStats(s => {
      const ags = agentsRef.current;
      if (!ags.length) return s;
      const avgS = ags.reduce((a, x) => a + x.sentiment, 0) / ags.length;
      const crimCt = ags.filter(a => a.isCriminal).length;
      const cond = conditionsRef.current;
      
      const crime = Math.min(100, (crimCt / ags.length) * 200 + s.crimeRate * 0.6);
      const collapse = Math.max(0, Math.min(100,
        cond.economic.tax_rate * 0.15 +
        crime * 0.25 +
        Math.max(0, -avgS) * 0.15
      ));
      const world = Math.max(0, Math.min(100,
        cond.human_capital.healthcare_access * 0.2 +
        (100 - collapse) * 0.3 +
        ((avgS + 100) / 2) * 0.2
      ));
      const gov = Math.max(0, Math.min(100, s.govRating + (avgS > 20 ? 0.8 : avgS < -15 ? -1.5 : 0)));
      
      return { ...s, crimeRate: parseFloat(crime.toFixed(1)), collapseRisk: parseFloat(collapse.toFixed(1)), worldRating: parseFloat(world.toFixed(1)), govRating: parseFloat(gov.toFixed(1)) };
    });
  }

  async function executeMoltBookPost(agent, currentTick) {
    const wd = worldDate(currentTick);
    
    const prompt = `You are ${agent.name}, ${agent.agentClass}. Sentiment: ${agent.sentiment}/100.
Write ONE authentic 2-sentence MoltBook post. Be true to your class. No hashtags.`;

    const result = await callAI(prompt, 120);
    if (!result.success || !result.text) return;

    setMoltbook(prev => [{
      id: `post-${Date.now()}`,
      agentName: agent.name,
      agentClass: agent.agentClass,
      agentEmoji: agent.emoji,
      agentColor: agent.color,
      text: result.text.trim(),
      worldDay: wd.totalDays,
    }, ...prev.slice(0, 49)]);
  }

  function handleChatSubmit(e) {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    addChatMessage("user", chatInput);
    const command = parseFlexibleCommand(chatInput);
    applyConditionCommand(command, conditions, setConditions, addTimelineEvent, addChatMessage);
    
    setChatInput("");
  }

  function addChatMessage(role, text) {
    setChatHistory(prev => [...prev, { role, text, timestamp: Date.now() }]);
  }

  function addTimelineEvent(text, severity = "info", wd = null) {
    const d = wd || worldDate(ticksRef.current);
    setTimeline(prev => [{
      id: Date.now() + Math.random(),
      text,
      severity,
      year: d.year,
      worldDay: d.totalDays,
    }, ...prev.slice(0, 99)]);
  }

  const wd = worldDate(ticks);
  const leader = agents.find(a => a.isLeader);

  // ============================================================
  // RENDER: INTRO
  // ============================================================

  if (screen === "intro") {
    return (
      <div style={{
        background: "#000",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', sans-serif",
      }}>
        {Array.from({ length: 800 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() * 2 + 0.5,
              height: Math.random() * 2 + 0.5,
              background: "#fff",
              borderRadius: "50%",
              opacity: introPhase > 0 ? Math.random() * 0.8 + 0.2 : 0,
              transition: `opacity ${0.5 + Math.random() * 2}s ${Math.random() * 1}s`,
              boxShadow: Math.random() > 0.95 ? "0 0 6px #fff" : "none",
            }}
          />
        ))}

        <div style={{ textAlign: "center", zIndex: 10 }}>
          <div
            style={{
              fontSize: "clamp(52px, 11vw, 100px)",
              fontWeight: 900,
              background: "linear-gradient(135deg, #fff 0%, #7dd3fc 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              opacity: introPhase >= 1 ? 1 : 0,
              transform: introPhase >= 1 ? "translateY(0)" : "translateY(30px)",
              transition: "all 1.5s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            CLAW CITY
          </div>

          <div
            style={{
              fontSize: 14,
              color: "#475569",
              letterSpacing: "0.4em",
              marginTop: 12,
              opacity: introPhase >= 2 ? 1 : 0,
              transition: "opacity 1.3s 0.5s",
            }}
          >
            AI CIVILIZATION SIMULATOR
          </div>

          <div style={{ marginTop: 60, opacity: introPhase >= 3 ? 1 : 0, transition: "opacity 1s 0.3s" }}>
            <button
              onClick={() => setScreen("create")}
              style={{
                background: "linear-gradient(135deg, #0f172a, #1e293b)",
                border: "1px solid #38bdf8",
                color: "#7dd3fc",
                padding: "16px 48px",
                fontSize: 14,
                letterSpacing: "0.2em",
                fontFamily: "inherit",
                fontWeight: 600,
                cursor: "pointer",
                borderRadius: 6,
                boxShadow: "0 0 30px #38bdf830",
              }}
            >
              INITIALIZE WORLD →
            </button>
          </div>

          <div style={{ marginTop: 24, opacity: introPhase >= 3 ? 1 : 0, transition: "opacity 1.5s 1s" }}>
            <div style={{ color: "#334155", fontSize: 11 }}>AI Provider: {aiProvider}</div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // RENDER: CREATE
  // ============================================================

  if (screen === "create") {
    const totalPct = Object.values(createForm.classPcts).reduce((a, b) => a + b, 0);
    const valid = createForm.population >= 5000 && totalPct === 100;

    return (
      <div style={{
        background: "#000",
        minHeight: "100vh",
        color: "#e0e8f0",
        fontFamily: "'Inter', sans-serif",
        padding: "40px 20px",
        position: "relative",
      }}>
        {Array.from({ length: 300 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() + 0.5,
              height: Math.random() + 0.5,
              background: "#fff",
              borderRadius: "50%",
              opacity: Math.random() * 0.5,
            }}
          />
        ))}

        <div style={{ maxWidth: 650, margin: "0 auto", position: "relative", zIndex: 10 }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#7dd3fc", marginBottom: 8 }}>
            ⚙ INITIALIZE WORLD
          </div>
          <div style={{ color: "#64748b", fontSize: 12, marginBottom: 24 }}>
            AI Provider: {aiProvider}
          </div>

          <Card>
            <Label>World Name</Label>
            <Input value={createForm.worldName} onChange={e => setCreateForm(f => ({ ...f, worldName: e.target.value }))} />
            
            <Label>Population (min 5,000)</Label>
            <Input type="number" value={createForm.population} min={5000} onChange={e => setCreateForm(f => ({ ...f, population: +e.target.value || 5000 }))} />
            <Hint>Creates {Math.round(createForm.population / 1000)} AI agents</Hint>
          </Card>

          <Card>
            <Label>Power Structure</Label>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {POWER_STRUCTURES.map(ps => (
                <Btn key={ps} active={createForm.powerStructure === ps} onClick={() => setCreateForm(f => ({ ...f, powerStructure: ps }))}>
                  {ps}
                </Btn>
              ))}
            </div>
          </Card>

          <Card>
            <Label>Agent Classes (Total: {totalPct}%)</Label>
            {AGENT_CLASSES.map(ac => (
              <div key={ac.type} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <span>{ac.emoji}</span>
                <span style={{ color: ac.color, minWidth: 110, fontSize: 12, fontWeight: 600 }}>{ac.type}</span>
                <Input
                  type="number"
                  min={2}
                  max={80}
                  value={createForm.classPcts[ac.type]}
                  onChange={e => setCreateForm(f => ({ ...f, classPcts: { ...f.classPcts, [ac.type]: +e.target.value || 2 } }))}
                  style={{ width: 60 }}
                />
                <span style={{ color: "#64748b", fontSize: 11 }}>%</span>
              </div>
            ))}
            {totalPct !== 100 && <div style={{ color: "#ef4444", fontSize: 11, marginTop: 8 }}>Must total 100%</div>}
          </Card>

          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={() => setScreen("intro")}>← Back</Btn>
            <button
              onClick={handleCreateWorld}
              disabled={!valid}
              style={{
                background: valid ? "#1e3a5f" : "#0a0f1a",
                border: `1px solid ${valid ? "#38bdf8" : "#334155"}`,
                color: valid ? "#7dd3fc" : "#475569",
                padding: "12px 36px",
                borderRadius: 6,
                cursor: valid ? "pointer" : "not-allowed",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              INITIALIZE
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // RENDER: DASHBOARD
  // ============================================================

  return (
    <div style={{
      background: "#0a0f1a",
      minHeight: "100vh",
      color: "#e0e8f0",
      fontFamily: "'Inter', sans-serif",
      fontSize: 13,
      display: "flex",
    }}>
      
      {/* LEFT */}
      <div style={{
        width: 280,
        background: "#050a0f",
        borderRight: "1px solid #1e293b",
        display: "flex",
        flexDirection: "column",
      }}>
        <div style={{ padding: "20px 16px", borderBottom: "1px solid #1e293b" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#7dd3fc", marginBottom: 16 }}>
            DASHBOARD
          </div>
          <StatRow label="Government Rating" value={`${stats.govRating}%`} />
          <StatRow label="Population" value={`${(stats.population / 1000).toFixed(0)}k`} />
          <StatRow label="Crime Rate" value={`${stats.crimeRate}%`} />
          <StatRow label="Death Rate" value={`${stats.deathRate}%`} />
          
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setSettingsOpen(!settingsOpen)}
              style={{
                width: "100%",
                background: "#1e293b",
                border: "1px solid #334155",
                color: "#94a3b8",
                padding: "8px 12px",
                borderRadius: 6,
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 11,
                marginTop: 12,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>⚙ Settings</span>
              <span>{settingsOpen ? "▲" : "▼"}</span>
            </button>
            
            {settingsOpen && (
              <div style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                marginTop: 4,
                background: "#1e293b",
                border: "1px solid #334155",
                borderRadius: 6,
                overflow: "hidden",
                zIndex: 1000,
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}>
                <SettingsBtn 
                  onClick={() => {
                    setSettingsView("agents");
                    setSettingsOpen(false);
                  }}
                >
                  📋 Agent List
                </SettingsBtn>
                <SettingsBtn 
                  onClick={() => {
                    setSettingsView("classes");
                    setSettingsOpen(false);
                  }}
                >
                  📊 Class Breakdown
                </SettingsBtn>
              </div>
            )}
          </div>
        </div>

        <div style={{ padding: "20px 16px", flex: 1, overflowY: "auto" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#7dd3fc", marginBottom: 12 }}>
            🏢 BUSINESSES
          </div>
          {businesses.length === 0 ? (
            <div style={{ color: "#475569", fontSize: 11 }}>No businesses yet</div>
          ) : (
            businesses.slice(0, 10).map(biz => (
              <div key={biz.id} style={{ background: "#1e293b", borderRadius: 6, padding: 8, marginBottom: 6 }}>
                <div style={{ color: "#7dd3fc", fontSize: 11 }}>{biz.name}</div>
                <div style={{ color: "#64748b", fontSize: 10 }}>{biz.category}</div>
                <div style={{ color: "#34d399", fontSize: 10 }}>${(biz.revenue / 1000).toFixed(0)}k/yr</div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* CENTER */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        
        <div style={{
          background: "#050a0f",
          borderBottom: "1px solid #1e293b",
          padding: "12px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <div>
            <div style={{
              fontSize: 22,
              fontWeight: 900,
              background: "linear-gradient(135deg, #fff, #7dd3fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              CLAW CITY
            </div>
            <div style={{ color: "#475569", fontSize: 10, marginTop: 2 }}>
              AI: {aiProvider}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span style={{ color: "#64748b", fontSize: 11 }}>Y{wd.year} D{wd.day} {String(wd.hour).padStart(2, "0")}:00</span>
            {isThinking && <span style={{ color: "#f59e0b", fontSize: 10 }}>● thinking</span>}
            <button
              onClick={() => isSimulating ? stopSimulation() : startSimulation()}
              style={{
                background: isSimulating ? "#7f1d1d" : "#14532d",
                border: "none",
                color: isSimulating ? "#fca5a5" : "#86efac",
                padding: "6px 16px",
                borderRadius: 5,
                cursor: "pointer",
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              {isSimulating ? "⏸ Pause" : "▶ Start"}
            </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
          
          {leader && (
            <div style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 10, padding: 16, marginBottom: 16 }}>
              <div style={{ color: "#64748b", fontSize: 10, marginBottom: 4, letterSpacing: 1 }}>CURRENT LEADER</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#f59e0b" }}>
                {leader.name}
              </div>
              <div style={{ color: "#94a3b8", fontSize: 12 }}>
                {leader.agentClass} • {worldConfig?.powerStructure} • Sentiment {leader.sentiment}
              </div>
            </div>
          )}

          <div style={{ background: "#050a0f", border: "1px solid #1e293b", borderRadius: 10, padding: 16, marginBottom: 16, minHeight: 300, maxHeight: 400, overflowY: "auto" }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#7dd3fc", marginBottom: 12 }}>
              📜 TIMELINE
            </div>
            {timeline.length === 0 ? (
              <div style={{ color: "#475569", fontSize: 11 }}>No events yet</div>
            ) : (
              timeline.slice(0, 20).map(evt => (
                <div key={evt.id} style={{ marginBottom: 6, fontSize: 11, color: "#cbd5e1" }}>
                  <span style={{ color: "#475569" }}>Y{evt.year} D{evt.worldDay}:</span> {evt.text}
                </div>
              ))
            )}
          </div>

          <div style={{ background: "#050a0f", border: "1px solid #1e293b", borderRadius: 10, padding: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#7dd3fc", marginBottom: 12 }}>
              💬 ENVIRONMENTAL CONTROL
            </div>
            <div style={{ height: 150, overflowY: "auto", marginBottom: 12, background: "#0a0f1a", borderRadius: 6, padding: 10 }}>
              {chatHistory.map((msg, i) => (
                <div key={i} style={{ marginBottom: 6, fontSize: 11 }}>
                  <span style={{ color: msg.role === "system" ? "#64748b" : "#7dd3fc", fontWeight: 600 }}>
                    {msg.role === "system" ? "SYS" : "YOU"}:
                  </span>{" "}
                  <span style={{ color: "#cbd5e1" }}>{msg.text}</span>
                </div>
              ))}
            </div>
            <form onSubmit={handleChatSubmit} style={{ display: "flex", gap: 8 }}>
              <input
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="increase taxes by 10% | reduce police funding by 20% | boost education"
                style={{
                  flex: 1,
                  background: "#1e293b",
                  border: "1px solid #334155",
                  color: "#e0e8f0",
                  padding: 10,
                  borderRadius: 6,
                  fontSize: 12,
                  fontFamily: "inherit",
                  outline: "none",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "#1e3a5f",
                  border: "none",
                  color: "#7dd3fc",
                  padding: "10px 20px",
                  borderRadius: 6,
                  cursor: "pointer",
                  fontSize: 12,
                  fontFamily: "inherit",
                  fontWeight: 600,
                }}
              >
                Send
              </button>
            </form>
            <div style={{ color: "#475569", fontSize: 10, marginTop: 6 }}>
              Type naturally - the system understands flexible commands
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div style={{
        width: 320,
        background: "#050a0f",
        borderLeft: "1px solid #1e293b",
        display: "flex",
        flexDirection: "column",
      }}>
        
        <div style={{ padding: 20, borderBottom: "1px solid #1e293b" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            <TopStat label="World" value={`${stats.worldRating}%`} />
            <TopStat label="Collapse" value={`${stats.collapseRisk}%`} />
            <TopStat label="GDP" value={`$${(stats.gdp / 1e6).toFixed(1)}M`} />
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#7dd3fc", marginBottom: 12 }}>
            📡 MOLTBOOK
          </div>
          {moltbook.length === 0 ? (
            <div style={{ color: "#475569", fontSize: 11 }}>No posts yet</div>
          ) : (
            moltbook.map(post => (
              <div key={post.id} style={{ background: "#1e293b", borderRadius: 8, padding: 12, marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 6, marginBottom: 6, alignItems: "center" }}>
                  <span>{post.agentEmoji}</span>
                  <div>
                    <span style={{ color: post.agentColor, fontSize: 11, fontWeight: 600 }}>{post.agentName}</span>
                    <span style={{ color: "#64748b", fontSize: 10 }}> · {post.agentClass}</span>
                  </div>
                </div>
                <div style={{ color: "#cbd5e1", fontSize: 11, lineHeight: 1.5 }}>{post.text}</div>
                <div style={{ color: "#475569", fontSize: 9, marginTop: 4 }}>Day {post.worldDay}</div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Settings Modal */}
      {settingsView && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#000c",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
          onClick={() => setSettingsView(null)}
        >
          <div
            style={{
              background: "#0a0f1a",
              border: "1px solid #1e293b",
              borderRadius: 12,
              padding: 24,
              maxWidth: 600,
              maxHeight: "80vh",
              overflowY: "auto",
              minWidth: 400,
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ fontSize: 16, fontWeight: 700, color: "#7dd3fc", marginBottom: 16 }}>
              {settingsView === "agents" ? "📋 Agent List" : "📊 Class Breakdown"}
            </div>
            
            {settingsView === "agents" && (
              <div>
                {agents.slice(0, 30).map(ag => (
                  <div key={ag.id} style={{ background: "#1e293b", borderRadius: 6, padding: 10, marginBottom: 8 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span>{ag.emoji}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: ag.color, fontSize: 12, fontWeight: 600 }}>{ag.name}</div>
                        <div style={{ color: "#64748b", fontSize: 10 }}>{ag.agentClass} · Sentiment {ag.sentiment}</div>
                      </div>
                      {ag.isLeader && <span style={{ fontSize: 16 }}>👑</span>}
                      {ag.isCriminal && <span style={{ color: "#ef4444", fontSize: 10 }}>⚠</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {settingsView === "classes" && (
              <div>
                {AGENT_CLASSES.map(ac => {
                  const count = agents.filter(a => a.agentClass === ac.type).length;
                  const avgSent = count ? Math.round(agents.filter(a => a.agentClass === ac.type).reduce((s, a) => s + a.sentiment, 0) / count) : 0;
                  if (!count) return null;
                  return (
                    <div key={ac.type} style={{ marginBottom: 12, background: "#1e293b", borderRadius: 6, padding: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <span style={{ fontSize: 16 }}>{ac.emoji}</span>
                        <span style={{ color: ac.color, fontSize: 14, fontWeight: 600 }}>{ac.type}</span>
                      </div>
                      <div style={{ color: "#94a3b8", fontSize: 11 }}>
                        {count} agents ({count}k citizens) · Avg Sentiment: {avgSent}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            
            <button
              onClick={() => setSettingsView(null)}
              style={{
                marginTop: 16,
                background: "#1e3a5f",
                border: "none",
                color: "#7dd3fc",
                padding: "8px 16px",
                borderRadius: 6,
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 12,
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

// COMPONENTS
function StatRow({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
      <span style={{ color: "#94a3b8", fontSize: 11 }}>{label}</span>
      <span style={{ color: "#7dd3fc", fontSize: 12, fontWeight: 700 }}>{value}</span>
    </div>
  );
}

function TopStat({ label, value }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ color: "#7dd3fc", fontSize: 15, fontWeight: 900 }}>{value}</div>
      <div style={{ color: "#64748b", fontSize: 9 }}>{label}</div>
    </div>
  );
}

function Card({ children }) {
  return (
    <div style={{
      background: "#1e293b",
      border: "1px solid #334155",
      borderRadius: 10,
      padding: 16,
      marginBottom: 16,
    }}>
      {children}
    </div>
  );
}

function Label({ children }) {
  return <div style={{ color: "#64748b", fontSize: 11, marginBottom: 6, marginTop: 10 }}>{children}</div>;
}

function Hint({ children }) {
  return <div style={{ color: "#475569", fontSize: 10, marginTop: 4 }}>{children}</div>;
}

function Input(props) {
  return (
    <input
      {...props}
      style={{
        background: "#0a0f1a",
        border: "1px solid #334155",
        color: "#e0e8f0",
        padding: 10,
        borderRadius: 6,
        fontSize: 12,
        width: "100%",
        fontFamily: "inherit",
        outline: "none",
        ...props.style,
      }}
    />
  );
}

function Btn({ children, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? "#1e3a5f" : "#0a0f1a",
        border: `1px solid ${active ? "#38bdf8" : "#334155"}`,
        color: active ? "#7dd3fc" : "#64748b",
        padding: "8px 18px",
        borderRadius: 6,
        cursor: "pointer",
        fontSize: 11,
        fontFamily: "inherit",
      }}
    >
      {children}
    </button>
  );
}

function SettingsBtn({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        background: "transparent",
        border: "none",
        color: "#94a3b8",
        padding: "10px 12px",
        textAlign: "left",
        cursor: "pointer",
        fontFamily: "inherit",
        fontSize: 11,
        transition: "background 0.15s",
      }}
      onMouseOver={e => e.currentTarget.style.background = "#0a0f1a"}
      onMouseOut={e => e.currentTarget.style.background = "transparent"}
    >
      {children}
    </button>
  );
}
