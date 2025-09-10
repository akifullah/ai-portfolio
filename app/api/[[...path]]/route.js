import { NextResponse } from 'next/server'

// Handle POST requests for contact form
export async function POST(request) {
  try {
    const { pathname } = new URL(request.url)
    
    // Handle contact form submission
    if (pathname === '/api/contact') {
      const body = await request.json()
      const { name, email, message } = body

      // Validate required fields
      if (!name || !email || !message) {
        return NextResponse.json(
          { error: 'Missing required fields' },
          { status: 400 }
        )
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        return NextResponse.json(
          { error: 'Invalid email format' },
          { status: 400 }
        )
      }

      // Log the contact form submission (in production, you'd save to database or send email)
      console.log('Contact Form Submission:', {
        name,
        email,
        message,
        timestamp: new Date().toISOString()
      })

      // For now, we'll just return a success response
      // In production, you would:
      // 1. Save to database
      // 2. Send email notification
      // 3. Send auto-reply to user

      return NextResponse.json(
        { 
          success: true, 
          message: 'Message received successfully! I\'ll get back to you soon.' 
        },
        { status: 200 }
      )
    }

    // Handle other routes
    return NextResponse.json(
      { error: 'Route not found' },
      { status: 404 }
    )

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Handle GET requests
export async function GET(request) {
  try {
    const { pathname } = new URL(request.url)
    
    // Health check endpoint
    if (pathname === '/api/health') {
      return NextResponse.json(
        { 
          status: 'healthy', 
          timestamp: new Date().toISOString(),
          message: 'Portfolio API is running'
        },
        { status: 200 }
      )
    }

    // Portfolio stats endpoint
    if (pathname === '/api/stats') {
      const stats = {
        projects: 17,
        skills: 5,
        experience: '1+ years',
        location: 'Pakistan'
      }

      return NextResponse.json(stats, { status: 200 })
    }

    return NextResponse.json(
      { error: 'Endpoint not found' },
      { status: 404 }
    )

  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Handle other HTTP methods if needed
export async function PUT(request) {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}

export async function DELETE(request) {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}