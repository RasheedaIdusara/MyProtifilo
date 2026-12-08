# Rasheeda Idusara | Software Engineering Portfolio

I'm a final-year software engineering student in Sri Lanka. This portfolio brings together four projects that show how I approach mobile development, Java backend services, and object-oriented design. Browse the projects by category, open a card to explore screenshots and implementation highlights, or follow the repository links below to read the code.

## Projects

| Project | What it does | Source code |
| --- | --- | --- |
| **Smartify Laptop & Mobile** | An Android shopping app for laptops and phones. Customers can compare RAM and storage variants, see the price update, and select a delivery location on a map. | [Android app](https://github.com/RasheedaIdusara/Smartify-Andriod-Project) · [Backend](https://github.com/RasheedaIdusara/Smartify-Andriod-Project-Backend) |
| **GlobalTrade** | A multi-module Jakarta EE application for tracking shipments, warehouse inventory, and customs clearance. It uses PostgreSQL for persistence and JMS for asynchronous alerts. | [Repository](https://github.com/RasheedaIdusara/global-trade-supply-chain-management-System) |
| **SmartCity360** | A JavaFX desktop simulation that applies five design patterns to city services. For example, the Composite pattern models the power grid, and Chain of Responsibility routes citizen complaints. | [Repository](https://github.com/RasheedaIdusara/SmartCity360-Smart-City-System) |
| **VibeChat** | A React Native and TypeScript messaging app. A Java WebSocket backend delivers messages in real time, while Hibernate and MySQL store chat history. | [Frontend](https://github.com/RasheedaIdusara/VibeChat-frontend) · [Backend](https://github.com/RasheedaIdusara/VibeChat-Backend) |

## Portfolio implementation

The portfolio is a single-page React application built with Vite and styled with Tailwind CSS. Framer Motion handles transitions and respects the visitor's reduced-motion preference. The project cards and detail views share the same entries in `src/data/projects.js`, so each project's screenshots, description, and repository links can be updated in one place.

## Run locally

With Node.js and npm installed, run the following commands.

```sh
git clone https://github.com/RasheedaIdusara/MyProtifilo.git
cd MyProtifilo
npm ci
npm run dev
```

Open the local URL printed by Vite. To check the production version locally, run the build and start the preview server.

```sh
npm run build
npm run preview
```
