# AI Fengshui Assistant

A mobile-friendly web application that provides AI-powered Fengshui guidance through an interactive chat interface and a digital compass for spatial placement recommendations.

## Features

- **AI Chatbot**: Powered by DeepSeek API with custom instructions to sound like a professional Fengshui master
- **Digital Compass**: Device orientation-based compass for furniture placement guidance
- **Mobile-First Design**: Beautiful, calming UI with Eastern-inspired aesthetics

## Setup Instructions

### Prerequisites

- Node.js (v18+ recommended)
- DeepSeek API key ([Get one here](https://platform.deepseek.com/))

### Environment Variables

Create a `.env` file in the root directory (or set environment variables in your hosting platform):

```bash
DEEPSEEK_API_KEY=your_deepseek_api_key_here
PORT=5000  # Optional, defaults to 5000
```

**Important**: Never commit your `.env` file or API keys to version control. The `.gitignore` file already excludes `.env` files.

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up your DeepSeek API key:
   - Create a `.env` file in the root directory
   - Add `DEEPSEEK_API_KEY=your_api_key_here`
   - Or set it as an environment variable in your hosting platform

3. Run in development mode:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm start
```

## API Configuration

The application uses DeepSeek API for AI responses. The backend includes custom system instructions that make the AI respond as a professional Fengshui master with:

- Wisdom and gentleness
- Simple, accessible language
- Traditional Fengshui concepts (qi, yin-yang, five elements, bagua)
- Practical, actionable advice
- Calm, meditative tone

## Project Structure

```
AIFengshuiAssistant/
├── client/          # React frontend
├── server/          # Express backend
│   └── routes.ts   # API routes (includes /api/chat endpoint)
├── shared/          # Shared TypeScript code
└── package.json     # Dependencies and scripts
```

## API Endpoints

### POST /api/chat

Sends a message to the AI Fengshui assistant.

**Request Body:**
```json
{
  "message": "Where should I place my bed?",
  "conversationHistory": [
    { "role": "user", "content": "Hello" },
    { "role": "assistant", "content": "Welcome! How can I help?" }
  ]
}
```

**Response:**
```json
{
  "message": "For restful qi, aligning your bed toward the North or East invites calmness...",
  "item": "bed"
}
```

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Radix UI
- **Backend**: Express.js, TypeScript
- **AI**: DeepSeek API
- **Database**: Drizzle ORM (PostgreSQL) - currently using in-memory storage

## Development

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run check` - TypeScript type checking

## License

MIT

