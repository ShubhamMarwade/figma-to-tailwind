🚀 Figma to Tailwind – Responsive Next.js Landing Page with Airtable Integration

A pixel-perfect, fully responsive landing page built using Next.js (App Router) and Tailwind CSS, based on a provided Figma design.
The project includes Server Actions and a live Airtable integration to capture RSVP submissions, and is deployed on Vercel.

🌐 Live Demo

🔗 Deployed URL:
👉 https://figma-to-tailwind-w9ki.vercel.app/

📸 Screenshots

Screenshot showing records added after form submission
![alt text]({D6BCC5E3-3B20-4681-80E8-8B8758C682A4}.png)


🧩 Assignment Overview
🎯 Objective

Convert a Figma design into a pixel-perfect UI

Maintain desktop accuracy

Make the layout fully responsive

Implement RSVP functionality

Store submissions in Airtable

Deploy on Vercel

🛠️ Tech Stack
Technology	Purpose
Next.js (App Router)	Framework & routing
TypeScript	Type safety
Tailwind CSS	Styling & responsiveness
Server Actions	Backend logic
Airtable API	RSVP data storage
Vercel	Deployment
Satoshi Font	Custom typography
📂 Project Structure
app/
├── api/
│   └── test-airtable/        # Airtable test endpoint
├── components/
│   ├── FinalWebPage.tsx
│   ├── HeroSection.tsx
│   ├── RSVPForm.tsx
│   └── Other Sections...
├── layout.tsx                # Font & global layout
├── page.tsx                  # Main entry
├── globals.css               # Global styles
public/
├── images/
├── fonts/
└── screenshots/

🎨 Design Implementation

Pixel-perfect alignment using Tailwind arbitrary values

Desktop layout preserved exactly as per Figma

Mobile responsiveness handled via:

clamp()

percentage-based positioning

fluid typography

No desktop layout regression

📱 Responsiveness Strategy

Desktop (≥1440px) → Exact Figma match

Tablet (768px – 1024px) → Scaled layout

Mobile (≤768px) → Reflowed content

Tested using Chrome DevTools

✉️ RSVP + Airtable Integration
🔄 Flow

User enters work email

Clicks RSVP Now

Server Action is triggered

Data is sent to Airtable

Record appears instantly in the base

🧪 Fields Stored

Email

Source

CreatedAt (ISO format)

🔐 Environment Variables

Create a .env.local file:

AIRTABLE_API_KEY=your_api_key_here
AIRTABLE_BASE_ID=your_base_id_here
AIRTABLE_TABLE_NAME=RSVP


⚠️ Note:
Environment variables are securely managed via Vercel Project Settings in production.

▶️ Run Locally
npm install
npm run dev


Open:

http://localhost:3000

🚀 Deployment

Deployed using Vercel

Zero config setup

Automatic GitHub integration

Production build via next build

✅ Features Checklist

 Pixel-perfect Figma to Tailwind conversion

 Fully responsive UI

 Server Actions

 Airtable integration

 Custom font loading (Satoshi)

 Clean component structure

 Production deployment

🧠 Learnings & Highlights

Practical use of Next.js Server Actions

Real-world Airtable schema handling

Preventing desktop regression while adding mobile responsiveness

Vercel deployment & debugging output issues

Handling API errors & validation

👤 Author

Shubham Marwade
{Fresher, Frontend-Backend-AI Enthusiastic}

📬 Contact

Feel free to reach out for any questions or feedback.

⭐ If you’re reviewing this project

Thank you for your time!
This assignment reflects real-world development practices, production deployment, and attention to detail.