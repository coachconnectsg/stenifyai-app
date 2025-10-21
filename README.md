# StenifyAI - Main Application

This is the main StenifyAI application that includes both the landing page and the core application functionality.

## Project Structure

```
stenifyai-app/
├── app/                          # Next.js App Router
│   ├── dashboard/               # Main application dashboard
│   ├── landing-page/            # Landing page routes
│   │   ├── privacy/            # Privacy policy page
│   │   ├── terms/              # Terms of service page
│   │   ├── layout.tsx          # Landing page layout
│   │   └── page.tsx            # Landing page home
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── landing-page/                # Landing page components and assets
│   ├── components/             # Landing page components
│   ├── lib/                    # Landing page utilities
│   ├── hooks/                  # Landing page hooks
│   └── public/                 # Landing page assets
├── components/                  # Main app components
├── lib/                        # Main app utilities
├── hooks/                      # Main app hooks
├── public/                     # Main app assets
└── package.json                # Dependencies
```

## Features

### Landing Page (`/landing-page`)
- Complete marketing website
- Hero section with call-to-action
- Features showcase
- Pricing information
- Testimonials
- Privacy policy and terms of service

### Main Application (`/dashboard`)
- User dashboard
- Meeting management
- Audio upload functionality
- Analytics and insights

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Routes

- `/` - Main application home page
- `/landing-page` - Marketing landing page
- `/landing-page/privacy` - Privacy policy
- `/landing-page/terms` - Terms of service
- `/dashboard` - User dashboard

## Technologies Used

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Supabase** - Backend services
- **Radix UI** - UI components

## Development

The application is structured to allow for easy development of both the landing page and main application features. The landing page components are isolated in the `landing-page/` directory, while the main application components are in the root-level directories.

## Deployment

This application can be deployed to any platform that supports Next.js applications, such as:
- Vercel (recommended)
- Netlify
- AWS Amplify
- Railway

## Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
