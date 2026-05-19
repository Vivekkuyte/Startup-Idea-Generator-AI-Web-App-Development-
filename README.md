# Startup Idea Generator AI

A cyberpunk-themed, full-stack web application that helps entrepreneurs generate, validate, and refine startup ideas using advanced AI and real-time trend data.

## 🚀 Features

### Core Features

1. **AI Idea Generator** - Generate innovative startup ideas powered by OpenAI GPT-4
   - Input parameters: industry, budget, skill level, target audience
   - Output: problem statement, solution, target market, unique selling proposition
   - AI-powered analysis with structured JSON responses

2. **Monetization Suggestions** - Explore multiple revenue models
   - Subscription, freemium, ads, marketplace, hybrid models
   - Estimated revenue potential for each model
   - Implementation complexity analysis

3. **Idea Validation Dashboard** - Comprehensive validation metrics
   - Demand score (0-100)
   - Competition level assessment
   - Risk assessment
   - Interactive charts and visualizations

4. **Google Trends Integration** - Real-time trend analysis
   - Trend scores and rising queries
   - Interest-over-time graphs
   - Market demand indicators
   - Cached trend data for performance

5. **Save & Compare Ideas** - Bookmark and compare startup concepts
   - Save favorite ideas for later reference
   - Side-by-side comparison view
   - PDF export with all metrics and suggestions
   - Comparison history and management

6. **AI Idea Improver** - Refine ideas with AI suggestions
   - Actionable improvement suggestions
   - Refined idea generation
   - Iterative enhancement workflow

7. **Niche Finder** - Discover low-competition opportunities
   - AI-powered market analysis
   - Niche opportunity identification
   - Competition level assessment
   - Opportunity scoring

8. **User Authentication & Dashboard** - Personal workspace
   - Manus OAuth integration
   - Personal dashboard with saved ideas
   - Recent activity tracking
   - Idea history and management

9. **Dark/Light Mode** - Responsive theme support
   - Cyberpunk-inspired dark mode (default)
   - Light mode alternative
   - Persistent theme preference
   - HUD-style UI elements with neon accents

10. **PDF Export** - Generate downloadable reports
    - Complete idea documentation
    - All validation metrics
    - Monetization analysis
    - Trend data and charts
    - Professional formatting

## 🎨 Design

### Cyberpunk Aesthetic

The application features a high-contrast cyberpunk design with:

- **Deep black background** (oklch(0.08 0 0))
- **Neon pink accents** (oklch(0.85 0.3 320)) with glowing effects
- **Electric cyan highlights** (oklch(0.8 0.35 280)) for secondary elements
- **HUD-style corner brackets** on cards and containers
- **Scanline effects** for authentic retro-futuristic feel
- **Bold geometric sans-serif typography** with text shadows
- **Neon glow effects** on interactive elements

### Color Palette

| Element | Color | OKLCH |
|---------|-------|-------|
| Primary (Pink) | #ff006e | oklch(0.85 0.3 320) |
| Secondary (Cyan) | #00d9ff | oklch(0.8 0.35 280) |
| Background | #0a0a0a | oklch(0.08 0 0) |
| Card Background | #1a1a2e | oklch(0.12 0.02 280) |
| Text Primary | #f0f0f0 | oklch(0.95 0.01 280) |
| Text Secondary | #a0a0a0 | oklch(0.6 0.1 280) |

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **Next.js** - Not used in this version (using plain React with Vite)
- **Tailwind CSS 4** - Styling with OKLCH color support
- **Recharts** - Data visualization
- **tRPC** - Type-safe API client
- **Wouter** - Client-side routing
- **Lucide React** - Icon library

### Backend
- **Node.js + Express** - Server runtime
- **tRPC** - Type-safe RPC framework
- **OpenAI API** - LLM integration for AI features
- **Drizzle ORM** - Database access layer
- **MySQL/TiDB** - Database

### Database Schema

```sql
-- Users (handled by auth system)
-- Ideas: Generated startup ideas with validation scores
-- MonetizationModels: Revenue models for each idea
-- IdeaComparisons: Side-by-side idea comparisons
-- TrendCache: Cached trend data
-- IdeaImprovements: AI-generated improvements
-- NicheOpportunities: Identified market niches
```

## 📦 Installation & Setup

### Prerequisites

- Node.js 22.13.0+
- pnpm 10.15.1+
- OpenAI API key
- MySQL/TiDB database

