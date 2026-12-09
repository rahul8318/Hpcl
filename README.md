# HPCL Workforce Intelligence & Strategic Planning System

A full-stack prototype combining **Workforce Skill Intelligence (Problem 1)** and **Strategic Workforce Planning (Problem 4)** for Hindustan Petroleum Corporation Limited (HPCL).

## Core Capabilities

1. **Strategic Planning Overview (Make vs. Buy & Early-Warning Forecasting)**
   - Simulates multi-quarter demand vs. internal supply across HPCL expansion scenarios (*Visakh Green Hydrogen Hub*, *Retail Forecourt EV & Biofuel Network*, *Visakh Refinery Digital Twin*, *Mundra–Delhi Pipeline SCADA*).
   - Interactive **Internal Mobility Cap** and **Max Reskill Horizon** controls with live cost-avoidance (`₹ Lakhs`) and lead-time savings calculations.
   - Skill Gap Matrix highlighting net skill shortages before they impact operations.

2. **Internal Talent Matcher**
   - Ranks internal officers per role using direct proficiency + **Skill Adjacency Graph** transferability inference + mobility/relocation constraints.
   - Supports one-click **HR Shortlisting** with real-time re-simulation.

3. **Workforce Skill Graph (6 Connected HR Data Sources)**
   - Fuses **Recruitment**, **Deployment**, **Learning**, **Performance**, **Career Movement**, and **Employee Services** into unified 360° officer skill profiles.

4. **Reskilling & L&D Cohorts + Business Requirement Builder**
   - Synthesizes targeted upskilling cohorts tied directly to verified business gaps with ROI metrics and one-click enrollment.
   - Allows Business Unit leaders to submit custom expansion requirements and immediately forecast workforce readiness.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Lucide Icons (`client/`)
- **Backend:** Node.js, Express REST API + Skill Matching & Forecasting Engine (`server/`)

## Running Locally

```bash
# Install dependencies (first time)
npm install
npm --prefix server install
npm --prefix client install

# Start both API (port 4000) and Web UI (port 5173)
npm run dev
```
