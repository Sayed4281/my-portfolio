# Sayed Shahloob P — Developer portfolio

[Live portfolio](https://sayedshahloobp-portfolio.vercel.app/)

A Next.js App Router site with TypeScript, Tailwind CSS and Framer Motion. The homepage features selected projects. Visitors can filter the full portfolio and open a static case study for each project.

## Updating content

- Edit `src/data/portfolioData.ts` for projects, experience and contact links. Set `isFeatured` to include a project on the homepage.
- Keep each project ID unique and stable. It forms the URL at `/projects/[id]`.
- Store screenshots and the downloadable CV in `public/`.
- The quick-answer assistant uses local responses in `src/components/AIChatBot.tsx`.

## Checks

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` before publishing. The contact tests mock Nodemailer and send no email.

## Contact form

The server accepts name, email, subject and message. Set the Gmail sender and app password in local or hosting environment variables. Set `EMAIL_TO` to override the recipient, which defaults to the sender. Keep credentials out of Git. Without a password the API returns 503 and the direct contact links remain available.

The in-memory rate limit allows five requests per minute per client on each server instance when the Vercel proxy identifier is available. Other environments share a fallback bucket. For shared limits across instances, configure throttling at the hosting layer.

## 🚀 Getting Started

### Prerequisites
- **Node.js**: `v22.x` or higher
- **npm**: `v9.x` or higher

### Installation

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Sayed4281/my-portfolio.git
   cd my-portfolio
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory:
   ```env
   EMAIL_USER=sayedshahloobpofficial@gmail.com
   EMAIL_PASS=your_gmail_app_password
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for Production**:
   ```bash
   npm run build
   ```

6. **Start Production Server**:
   ```bash
   npm run start
   ```

---

## 📦 Deployment (Vercel)

1. Push your code to GitHub.
2. Import your repository into [Vercel](https://vercel.com).
3. Set the Environment Variables (`EMAIL_USER`, `EMAIL_PASS`) in your Vercel project settings.
4. Deploy!

---

## 📬 Contact & Connect

- **Name**: Sayed Shahloob P
- **Role**: Full-Stack Software Developer / Technical Project Lead
- **Email**: [sayedshahloobpofficial@gmail.com](mailto:sayedshahloobpofficial@gmail.com)
- **Phone / WhatsApp**: [+91 9567220971](https://wa.me/919567220971)
- **GitHub**: [github.com/Sayed4281](https://github.com/Sayed4281)
- **LinkedIn**: [linkedin.com/in/er-sayed-shahloob-p/](https://www.linkedin.com/in/er-sayed-shahloob-p/)
- **Live Portfolio**: [https://sayedshahloobp-portfolio.vercel.app/](https://sayedshahloobp-portfolio.vercel.app/)

---

© Sayed Shahloob P. All rights reserved.
