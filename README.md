# PromptShare - Prompt Engineering Community

A modern web application to share and discover high-quality AI prompts.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Database/Auth:** Supabase
- **Icons:** Lucide React
- **Markdown:** React Markdown

## Key Features
- **Feed:** Browse community prompts in a clean card layout.
- **Upload:** Share your prompts with titles, descriptions, and categories.
- **Markdown Support:** Safely render complex prompts.
- **Copy to Clipboard:** One-click copy for easy use.
- **Authentication:** Secure login via Supabase Magic Links.

## Getting Started

1. **Clone the repository**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Environment Variables:**
   Create a `.env.local` file with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
4. **Database Setup:**
   Apply the SQL schema found in `schema.sql` to your Supabase SQL Editor.
5. **Run the development server:**
   ```bash
   npm run dev
   ```

## License
MIT