### Environment Variables

Create a `.env` file with the following variables:

```bash
# Database
DATABASE_URL=mysql://user:password@localhost:3306/startup_generator

# OpenAI API
OPENAI_API_KEY=sk-...

# Manus OAuth (auto-injected)
VITE_APP_ID=...
OAUTH_SERVER_URL=...
JWT_SECRET=...

# Optional: Trend Data API
TRENDS_API_KEY=...
```

### Installation

```bash
# Install dependencies
pnpm install

# Generate database migrations
pnpm drizzle-kit generate

# Apply migrations
pnpm db:push

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## 🚀 Usage

### Generating Ideas

1. Navigate to the Generator page
2. Fill in your parameters:
   - **Industry**: Select from predefined industries or enter custom
   - **Budget**: Choose your startup budget range
   - **Skill Level**: Select your technical/business expertise level
   - **Target Audience**: Describe your intended users
3. Click "Generate Idea"
4. Review the AI-generated idea with all components
5. Check the validation dashboard for metrics
6. Explore monetization models and trend data

### Validating Ideas

The validation dashboard provides:

- **Demand Score**: Market demand for the idea (0-100)
- **Competition Level**: Competitive intensity (0-100)
- **Risk Assessment**: Implementation and market risk (0-100)
- **Trend Data**: Real-time market trends and interest
- **Monetization Analysis**: Revenue potential by model

### Improving Ideas

1. Select an idea from your dashboard
2. Click "Improve Idea"
3. Review AI-generated suggestions
4. Apply improvements iteratively
5. Export refined idea as PDF

### Comparing Ideas

1. Save multiple ideas
2. Go to Comparisons section
3. Select 2+ ideas to compare
4. View side-by-side metrics
5. Export comparison report as PDF

### Finding Niches

1. Go to Niche Finder
2. Select industry and target audience
3. Click "Find Opportunities"
4. Review identified niches with:
   - Competition level
   - Opportunity score
   - Market description
5. Use niche insights to refine ideas

## 🔌 API Endpoints

All endpoints are tRPC procedures (type-safe):

### Ideas
- `ideas.generate` - Generate new idea (mutation)
- `ideas.getUserIdeas` - Get user's ideas (query)
- `ideas.getSavedIdeas` - Get bookmarked ideas (query)
- `ideas.getById` - Get single idea (query)
- `ideas.save` - Bookmark an idea (mutation)
- `ideas.delete` - Delete an idea (mutation)

### Monetization
- `monetization.getModels` - Get models for an idea (query)

### Validation
- `validation.getMetrics` - Get validation scores (query)

### Trends
- `trends.getTrendData` - Get trend analysis (query)

### Improvements
- `improvements.improve` - Generate improvements (mutation)
- `improvements.getImprovements` - Get improvement history (query)

### Comparisons
- `comparisons.create` - Create comparison (mutation)
- `comparisons.getUserComparisons` - Get user's comparisons (query)
- `comparisons.getById` - Get single comparison (query)
- `comparisons.delete` - Delete comparison (mutation)

### Niches
- `niches.find` - Find niche opportunities (mutation)
- `niches.getUserNiches` - Get user's niches (query)

## 📊 Database Schema

### ideas table
```sql
CREATE TABLE ideas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  problem TEXT,
  solution TEXT,
  targetMarket TEXT,
  usp TEXT,
  industry VARCHAR(100),
  budget VARCHAR(50),
  skillLevel VARCHAR(50),
  audience TEXT,
  demandScore DECIMAL(5,2),
  competitionScore DECIMAL(5,2),
  riskScore DECIMAL(5,2),
  trendData JSON,
  isSaved BOOLEAN DEFAULT false,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW() ON UPDATE CURRENT_TIMESTAMP
);
```

### monetizationModels table
```sql
CREATE TABLE monetizationModels (
  id INT PRIMARY KEY AUTO_INCREMENT,
  ideaId INT NOT NULL,
  modelType VARCHAR(50) NOT NULL,
  description TEXT,
  estimatedRevenue DECIMAL(12,2),
  implementationComplexity VARCHAR(50),
  createdAt TIMESTAMP DEFAULT NOW()
);
```

### ideaComparisons table
```sql
CREATE TABLE ideaComparisons (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  ideaIds JSON,
  notes TEXT,
  pdfUrl VARCHAR(500),
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW() ON UPDATE CURRENT_TIMESTAMP
);
```

### trendCache table
```sql
CREATE TABLE trendCache (
  id INT PRIMARY KEY AUTO_INCREMENT,
  ideaId INT NOT NULL,
  keyword VARCHAR(255) NOT NULL,
  trendScore DECIMAL(5,2),
  risingQueries JSON,
  interestOverTime JSON,
  fetchedAt TIMESTAMP DEFAULT NOW(),
  expiresAt TIMESTAMP
);
```

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test --watch

# Run specific test file
pnpm test server/api.test.ts
```

