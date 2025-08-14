# Text Transformer App

A full-stack text transformation application that uses Google's Gemini API to transform text based on user-selected options.

## Features

- **Text Input**: Type or paste text into an input area
- **Transformation Options**: Choose from various text transformations:
  - Summarize text
  - Change tone (professional, informal, casual)
  - Translate to different languages
  - Improve grammar and style
  - Convert to bullet points
- **Real-time Processing**: Send text to backend for AI-powered transformation
- **Responsive Design**: Modern, mobile-friendly interface
- **Error Handling**: Comprehensive error handling and user feedback

## Tech Stack

### Frontend
- React 18
- Modern CSS with Flexbox/Grid
- Responsive design principles

### Backend
- Node.js with Express
- Google Gemini AI API integration
- Security middleware (Helmet, CORS, Rate limiting)
- Environment-based configuration

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd text-transformer-app
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_actual_api_key_here
   ```

4. **Get Gemini API Key**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key to your `.env` file

### Running the Application

**Development Mode (Frontend + Backend)**
```bash
npm run dev
```

**Backend Only**
```bash
npm run server
```

**Frontend Only**
```bash
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## API Endpoints

- `POST /api/transform` - Transform text using Gemini AI
  - Body: `{ text: string, transformation: string }`
  - Response: `{ transformedText: string, success: boolean }`

## Project Structure

```
text-transformer-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Express backend
│   ├── routes/
│   ├── middleware/
│   └── index.js
├── package.json
├── env.example
└── README.md
```

## Security Features

- API key stored securely in environment variables
- CORS protection
- Rate limiting to prevent abuse
- Helmet.js for security headers
- Input validation and sanitization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
# TextTransformerApp
# TextTransformerApp
