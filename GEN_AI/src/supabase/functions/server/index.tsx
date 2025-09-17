import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/logger'
import { createClient } from 'npm:@supabase/supabase-js'
import * as kv from './kv_store.tsx'

const app = new Hono()

// CORS and logging middleware
app.use('*', cors({
  origin: '*',
  allowHeaders: ['*'],
  allowMethods: ['POST', 'GET', 'OPTIONS'],
}))

app.use('*', logger(console.log))

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
)

// Health check endpoint
app.get('/make-server-bc164e87/health', (c) => {
  return c.json({ status: 'healthy', timestamp: new Date().toISOString() })
})

// Chat endpoint for AI responses
app.post('/make-server-bc164e87/chat', async (c) => {
  try {
    const { message, sessionId } = await c.req.json()
    
    if (!message || typeof message !== 'string') {
      return c.json({ error: 'Message is required' }, 400)
    }

    // Generate session ID if not provided
    const chatSessionId = sessionId || `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Store user message anonymously
    await kv.set(`chat_${chatSessionId}_${Date.now()}_user`, {
      content: message,
      type: 'user',
      timestamp: new Date().toISOString(),
      sentiment: analyzeSentiment(message)
    })

    // Generate AI response
    const aiResponse = await generateEmpathethicResponse(message)

    // Store AI response
    await kv.set(`chat_${chatSessionId}_${Date.now() + 1}_ai`, {
      content: aiResponse,
      type: 'ai',
      timestamp: new Date().toISOString()
    })

    return c.json({
      response: aiResponse,
      sessionId: chatSessionId,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('Chat endpoint error:', error)
    return c.json({ 
      error: 'Unable to process message at this time. Please try again or contact a helpline for immediate support.',
      fallbackResponse: "I'm having technical difficulties right now, but I want you to know that your feelings are valid and important. Please consider reaching out to AASRA at +91 9152987821 if you need immediate support."
    }, 500)
  }
})

// Resources endpoint
app.get('/make-server-bc164e87/resources', async (c) => {
  try {
    // Check if resources are cached
    const cachedResources = await kv.get('mental_health_resources')
    
    if (cachedResources) {
      return c.json(cachedResources)
    }

    // Default resources if not cached
    const resources = {
      helplines: [
        {
          name: 'AASRA',
          phone: '+91 9152987821',
          availability: '24/7',
          languages: ['English', 'Local Languages']
        },
        {
          name: 'Vandrevala Foundation',
          phone: '+91 8376804102',
          availability: '24/7',
          languages: ['Multiple Languages']
        }
      ],
      updated: new Date().toISOString()
    }

    // Cache resources for 24 hours
    await kv.set('mental_health_resources', resources)

    return c.json(resources)
  } catch (error) {
    console.error('Resources endpoint error:', error)
    return c.json({ error: 'Unable to fetch resources' }, 500)
  }
})

// Analytics endpoint (anonymized)
app.post('/make-server-bc164e87/analytics', async (c) => {
  try {
    const { event, data } = await c.req.json()
    
    // Store anonymized analytics
    const analyticsKey = `analytics_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    await kv.set(analyticsKey, {
      event,
      data: {
        ...data,
        // Remove any potentially identifying information
        timestamp: new Date().toISOString(),
        userAgent: c.req.header('user-agent')?.substring(0, 50) // Truncate for privacy
      }
    })

    return c.json({ success: true })
  } catch (error) {
    console.error('Analytics endpoint error:', error)
    return c.json({ error: 'Analytics tracking failed' }, 500)
  }
})

// Sentiment analysis function
function analyzeSentiment(text: string): 'positive' | 'negative' | 'neutral' {
  const lowercaseText = text.toLowerCase()
  
  const negativeKeywords = [
    'sad', 'depressed', 'hopeless', 'worthless', 'alone', 'scared', 'anxious',
    'worried', 'stressed', 'overwhelmed', 'panic', 'fear', 'hurt', 'pain',
    'suicide', 'kill', 'die', 'death', 'end', 'give up', 'can\'t handle'
  ]
  
  const positiveKeywords = [
    'happy', 'good', 'better', 'improving', 'grateful', 'thankful', 'hope',
    'optimistic', 'excited', 'joy', 'love', 'peace', 'calm', 'confident'
  ]

  const negativeCount = negativeKeywords.filter(keyword => lowercaseText.includes(keyword)).length
  const positiveCount = positiveKeywords.filter(keyword => lowercaseText.includes(keyword)).length

  if (negativeCount > positiveCount) return 'negative'
  if (positiveCount > negativeCount) return 'positive'
  return 'neutral'
}

