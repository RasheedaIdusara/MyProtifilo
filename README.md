# Rasheeda Idusara | Software Engineering Portfolio

I'm Rasheeda, a software engineering student in Sri Lanka. I built this portfolio to share my mobile, web and desktop projects with people interested in how I work. Each project brings its screenshots, implementation details and source code together in one place.

[Visit my portfolio](https://my-protifilo-iota.vercel.app/) · [GitHub](https://github.com/RasheedaIdusara) · [LinkedIn](https://www.linkedin.com/in/rasheeda-idusara)

## Selected projects

| Project | What I built | Source |
| --- | --- | --- |
| **Smartify Laptop & Mobile** | An Android shopping app with configurable product variants, PayHere payments and Google Maps delivery routing. | [Android app](https://github.com/RasheedaIdusara/Smartify-Andriod-Project) · [Backend](https://github.com/RasheedaIdusara/Smartify-Andriod-Project-Backend) |
| **GlobalTrade** | A supply chain management system built with Jakarta EE and PostgreSQL. It tracks shipments, inventory and customs clearance across multiple modules. | [Repository](https://github.com/RasheedaIdusara/global-trade-supply-chain-management-System) |
| **SmartCity360** | A JavaFX desktop simulation that applies design patterns to tasks such as controlling a power grid and routing citizen complaints. | [Repository](https://github.com/RasheedaIdusara/SmartCity360-Smart-City-System) |
| **VibeChat** | A React Native messaging app that uses a Java WebSocket backend for real-time conversations and Hibernate to store chat history. | [Frontend](https://github.com/RasheedaIdusara/VibeChat-frontend) · [Backend](https://github.com/RasheedaIdusara/VibeChat-Backend) |

## Inside the portfolio

- Filter projects by category, open a project and browse its screenshot gallery.
- Explore my education timeline, preview my Diploma and HND certificates, or download my CV.
- Switch between light and dark themes. The home portrait changes with the theme, and the site remembers the selection.
- Pause the scrolling tech stack. Visitors who prefer reduced motion see the technologies as a static list.
- Get in touch through the EmailJS contact form or the profile links.

## Run locally

The portfolio uses React, Vite, Tailwind CSS, Framer Motion, React Icons and EmailJS. With Node.js 22.12+ and npm installed, run these commands from the repository root.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. To enable message delivery, create a `.env.local` file in the repository root with your EmailJS values.

```dotenv
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The contact form sends `name`, `email`, `title` and `message` to the email template. Restart Vite after changing the environment file.

## Update the portfolio

| To update | Edit |
| --- | --- |
| Project descriptions, screenshots and repository links | `src/data/projects.js` |
| Technologies in the scrolling list | `src/data/technologies.js` |
| Education and practical experience | `src/data/journey.js` |
| CV, contact details and social links | `src/data/contact.js` |

Run `npm run lint` to check the code and `npm run build` to create the production site in `dist/`. Use `npm run preview` to preview that build locally.
