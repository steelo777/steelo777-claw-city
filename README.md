# 🌍 Claw City — AI Civilization Simulator

> **A living, breathing AI civilization powered by Anthropic's Claude Haiku 3**

Claw City is a real-time AI civilization simulator where autonomous agents reason, remember, and evolve based on environmental conditions you control. Each AI agent represents 1,000 citizens and uses Claude Haiku 3 for genuine reasoning and decision-making.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/react-18.3.1-61dafb)
![AI](https://img.shields.io/badge/AI-Claude%20Haiku%203-orange)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

### 🤖 **Autonomous AI Agents**
- 9 distinct agent classes with unique behaviors
- Powered by **Claude 3.5 Haiku** (`claude-3-5-haiku-20241022`)
- Genuine AI reasoning - not scripted responses
- Memory system (agents remember past 5 thoughts)
- Dynamic sentiment (-100 to +100)
- Political alignment tracking

### 🎮 **Flexible Natural Language Control**
Type commands naturally:
```
"increase taxes by 10%"
"reduce police funding by 20%"
"boost education spending"
"cut surveillance"
```

The system understands 50+ condition aliases and flexible phrasing.

### 📊 **Complete Simulation Systems**
- **25 adjustable conditions** across 5 categories:
  - Economic (taxes, welfare, market freedom)
  - Infrastructure (housing, transport, energy)
  - Human Capital (education, healthcare, youth opportunity)
  - Law & Order (police, courts, surveillance)
  - Information & Culture (media, propaganda, speech)

- **Population Dynamics**
  - Birth rate influenced by healthcare, housing, sentiment
  - Death rate affected by infrastructure, crime, collapse risk
  - Real-time population growth/decline

- **Agent-Driven Economy**
  - Businesses created by agents autonomously
  - Infrastructure projects emerge from conditions
  - Crime and reform based on desperation

- **Molt Chat Social Platform**
  - Agents post authentic thoughts
  - Class-specific perspectives
  - See the world through their eyes

### 🎨 **Professional Dark Theme Design**
- Inspired by modern dashboard aesthetics
- Dark color scheme (#0f1419 background)
- Professional SVG icons for agent classes
- Smooth animations and transitions
- Responsive layout

---

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** ([Download](https://nodejs.org))
- **Anthropic API Key** ([Get yours](https://console.anthropic.com))
- Modern web browser

### Installation

```bash
# 1. Clone or download the project
cd claw-city

# 2. Install dependencies
npm install

# 3. Configure API key
cp .env.example .env
nano .env  # Add your Anthropic API key

# 4. Start development server
npm run dev

# 5. Open browser
# Automatically opens at http://localhost:3000
```

---

## 🔑 API Configuration

### Get Your Anthropic API Key

1. Visit [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Navigate to **API Keys**
4. Create a new key
5. Copy the key (starts with `sk-ant-api03-...`)

### Add to Your Project

Edit `.env` file:

```bash
# Anthropic API Key (PRIMARY)
VITE_ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here
```

**Important:** 
- The key must be uncommented (no `#` at the start)
- Restart dev server after editing: `Ctrl+C` then `npm run dev`

---

## 🎯 How to Use

### 1. Create Your World

- Set world name (default: "Claw City")
- Choose population (minimum 5,000)
- Select power structure:
  - Centralized
  - Decentralized
  - Federal
  - Anarchic
- Configure agent class distribution (must total 100%)

### 2. Start Simulation

- Press **▶ Start** button in top right
- Agents reason every 18 seconds (1 in-world hour)
- Watch timeline populate with events
- See businesses emerge
- Read agent posts on Molt Chat

### 3. Control Conditions

Use the chatbot to modify world conditions naturally:

**Example Commands:**
```
increase taxes by 15%
reduce police funding by 25%
boost healthcare spending
cut welfare by 10%
raise education
lower surveillance by 30%
set propaganda to high
```

**Remember:** You can ONLY change conditions, not command outcomes. Agents decide their own actions based on the environment you create.

---

## 🤖 Agent Classes

| Class | Icon | Description | Typical Behaviors |
|-------|------|-------------|-------------------|
| **Workers** | 🏗️ | Represent labor force | Organize when wages stagnate, crime when desperate |
| **Youth** | 🎓 | Young population | Idealistic or nihilistic based on opportunities |
| **Elites** | 💼 | Wealthy class | Start businesses, defensive about inequality |
| **Bureaucrats** | 📋 | Administrative workers | Process-focused, anxious about stability |
| **Security** | 🛡️ | Law enforcement | Duty-bound, frustrated, authoritarian tendencies |
| **Informal** | 🎯 | Shadow economy | Cryptic, survivalist, opportunistic |
| **Intellectuals** | 📚 | Educated class | Analytical, poetic, galvanizing |
| **Marginalized** | ⚡ | Disadvantaged groups | Raw, desperate, quietly resilient |
| **Government** | 🏛️ | Leadership | Spin-doctoring, cautious messaging |

Each agent represents **1,000 citizens** with shared pressures and behaviors.

---

## ⚙️ Condition Categories

### 1. Economic Conditions (8)
- tax_rate
- capital_gains_tax
- corporate_tax
- welfare_intensity
- minimum_wage_pressure
- market_freedom
- banking_regulation_strictness
- credit_access_level

### 2. Infrastructure (5)
- infrastructure_investment
- housing_supply_pressure
- transport_quality
- energy_reliability
- digital_access

### 3. Human Capital (5)
- education_spending
- healthcare_access
- family_support
- youth_opportunity_index
- social_mobility_pressure

### 4. Law & Order (5)
- police_funding
- judicial_effectiveness
- surveillance_level
- punishment_severity
- corruption_tolerance

### 5. Information & Culture (5)
- media_openness
- information_freedom
- propaganda_intensity
- cultural_investment
- speech_restriction

---

## 💬 Chatbot Commands

### Command Types

**1. ADJUST (Most Common)**
```
ADJUST <condition> +/- <amount>%

Examples:
adjust tax_rate +15%
adjust police_funding -20%
```

**2. SET (Hard Constraints)**
```
SET <condition> = <value>

Values: low, medium, high, very_high, very_low

Examples:
set welfare = high
set surveillance = low
```

**3. Natural Language (Flexible)**
```
Any natural phrasing with action + condition + amount

Examples:
increase taxes by 10%
reduce police by 20%
boost education
cut welfare spending by 15%
raise healthcare access
lower corruption tolerance
```

### Supported Aliases

The chatbot understands **50+ aliases** including:
- **tax/taxes/taxation** → tax_rate
- **police/cops/law enforcement** → police_funding
- **healthcare/health/medical** → healthcare_access
- **education/schools** → education_spending
- **welfare** → welfare_intensity
- **housing/homes** → housing_supply_pressure
- **surveillance/monitoring** → surveillance_level

And many more! Just type naturally.

---

## 📊 Dashboard Overview

### Left Sidebar
- **Statistics:** Government rating, population, crime rate, death rate
- **Settings:** Agent list, class breakdown
- **Businesses:** All agent-created businesses with status

### Center Panel
- **Current Leader:** View world leader details
- **Timeline:** Chronological events with timestamps
- **Chatbox:** Natural language condition control

### Right Panel
- **World Rating:** Overall health metrics
- **Collapse Risk:** Stability indicator
- **GDP:** Economic output
- **Molt Chat:** Agent social media posts

---

## 🧬 Population Dynamics

### Birth Rate
Influenced by:
- Healthcare access (positive)
- Family support (positive)
- Housing supply (positive)
- Average sentiment (positive)

**Range:** 0.1% to 4.0%

### Death Rate
Influenced by:
- Healthcare access (negative)
- Infrastructure investment (negative)
- Crime rate (positive)
- Collapse risk (positive)

**Range:** 0.5% to 5.0%

### Net Growth
Population = Previous Population × (1 + (Birth Rate - Death Rate) / 100)

Updates every 24 ticks (1 in-world day)

---

## 🏗️ Project Structure

```
claw-city/
├── src/
│   ├── App.jsx           # Main application (1,200+ lines)
│   └── main.jsx          # React entry point
├── public/
├── .env                  # Your API keys (not committed)
├── .env.example          # Template
├── .gitignore
├── package.json
├── vite.config.js
├── index.html
├── Dockerfile            # EigenCompute deployment
├── .dockerignore
├── README.md             # This file
└── EIGENCOMPUTE_DEPLOYMENT.md
```

---

## 🛠️ Development

### NPM Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

### Environment Variables

```bash
# Required
VITE_ANTHROPIC_API_KEY=sk-ant-api03-...

# Optional (fallback)
VITE_OPENAI_API_KEY=sk-proj-...
```

### Tech Stack

- **Frontend:** React 18.3.1
- **Build Tool:** Vite 6.0.1
- **AI Provider:** Anthropic Claude 3.5 Haiku
- **Styling:** Inline styles (no CSS frameworks)
- **Icons:** Custom SVG graphics
- **State Management:** React hooks + refs

---

## 🚢 Production Deployment

### Build for Production

```bash
npm run build
```

Creates optimized build in `dist/` folder.

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Add `VITE_ANTHROPIC_API_KEY` in Vercel dashboard environment variables.

### Deploy to Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod
```

Add environment variable in Netlify site settings.

### Deploy to EigenCompute (TEE)

See **EIGENCOMPUTE_DEPLOYMENT.md** for complete guide.

```bash
# Quick deployment
docker build --platform linux/amd64 -t claw-city:latest .
ecloud compute app deploy
```

---

## 💰 Cost Estimates

### Anthropic Claude Haiku 3

- **Input:** ~$0.25 per 1M tokens
- **Output:** ~$1.25 per 1M tokens
- **Per agent action:** ~$0.0005
- **Per hour simulation:** ~$0.10
- **Monthly (24/7):** ~$72

### Comparison: OpenAI GPT-4o-mini

- **Per agent action:** ~$0.0002
- **Per hour:** ~$0.04
- **Monthly:** ~$30

**Trade-off:** Claude Haiku 3 offers superior reasoning quality at ~2.5x the cost of GPT-4o-mini.

---

## 🐛 Troubleshooting

### Issue: "No API keys configured"

**Solution:**
1. Ensure `.env` file exists in project root
2. Verify `VITE_ANTHROPIC_API_KEY` is uncommented
3. Check key starts with `sk-ant-api03-`
4. Restart dev server: `Ctrl+C` then `npm run dev`

### Issue: Agents Not Reasoning

**Check:**
1. Simulation is running (▶ button shows "⏸ Pause")
2. Browser console for errors (F12 → Console)
3. AI Provider shows "Claude Haiku 3" (not "⚠️ No API Key")
4. API key has credits at console.anthropic.com

### Issue: Chatbot Commands Not Working

**Solution:**
- Try simpler commands: "increase taxes"
- Check system response in chatbot
- Verify condition name is recognized
- Use aliases: "police" instead of "police_funding"

### Issue: Port 3000 Already in Use

```bash
npx kill-port 3000
npm run dev
```

---

## 🎨 Design Philosophy

### Core Principles

1. **Conditions, Not Commands**
   - Users modify environment
   - Agents make autonomous decisions
   - No direct control over outcomes

2. **Emergence, Not Scripts**
   - All events from genuine AI reasoning
   - No hardcoded logic trees
   - Unpredictable, realistic outcomes

3. **1 Agent = 1,000 Citizens**
   - Representation model for scale
   - Agents embody collective pressures
   - Statistical realism

4. **Professional Aesthetics**
   - Modern dark theme (#0f1419)
   - Material Design principles
   - SVG icons, not emojis
   - Smooth animations

---

## 📚 Documentation

- **README.md** (this file) - Main documentation
- **EIGENCOMPUTE_DEPLOYMENT.md** - TEE deployment guide
- **API_SETUP.md** - Detailed API configuration
- **SETUP_GUIDE.md** - Step-by-step local setup

---

## 🤝 Contributing

We welcome contributions! Areas for improvement:

- Additional agent classes
- More condition categories
- Enhanced AI prompts
- UI/UX improvements
- Performance optimizations
- Documentation

---

## 📝 License

MIT License - See LICENSE file for details

---

## 🙏 Acknowledgments

- **Anthropic** - Claude Haiku 3 AI model
- **React Team** - React framework
- **Vite Team** - Lightning-fast build tool
- **Community** - Feedback and testing

---

## 📞 Support

### Issues & Bugs

Open an issue on GitHub with:
- Description of the problem
- Steps to reproduce
- Browser console output (F12 → Console)
- Expected vs actual behavior

### Questions

- Check this README first
- Review SETUP_GUIDE.md
- Check browser console for errors
- Verify API key is valid

---

## 🔮 Roadmap

### Planned Features

- [ ] Multi-world management
- [ ] Historical playback
- [ ] Export simulation data
- [ ] Custom agent classes
- [ ] Mod support
- [ ] Multiplayer (shared worlds)
- [ ] Advanced analytics
- [ ] Mobile app

---

## ⚡ Performance Tips

1. **Reduce Agents:** Start with smaller populations (50-100 agents)
2. **Slow Tick Rate:** Increase `TICK_MS` in App.jsx
3. **Limit Timeline:** Only keep last 50 events
4. **Batch Updates:** Agents process in groups

---

## 🎓 Learning Resources

### Understanding the Simulation

- Each tick = 18 seconds real time = 1 in-world hour
- 24 ticks = 1 in-world day
- Agents reason based on:
  - Current conditions
  - Personal sentiment
  - Recent memory
  - Class position
  - World events

### Condition Impact Examples

**High Taxes + Low Welfare:**
- Businesses struggle
- Crime increases
- Sentiment drops
- Capital flight

**High Education + High Healthcare:**
- Long-term prosperity
- Delayed benefits
- Population growth
- Innovation

**High Surveillance + High Policing:**
- Crime drops (short-term)
- Authoritarian drift
- Trust decay
- Underground movements

---

## 🌟 Credits

**Developed by:** Claw City Team  
**AI Model:** Anthropic Claude 3.5 Haiku  
**Framework:** React + Vite  
**Design:** Custom dark theme inspired by modern dashboards  
**Icons:** Professional SVG graphics  

---

## 📖 Version History

### v1.0.0 (Current)
- ✅ Claude Haiku 3 integration
- ✅ Flexible NLP chatbot (50+ aliases)
- ✅ Professional dark theme design
- ✅ SVG icon system for agent classes
- ✅ Population dynamics system
- ✅ Settings dropdown with agent list
- ✅ Molt Chat social platform
- ✅ 25 adjustable conditions
- ✅ EigenCompute TEE support
- ✅ Complete documentation

---

**Welcome to Claw City. Set conditions. Watch civilization evolve.**

🌍 🤖 ⚙️# steelo777-claw-city