### Test Coverage

- ✅ OpenAI API key validation
- ✅ Authentication flow
- ✅ Idea generation
- ✅ Database operations
- ✅ tRPC procedures

## 📝 Standalone HTML Prototype

A fully interactive single-file prototype is included at `prototype.html`. This demonstrates:

- All UI components and layouts
- Form interactions
- Dashboard visualizations
- Theme switching
- Navigation flow
- Sample data generation

Open in any modern browser to explore the interface.

## 🚢 Deployment

### Production Build

```bash
# Build frontend and backend
pnpm build

# Start production server
pnpm start
```

### Environment Setup for Production

1. Set all required environment variables
2. Ensure database is properly configured
3. Configure OpenAI API key
4. Set up SSL certificates
5. Configure domain and DNS

### Deployment Platforms

The application can be deployed to:

- **Manus** (built-in hosting with custom domains)
- **Vercel** (frontend) + external backend
- **Railway** (full-stack)
- **Render** (full-stack)
- **AWS** (EC2, RDS, Lambda)
- **Google Cloud** (Compute Engine, Cloud SQL)
- **Azure** (App Service, SQL Database)

## 📖 API Documentation

### Idea Generation

**Endpoint**: `ideas.generate` (mutation)

**Input**:
```typescript
{
  industry: string;      // e.g., "fintech", "healthtech"
  budget: string;        // e.g., "25k-100k"
  skillLevel: string;    // e.g., "intermediate"
  audience: string;      // e.g., "Young professionals aged 25-35"
}
```

**Output**:
```typescript
{
  id: number;
  userId: number;
  title: string;
  problem: string;
  solution: string;
  targetMarket: string;
  usp: string;
  demandScore: number;
  competitionScore: number;
  riskScore: number;
  createdAt: Date;
}
```

### Monetization Models

**Endpoint**: `monetization.getModels` (query)

**Input**:
```typescript
{
  ideaId: number;
}
```

**Output**:
```typescript
Array<{
  id: number;
  ideaId: number;
  modelType: string;        // "subscription" | "ads" | "freemium" | "marketplace"
  description: string;
  estimatedRevenue: number;
  implementationComplexity: string;
}>
```

## 🐛 Troubleshooting

### OpenAI API Errors

**Error**: `401 Unauthorized`
- **Solution**: Verify your OpenAI API key is valid and has sufficient credits

**Error**: `429 Rate Limited`
- **Solution**: Wait a few minutes before retrying. Consider upgrading your API plan.

### Database Connection Issues

**Error**: `ECONNREFUSED`
- **Solution**: Ensure MySQL/TiDB is running and DATABASE_URL is correct

### Frontend Build Errors

**Error**: `Module not found`
- **Solution**: Run `pnpm install` and ensure all dependencies are installed

## 📄 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For issues, questions, or suggestions:

1. Check the documentation
2. Review existing issues on GitHub
3. Create a new issue with detailed information
4. Contact support at support@example.com

## 🎯 Roadmap

### Phase 1 (Current)
- ✅ Core idea generation with AI
- ✅ Validation dashboard
- ✅ Monetization suggestions
- ✅ User authentication

### Phase 2 (Planned)
- [ ] Advanced trend analysis with external APIs
- [ ] Investor matching system
- [ ] Co-founder finder
- [ ] Pitch deck generator
- [ ] Financial projections

### Phase 3 (Future)
- [ ] Community features (forums, mentorship)
- [ ] Marketplace for services
- [ ] Integration with accelerators
- [ ] Mobile app (iOS/Android)
- [ ] Advanced analytics

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- Tailwind CSS for utility-first styling
- tRPC for type-safe APIs
- React community for amazing libraries
- All contributors and users

---

**Made with ⚡ by the Startup Idea Generator Team**

🚀 Transform Your Ideas Into Reality
