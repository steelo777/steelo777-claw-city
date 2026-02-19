import { useState, useEffect, useRef } from "react";

// ============================================================
// CLAW CITY — Professional Production Build
// Design: Dark theme inspired by Figma dashboard
// AI: Anthropic Claude Haiku 3
// Social: Molt Chat (formerly MoltBook)
// Icons: Professional SVG graphics
// ============================================================

const AGENT_CLASSES = [
  { 
    type: "Workers", 
    color: "#60a5fa", 
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V9.99h7V8h-7V6.3l7-3.11v16.76z"/>
      </svg>
    )
  },
  { 
    type: "Youth", 
    color: "#34d399", 
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>
      </svg>
    )
  },
  { 
    type: "Elites", 
    color: "#f59e0b", 
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/>
      </svg>
    )
  },
  { 
    type: "Bureaucrats", 
    color: "#a78bfa", 
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3h-4.18C14.4 1.84 13.3 1 12 1c-1.3 0-2.4.84-2.82 2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm2 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
      </svg>
    )
  },
  { 
    type: "Security", 
    color: "#f87171", 
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V9.99h7V8h-7V6.3l7-3.11v16.76z"/>
      </svg>
    )
  },
  { 
    type: "Informal", 
    color: "#fb923c", 
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5.5-2.5l7.51-3.49L17.5 6.5 9.99 9.99 6.5 17.5zm5.5-6.6c.61 0 1.1.49 1.1 1.1s-.49 1.1-1.1 1.1-1.1-.49-1.1-1.1.49-1.1 1.1-1.1z"/>
      </svg>
    )
  },
  { 
    type: "Intellectuals", 
    color: "#38bdf8", 
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/>
      </svg>
    )
  },
  { 
    type: "Marginalized", 
    color: "#e879f9", 
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
    )
  },
  { 
    type: "Government", 
    color: "#4ade80", 
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z"/>
      </svg>
    )
  },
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
    icon: agentClass.icon,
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

function parseFlexibleCommand(input) {
  const lower = input.toLowerCase().trim();
  
  const conditionAliases = {
    'tax': 'tax_rate', 'taxes': 'tax_rate', 'tax rate': 'tax_rate', 'taxation': 'tax_rate',
    'capital gains': 'capital_gains_tax', 'corporate tax': 'corporate_tax',
    'welfare': 'welfare_intensity', 'welfare spending': 'welfare_intensity',
    'minimum wage': 'minimum_wage_pressure', 'wage': 'minimum_wage_pressure',
    'market': 'market_freedom', 'free market': 'market_freedom',
    'banking': 'banking_regulation_strictness', 'credit': 'credit_access_level',
    'infrastructure': 'infrastructure_investment', 'infra': 'infrastructure_investment',
    'housing': 'housing_supply_pressure', 'homes': 'housing_supply_pressure',
    'transport': 'transport_quality', 'transportation': 'transport_quality',
    'energy': 'energy_reliability', 'power': 'energy_reliability',
    'digital': 'digital_access', 'internet': 'digital_access',
    'education': 'education_spending', 'schools': 'education_spending',
    'healthcare': 'healthcare_access', 'health': 'healthcare_access', 'medical': 'healthcare_access',
    'family': 'family_support', 'youth': 'youth_opportunity_index', 'young people': 'youth_opportunity_index',
    'mobility': 'social_mobility_pressure', 'social mobility': 'social_mobility_pressure',
    'police': 'police_funding', 'law enforcement': 'police_funding', 'cops': 'police_funding',
    'judicial': 'judicial_effectiveness', 'courts': 'judicial_effectiveness', 'justice': 'judicial_effectiveness',
    'surveillance': 'surveillance_level', 'monitoring': 'surveillance_level',
    'punishment': 'punishment_severity', 'sentences': 'punishment_severity',
    'corruption': 'corruption_tolerance',
    'media': 'media_openness', 'press': 'media_openness',
    'information': 'information_freedom', 'free speech': 'information_freedom',
    'propaganda': 'propaganda_intensity', 'culture': 'cultural_investment', 'arts': 'cultural_investment',
    'speech': 'speech_restriction',
  };
  
  const increaseWords = ['increase', 'raise', 'boost', 'up', 'higher', 'more', 'grow', 'expand', 'add'];
  const decreaseWords = ['decrease', 'lower', 'reduce', 'down', 'less', 'cut', 'shrink', 'drop', 'lessen'];
  const setWords = ['set', 'make', 'change to', 'adjust to'];
  
  const percentMatch = lower.match(/(\d+)\s*%?/);
  const amount = percentMatch ? parseInt(percentMatch[1]) : 10;
  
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
    return { type: "INVALID", success: false, message: "Could not identify condition. Try: 'increase tax by 10%'" };
  }
  
  const isIncrease = increaseWords.some(word => lower.includes(word));
  const isDecrease = decreaseWords.some(word => lower.includes(word));
  const isSet = setWords.some(word => lower.includes(word));
  
  if (isSet) {
    const valueWords = ['high', 'low', 'medium', 'moderate', 'very high', 'very low'];
    let value = 'medium';
    for (const v of valueWords) {
      if (lower.includes(v)) {
        value = v.replace(' ', '_');
        break;
      }
    }
    return { type: "SET", key: conditionKey, value, originalAlias: foundAlias, success: true };
  } else if (isIncrease) {
    return { type: "ADJUST", key: conditionKey, operator: "+", amount, originalAlias: foundAlias, success: true };
  } else if (isDecrease) {
    return { type: "ADJUST", key: conditionKey, operator: "-", amount, originalAlias: foundAlias, success: true };
  }
  
  return { type: "INVALID", success: false, message: "Could not understand command. Try: 'increase taxes' or 'reduce police by 20%'" };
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
    addChat("system", `System error: condition not found`);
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