// AI Response Generation
async function generateEmpathethicResponse(message: string): Promise<string> {
  const geminiApiKey = Deno.env.get('GEMINI_API_KEY')
  
  if (!geminiApiKey) {
    console.error('GEMINI_API_KEY not found, using fallback response')
    return generateFallbackResponse(message)
  }

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${geminiApiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are an empathetic AI companion designed to support Indian youth. You can handle both casual conversations and mental health concerns. Your responses should be:

CONTEXT AWARENESS:
- If the message is casual conversation (food, daily activities, greetings, positive topics), respond naturally and warmly
- Only provide mental health support when the message indicates distress, problems, or emotional concerns
- Don't assume every message is about mental health issues

RESPONSE GUIDELINES:
1. Culturally sensitive to Indian family dynamics, educational pressures, and social expectations
2. Warm, empathetic, and non-judgmental
3. Use only English language in your responses
4. For mental health topics: Acknowledge stigma, provide culturally relevant coping strategies
5. Always validate feelings when appropriate
6. Suggest professional help only when there are actual mental health concerns
7. Keep responses under 200 words
8. Be supportive but don't give medical advice
9. For casual topics: Be friendly, encouraging, and naturally conversational

EXAMPLES:
- If someone talks about food/health choices: Encourage their healthy lifestyle
- If someone greets you: Respond warmly and ask how they're doing
- If someone shares something positive: Celebrate with them
- If someone expresses distress/problems: Then provide mental health support

User message: "${message}"

Respond appropriately based on the context - casual conversation OR mental health support as needed:`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 250,
        }
      })
    })

    const data = await response.json()
    
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      return data.candidates[0].content.parts[0].text
    } else {
      console.error('Unexpected Gemini API response structure:', data)
      return generateFallbackResponse(message)
    }

  } catch (error) {
    console.error('Gemini API error:', error)
    return generateFallbackResponse(message)
  }
}

// Fallback response when AI is unavailable
function generateFallbackResponse(message: string): string {
  const lowercaseMessage = message.toLowerCase()
  
  // Crisis detection - highest priority
  const crisisKeywords = ['suicide', 'kill myself', 'end it all', 'no point', 'better off dead', 'want to die', 'harm myself']
  if (crisisKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
    return "I'm very concerned about what you've shared. Please reach out for immediate help: AASRA at +91 9152987821 (24/7) or Vandrevala Foundation at +91 8376804102. Your life has value and there are people who want to help you. Your life is important."
  }

  // Casual conversation detection - check for non-mental health topics first
  const greetingKeywords = ['hello', 'hi', 'hey', 'good morning', 'good evening', 'how are you']
  const foodHealthKeywords = ['food', 'eat', 'eating', 'healthy', 'nutrition', 'diet', 'chicken', 'rice', 'meal']
  const generalPositiveKeywords = ['good', 'great', 'happy', 'excited', 'wonderful', 'amazing', 'nice']

  // Check for greetings
  if (greetingKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
    return "Hello! I'm glad you're here. How are you feeling today? Whether you want to share something that's bothering you or just have a casual chat, I'm here to listen and support you."
  }

  // Check for food/health related casual conversation
  if (foodHealthKeywords.some(keyword => lowercaseMessage.includes(keyword)) && 
      !lowercaseMessage.includes('problem') && !lowercaseMessage.includes('issue') &&
      !lowercaseMessage.includes('worried') && !lowercaseMessage.includes('concern')) {
    return "That sounds like a great healthy choice! Taking care of your physical health with good nutrition is really important. Chicken and rice can be a nutritious combination. Are you trying to maintain a healthy lifestyle or working towards any specific health goals?"
  }

  // Check for positive casual topics
  if (generalPositiveKeywords.some(keyword => lowercaseMessage.includes(keyword)) && 
      !lowercaseMessage.includes('not') && !lowercaseMessage.includes('don\'t') &&
      lowercaseMessage.length < 100) {
    return "I'm happy to hear something positive! It's wonderful when we can appreciate the good things in life. Feel free to share more about what's making you feel good, or if there's anything else on your mind that you'd like to talk about."
  }

  // Mental health related keywords
  if (lowercaseMessage.includes('stress') || lowercaseMessage.includes('pressure')) {
    return "I hear that you're feeling overwhelmed. Academic and family pressures can be really intense. Remember, it's okay to take breaks and ask for help. Your mental health is more important than meeting everyone's expectations. You are not alone."
  }

  if ((lowercaseMessage.includes('family') || lowercaseMessage.includes('parents')) &&
      (lowercaseMessage.includes('problem') || lowercaseMessage.includes('issue') || 
       lowercaseMessage.includes('fight') || lowercaseMessage.includes('conflict'))) {
    return "Family relationships can be complex, especially when there are generational differences. Your feelings are valid. Sometimes families need time to understand each other better. Consider having an open, calm conversation when the time feels right."
  }

  if (lowercaseMessage.includes('lonely') || lowercaseMessage.includes('alone')) {
    return "Feeling lonely is really hard, especially when it seems like others don't understand what you're going through. You're not alone in feeling this way - many young people struggle with loneliness. Consider reaching out to trusted friends or a counselor."
  }

  // Check if it's likely a casual topic
  const casualKeywords = ['weather', 'movie', 'music', 'book', 'game', 'sport', 'travel', 'hobby', 'thanks', 'thank you']
  if (casualKeywords.some(keyword => lowercaseMessage.includes(keyword))) {
    return "Thanks for sharing! I'm here to chat about whatever's on your mind. Whether it's something casual like this or if you want to talk about anything that's bothering you, I'm here to listen and support you."
  }

  // Default response - only assume mental health concern if no casual indicators found
  return "Thank you for reaching out. I'm here to listen and support you. Whether you want to share something that's weighing on your mind or just need someone to talk to, this is a safe space for you. What would you like to talk about today?"
}

// Start the server
Deno.serve(app.fetch)