import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: NextRequest) {
  try {
    const { name_of_participant, company, position, email, contact_number, t_shirt_size } = await request.json()

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 })
    }

    // Create a transporter using SMTP
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    // Email content
    const emailContent = `
      New Registration for Amicitia Tax Workshop
      
      Name: ${name_of_participant}
      Company: ${company}
      Position: ${position}
      Email: ${email}
      Contact Number: ${contact_number}
      T-Shirt Size: ${t_shirt_size}
    `

    // Send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: "theophilusmunashe694@gmail.com",
      subject: "New Registration - Amicitia Tax Workshop",
      text: emailContent,
    })

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 })
  }
}