async function callAI(prompt, maxTokens = 400) {
  const anthropicKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  const openaiKey = import.meta.env.VITE_OPENAI_API_KEY;
  
  // Prefer Anthropic Claude Haiku 3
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
          model: "claude-3-5-haiku-20241022",
          max_tokens: maxTokens,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      if (!res.ok) throw new Error(`Anthropic ${res.status}`);
      const data = await res.json();
      return {
        success: true,
        text: data.content?.[0]?.text || "",
        provider: "claude-haiku-3",
      };
    } catch (error) {
      console.error("Anthropic error:", error);
    }
  }
  
  // Fallback to OpenAI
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
  
  return { success: false, text: "", provider: "none", error: "No API keys configured" };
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
  const [moltchat, setMoltchat] = useState([]);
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
    const anthropicKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
    const openaiKey = import.meta.env.VITE_OPENAI_API_KEY;
    
    if (anthropicKey) {
      setAiProvider("Claude Haiku 3");
    } else if (openaiKey) {
      setAiProvider("OpenAI GPT-4");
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
      text: `${createForm.worldName} founded. Population: ${createForm.population.toLocaleString()}.`,
      severity: "info",
      tick: 0,
      year: 1,
      worldDay: 1,
    }]);
    setMoltchat([]);
    setChatHistory([
      { role: "system", text: `AI: ${aiProvider}. Type naturally: "increase taxes by 10%"`, timestamp: Date.now() }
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
        await executeMoltChatPost(poster, currentTick);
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

    const condSummary = `tax=${cond.economic.tax_rate}, welfare=${cond.economic.welfare_intensity}, police=${cond.law_order.police_funding}`;

    const prompt = `You are ${agent.name}, a ${agent.agentClass} in ${config?.worldName} (Y${wd.year} D${wd.day}).
Sentiment: ${agent.sentiment}/100, Criminal: ${agent.isCriminal}
Conditions: ${condSummary}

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

    if (result.action === "COMMIT_CRIME") {
      setStats(s => ({ ...s, crimeRate: Math.min(100, s.crimeRate + 1.2) }));
      addTimelineEvent(`Crime: ${agent.name}`, "warning", wd);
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

  async function executeMoltChatPost(agent, currentTick) {
    const wd = worldDate(currentTick);
    
    const prompt = `You are ${agent.name}, ${agent.agentClass}. Sentiment: ${agent.sentiment}/100.
Write ONE authentic 2-sentence Molt Chat post. Be true to your class. No hashtags.`;

    const result = await callAI(prompt, 120);
    if (!result.success || !result.text) return;

    setMoltchat(prev => [{
      id: `post-${Date.now()}`,
      agentName: agent.name,
      agentClass: agent.agentClass,
      icon: agent.icon,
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

  // COLORS FROM FIGMA DESIGN
  const colors = {
    bg: "#0f1419",
    bgLight: "#1a1f2e",
    bgCard: "#1e2533",
    border: "#2d3748",
    text: "#e2e8f0",
    textMuted: "#94a3b8",
    primary: "#3b82f6",
    accent: "#60a5fa",
  };

  // ============================================================
  // RENDER: INTRO
  // ============================================================

  if (screen === "intro") {
    return (
      <div style={{
        background: colors.bg,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Inter', -apple-system, sans-serif",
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
              background: "linear-gradient(135deg, #fff 0%, #60a5fa 100%)",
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
              color: colors.textMuted,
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
                background: colors.primary,
                border: "none",
                color: "#fff",
                padding: "16px 48px",
                fontSize: 14,
                letterSpacing: "0.1em",
                fontFamily: "inherit",
                fontWeight: 600,
                cursor: "pointer",
                borderRadius: 8,
                boxShadow: "0 4px 14px rgba(59, 130, 246, 0.4)",
              }}
            >
              INITIALIZE WORLD →
            </button>
          </div>

          <div style={{ marginTop: 24, opacity: introPhase >= 3 ? 1 : 0, transition: "opacity 1.5s 1s" }}>
            <div style={{ color: colors.textMuted, fontSize: 11 }}>AI: {aiProvider}</div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // RENDER: CREATE (abbreviated for space)
  // ============================================================

  if (screen === "create") {
    const totalPct = Object.values(createForm.classPcts).reduce((a, b) => a + b, 0);
    const valid = createForm.population >= 5000 && totalPct === 100;

    return (
      <div style={{
        background: colors.bg,
        minHeight: "100vh",
        color: colors.text,
        fontFamily: "'Inter', -apple-system, sans-serif",
        padding: "40px 20px",
      }}>
        <div style={{ maxWidth: 650, margin: "0 auto" }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: colors.accent, marginBottom: 24 }}>
            ⚙ INITIALIZE WORLD
          </div>

          <Card bg={colors.bgCard} border={colors.border}>
            <Label color={colors.textMuted}>World Name</Label>
            <Input bg={colors.bgLight} color={colors.text} border={colors.border} value={createForm.worldName} onChange={e => setCreateForm(f => ({ ...f, worldName: e.target.value }))} />
            
            <Label color={colors.textMuted}>Population (min 5,000)</Label>
            <Input bg={colors.bgLight} color={colors.text} border={colors.border} type="number" value={createForm.population} min={5000} onChange={e => setCreateForm(f => ({ ...f, population: +e.target.value || 5000 }))} />
          </Card>

          <Card bg={colors.bgCard} border={colors.border}>
            <Label color={colors.textMuted}>Power Structure</Label>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {POWER_STRUCTURES.map(ps => (
                <Btn key={ps} bg={colors.bgLight} border={colors.border} activeBg={colors.primary} active={createForm.powerStructure === ps} onClick={() => setCreateForm(f => ({ ...f, powerStructure: ps }))}>
                  {ps}
                </Btn>
              ))}
            </div>
          </Card>

          <Card bg={colors.bgCard} border={colors.border}>
            <Label color={colors.textMuted}>Agent Classes (Total: {totalPct}%)</Label>
            {AGENT_CLASSES.map(ac => (
              <div key={ac.type} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ color: ac.color }}>{ac.icon}</div>
                <span style={{ color: ac.color, minWidth: 110, fontSize: 12, fontWeight: 600 }}>{ac.type}</span>
                <Input
                  bg={colors.bgLight}
                  color={colors.text}
                  border={colors.border}
                  type="number"
                  min={2}
                  max={80}
                  value={createForm.classPcts[ac.type]}
                  onChange={e => setCreateForm(f => ({ ...f, classPcts: { ...f.classPcts, [ac.type]: +e.target.value || 2 } }))}
                  style={{ width: 60 }}
                />
              </div>
            ))}
          </Card>

          <button
            onClick={handleCreateWorld}
            disabled={!valid}
            style={{
              background: valid ? colors.primary : colors.bgLight,
              border: "none",
              color: valid ? "#fff" : colors.textMuted,
              padding: "12px 36px",
              borderRadius: 8,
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
    );
  }

  // ============================================================
  // RENDER: DASHBOARD (FIGMA-INSPIRED DESIGN)
  // ============================================================

  return (
    <div style={{
      background: colors.bg,
      minHeight: "100vh",
      color: colors.text,
      fontFamily: "'Inter', -apple-system, sans-serif",
      fontSize: 13,
      display: "flex",
    }}>
      
      {/* LEFT SIDEBAR */}
      <div style={{
        width: 280,
        background: colors.bgLight,
        borderRight: `1px solid ${colors.border}`,
        display: "flex",
        flexDirection: "column",
      }}>
        <div style={{ padding: "20px 16px", borderBottom: `1px solid ${colors.border}` }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: colors.accent, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill={colors.accent}>
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
            </svg>
            DASHBOARD
          </div>
          <StatRow label="Government Rating" value={`${stats.govRating}%`} color={colors.textMuted} valueColor={colors.accent} />
          <StatRow label="Population" value={`${(stats.population / 1000).toFixed(0)}k`} color={colors.textMuted} valueColor={colors.accent} />
          <StatRow label="Crime Rate" value={`${stats.crimeRate}%`} color={colors.textMuted} valueColor={colors.accent} />
          <StatRow label="Death Rate" value={`${stats.deathRate}%`} color={colors.textMuted} valueColor={colors.accent} />
          
          <div style={{ position: "relative" }}>
            <button
              onClick={() => setSettingsOpen(!settingsOpen)}
              style={{
                width: "100%",
                background: colors.bgCard,
                border: `1px solid ${colors.border}`,
                color: colors.text,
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
                background: colors.bgCard,
                border: `1px solid ${colors.border}`,
                borderRadius: 6,
                overflow: "hidden",
                zIndex: 1000,
                boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              }}>
                <SettingsBtn 
                  bg={colors.bgCard}
                  hoverBg={colors.bgLight}
                  color={colors.text}
                  onClick={() => { setSettingsView("agents"); setSettingsOpen(false); }}
                >
                  📋 Agent List
                </SettingsBtn>
                <SettingsBtn 
                  bg={colors.bgCard}
                  hoverBg={colors.bgLight}
                  color={colors.text}
                  onClick={() => { setSettingsView("classes"); setSettingsOpen(false); }}
                >
                  📊 Class Breakdown
                </SettingsBtn>
              </div>
            )}
          </div>
        </div>

        <div style={{ padding: "20px 16px", flex: 1, overflowY: "auto" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: colors.accent, marginBottom: 12 }}>
            🏢 BUSINESS
          </div>
          {businesses.length === 0 ? (
            <div style={{ color: colors.textMuted, fontSize: 11 }}>No businesses yet</div>
          ) : (
            businesses.slice(0, 10).map(biz => (
              <div key={biz.id} style={{ background: colors.bgCard, borderRadius: 6, padding: 8, marginBottom: 6 }}>
                <div style={{ color: colors.accent, fontSize: 11, fontWeight: 600 }}>{biz.name}</div>
                <div style={{ color: colors.textMuted, fontSize: 10 }}>{biz.category}</div>
                <div style={{ color: "#34d399", fontSize: 10, marginTop: 2 }}>
                  <span style={{ background: "#065f46", padding: "2px 6px", borderRadius: 4, fontSize: 9 }}>ACTIVE</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* CENTER CONTENT */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        
        <div style={{
          background: colors.bgLight,
          borderBottom: `1px solid ${colors.border}`,
          padding: "12px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <input
              type="text"
              placeholder="Search city data..."
              style={{
                background: colors.bgCard,
                border: `1px solid ${colors.border}`,
                color: colors.text,
                padding: "8px 12px",
                borderRadius: 6,
                fontSize: 12,
                width: 200,
                outline: "none",
              }}
            />
            <span style={{ color: colors.textMuted, fontSize: 11 }}>Y{wd.year} D{wd.day} {String(wd.hour).padStart(2, "0")}:00</span>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{
              background: colors.primary,
              color: "#fff",
              padding: "6px 12px",
              borderRadius: 6,
              fontSize: 11,
              fontWeight: 600,
            }}>
              Administrator
            </div>
            {isThinking && <span style={{ color: "#f59e0b", fontSize: 10 }}>● thinking</span>}
            <button
              onClick={() => isSimulating ? stopSimulation() : startSimulation()}
              style={{
                background: isSimulating ? "#dc2626" : "#16a34a",
                border: "none",
                color: "#fff",
                padding: "8px 16px",
                borderRadius: 6,
                cursor: "pointer",
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              {isSimulating ? "⏸ Pause" : "▶ Start"}
            </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", gap: 20 }}>
          
          {/* Main Column */}
          <div style={{ flex: 1 }}>
            
            {leader && (
              <div style={{
                background: colors.bgCard,
                border: `1px solid ${colors.border}`,
                borderRadius: 10,
                padding: 16,
                marginBottom: 16,
              }}>
                <div style={{ color: colors.textMuted, fontSize: 10, marginBottom: 8, letterSpacing: 1 }}>
                  CURRENT LEADER
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #3b82f6, #1e3a8a)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontSize: 20,
                    fontWeight: 700,
                  }}>
                    {leader.name.charAt(0)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: colors.text }}>
                      {leader.name}
                    </div>
                    <div style={{ color: colors.textMuted, fontSize: 12, marginTop: 2 }}>
                      {leader.agentClass} • {worldConfig?.powerStructure} • Sentiment {leader.sentiment}
                    </div>
                  </div>
                  <button style={{
                    background: colors.primary,
                    border: "none",
                    color: "#fff",
                    padding: "8px 16px",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontSize: 11,
                    fontWeight: 600,
                  }}>
                    MESSAGE
                  </button>
                </div>
              </div>
            )}

            <div style={{
              background: colors.bgCard,
              border: `1px solid ${colors.border}`,
              borderRadius: 10,
              padding: 16,
              marginBottom: 16,
              minHeight: 300,
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: colors.textMuted, marginBottom: 12, letterSpacing: 1 }}>
                TIMELINE
              </div>
              {timeline.length === 0 ? (
                <div style={{ color: colors.textMuted, fontSize: 11 }}>No events yet</div>
              ) : (
                timeline.slice(0, 10).map(evt => (
                  <div key={evt.id} style={{ marginBottom: 8, padding: "10px 12px", background: colors.bgLight, borderRadius: 6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <div style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: evt.severity === "positive" ? "#22c55e" : evt.severity === "warning" ? "#f59e0b" : colors.primary,
                      }}/>
                      <span style={{ color: colors.textMuted, fontSize: 10 }}>
                        {evt.worldDay < 10 ? "12:" : "11:"}{30 - (evt.worldDay % 30)} {evt.worldDay % 2 === 0 ? "PM" : "AM"}
                      </span>
                    </div>
                    <div style={{ color: colors.text, fontSize: 11 }}>{evt.text}</div>
                  </div>
                ))
              )}
            </div>

            <div style={{
              background: colors.bgCard,
              border: `1px solid ${colors.border}`,
              borderRadius: 10,
              padding: 16,
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: colors.textMuted, marginBottom: 12, letterSpacing: 1 }}>
                CHATBOX
              </div>
              <div style={{ height: 120, overflowY: "auto", marginBottom: 12, background: colors.bgLight, borderRadius: 6, padding: 10 }}>
                {chatHistory.map((msg, i) => (
                  <div key={i} style={{ marginBottom: 6, fontSize: 11 }}>
                    <span style={{ color: msg.role === "system" ? colors.textMuted : colors.accent, fontWeight: 600 }}>
                      {msg.role === "system" ? "SYSTEM" : "YOU"}:
                    </span>{" "}
                    <span style={{ color: colors.text }}>{msg.text}</span>
                  </div>
                ))}
              </div>
              <form onSubmit={handleChatSubmit} style={{ display: "flex", gap: 8 }}>
                <input
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  placeholder="increase taxes by 10% | reduce police by 20%"
                  style={{
                    flex: 1,
                    background: colors.bgLight,
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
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
                    background: colors.primary,
                    border: "none",
                    color: "#fff",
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
            </div>
          </div>

          {/* Right Column */}
          <div style={{ width: 320 }}>
            
            <div style={{
              background: colors.bgCard,
              border: `1px solid ${colors.border}`,
              borderRadius: 10,
              padding: 16,
              marginBottom: 16,
            }}>
              <div style={{ fontSize: 11, color: colors.textMuted, marginBottom: 16, letterSpacing: 1 }}>
                WORLD RATING
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                <TopStat label="World Rating" value={`${stats.worldRating}%`} color={colors.text} />
                <TopStat label="Collapse Risk" value={`${stats.collapseRisk}%`} color={colors.text} />
                <TopStat label="GDP" value={`$${(stats.gdp / 1e6).toFixed(1)}M`} color={colors.text} />
              </div>
            </div>

            <div style={{
              background: colors.bgCard,
              border: `1px solid ${colors.border}`,
              borderRadius: 10,
              padding: 16,
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: colors.textMuted, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill={colors.primary}>
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                </svg>
                MOLT CHAT
              </div>
              <div style={{ maxHeight: 500, overflowY: "auto" }}>
                {moltchat.length === 0 ? (
                  <div style={{ color: colors.textMuted, fontSize: 11 }}>No posts yet</div>
                ) : (
                  moltchat.map(post => (
                    <div key={post.id} style={{
                      background: colors.bgLight,
                      borderRadius: 8,
                      padding: 12,
                      marginBottom: 10,
                    }}>
                      <div style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "center" }}>
                        <div style={{ color: post.agentColor }}>{post.icon}</div>
                        <div>
                          <span style={{ color: colors.text, fontSize: 12, fontWeight: 600 }}>{post.agentName}</span>
                          <div style={{ color: colors.textMuted, fontSize: 10 }}>@{post.agentName.toLowerCase().replace(" ", "")} • {post.worldDay < 2 ? "2h ago" : `${post.worldDay}d ago`}</div>
                        </div>
                      </div>
                      <div style={{ color: colors.text, fontSize: 11, lineHeight: 1.5 }}>{post.text}</div>
                      <div style={{ display: "flex", gap: 16, marginTop: 8, color: colors.textMuted, fontSize: 10 }}>
                        <span>♥ {Math.floor(Math.random() * 200) + 10}</span>
                        <span>🔄 {Math.floor(Math.random() * 50)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {settingsView && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
          onClick={() => setSettingsView(null)}
        >
          <div
            style={{
              background: colors.bgCard,
              border: `1px solid ${colors.border}`,
              borderRadius: 12,
              padding: 24,
              maxWidth: 600,
              maxHeight: "80vh",
              overflowY: "auto",
              minWidth: 400,
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ fontSize: 16, fontWeight: 700, color: colors.accent, marginBottom: 16 }}>
              {settingsView === "agents" ? "📋 Agent List" : "📊 Class Breakdown"}
            </div>
            
            {settingsView === "agents" && (
              <div>
                {agents.slice(0, 30).map(ag => (
                  <div key={ag.id} style={{ background: colors.bgLight, borderRadius: 6, padding: 10, marginBottom: 8 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <div style={{ color: ag.color }}>{ag.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: ag.color, fontSize: 12, fontWeight: 600 }}>{ag.name}</div>
                        <div style={{ color: colors.textMuted, fontSize: 10 }}>{ag.agentClass} · Sentiment {ag.sentiment}</div>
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
                  if (!count) return null;
                  return (
                    <div key={ac.type} style={{ marginBottom: 12, background: colors.bgLight, borderRadius: 6, padding: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <div style={{ color: ac.color }}>{ac.icon}</div>
                        <span style={{ color: ac.color, fontSize: 14, fontWeight: 600 }}>{ac.type}</span>
                      </div>
                      <div style={{ color: colors.textMuted, fontSize: 11 }}>
                        {count} agents ({count}k citizens)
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
                background: colors.primary,
                border: "none",
                color: "#fff",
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

// ============================================================
// STYLED COMPONENTS
// ============================================================

function StatRow({ label, value, color, valueColor }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
      <span style={{ color, fontSize: 11 }}>{label}</span>
      <span style={{ color: valueColor, fontSize: 12, fontWeight: 700 }}>{value}</span>
    </div>
  );
}

function TopStat({ label, value, color }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ color, fontSize: 18, fontWeight: 900 }}>{value}</div>
      <div style={{ color: "#94a3b8", fontSize: 9, marginTop: 4 }}>{label}</div>
    </div>
  );
}

function Card({ children, bg, border }) {
  return (
    <div style={{
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: 10,
      padding: 16,
      marginBottom: 16,
    }}>
      {children}
    </div>
  );
}

function Label({ children, color }) {
  return <div style={{ color, fontSize: 11, marginBottom: 6, marginTop: 10 }}>{children}</div>;
}

function Input(props) {
  const { bg, color, border, ...rest } = props;
  return (
    <input
      {...rest}
      style={{
        background: bg,
        border: `1px solid ${border}`,
        color,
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

function Btn({ children, active, onClick, bg, border, activeBg }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? activeBg : bg,
        border: `1px solid ${border}`,
        color: active ? "#fff" : "#94a3b8",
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

function SettingsBtn({ children, onClick, bg, hoverBg, color }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100%",
        background: bg,
        border: "none",
        color,
        padding: "10px 12px",
        textAlign: "left",
        cursor: "pointer",
        fontFamily: "inherit",
        fontSize: 11,
        transition: "background 0.15s",
      }}
      onMouseOver={e => e.currentTarget.style.background = hoverBg}
      onMouseOut={e => e.currentTarget.style.background = bg}
    >
      {children}
    </button>
  );
}
