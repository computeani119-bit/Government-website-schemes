# 🇮🇳 SETU — Government Scheme Eligibility Platform

<div align="center">

### 🟧 एक कदम अधिकारों की ओर • One Bridge to Your Benefits 🟩

**A citizen-first platform that helps people discover government schemes they may be eligible for.**

[🚀 Live Demo](https://government-website-schemes-96es-dihp4uooq.vercel.app)

&nbsp;&nbsp;•&nbsp;&nbsp;

[💻 GitHub Repository](https://github.com/computeani119-bit/Government-website-schemes)

</div>

---

## 🇮🇳 What is SETU?

**SETU** is a citizen-focused web platform designed to make discovering Indian government schemes easier, faster, and more understandable.

India has hundreds of government welfare and support schemes covering areas such as:

- 🎓 Education
- 🌾 Agriculture
- 💼 Employment
- 🏠 Housing
- 💰 Financial assistance
- ♿ Disability support
- 👩 Women & child welfare
- 🧑‍🌾 Rural development
- 🏦 Social security

However, many citizens do not know:

> **"Which government schemes am I eligible for?"**

SETU aims to solve this problem by creating a simple eligibility-checking experience.

Instead of searching through multiple government portals and trying to understand complicated eligibility requirements, a citizen can provide basic information once and receive a personalized scheme eligibility result.

---

# 🎯 Our Purpose

The primary purpose of SETU is:

> **To bridge the gap between citizens and the government schemes they may already be entitled to.**

The platform is designed around a simple principle:

### 🇮🇳 Government benefits should be easier to discover.

A person should not need to understand complicated government portals, eligibility documents, or scheme terminology just to find out whether they may qualify for support.

SETU attempts to simplify that first step.

---

# ✨ Key Features

## 1. 🧑 Citizen Eligibility Form

Users provide basic information such as:

- Age
- Gender
- State / Union Territory
- Rural / Urban residence
- Social category
- Annual family income
- Occupation
- Disability status
- BPL / ration-card status
- Available documents

The information is then used by the eligibility engine to evaluate available schemes.

---

## 2. ⚖️ Scheme Eligibility Matching

SETU evaluates a user's profile against scheme eligibility rules.

Each scheme can be classified as:

### 🟢 Eligible

The citizen satisfies the required eligibility conditions.

### 🟡 Missing Document

The citizen appears eligible but is missing one or more required documents.

### 🔴 Not Eligible

One or more mandatory eligibility conditions are not satisfied.

This makes the result more useful than simply displaying a list of schemes.

---

## 3. 📄 Document Awareness

SETU doesn't only ask:

> "Are you eligible?"

It also tries to answer:

> **"What am I missing?"**

The platform checks documents such as:

- Aadhaar Card
- Income Certificate
- Caste Certificate
- Ration / BPL Card
- Bank Account
- Land Records
- Disability Certificate
- Domicile Certificate
- Marksheet
- Voter ID

This helps citizens understand what they may need before applying.

---

## 4. 🤖 AI-Powered Help Chat

SETU includes a help-chat interface designed to assist users while filling out the eligibility form.

Users can ask questions about the form and receive assistance without leaving the page.

The backend proxies requests to the Anthropic API so that the API key does not have to be exposed in browser-side JavaScript.

---

## 5. 🏛️ Government Data Integration

The backend can fetch scheme-related datasets from:

**data.gov.in**

This allows the platform to work with government open-data resources rather than relying entirely on manually entered scheme information.

The backend maps incoming dataset records into a common scheme structure that the frontend can display.

---

## 6. 🇮🇳 Indian-Inspired Design

The visual identity of SETU is inspired by India's national colours:

🟧 **Saffron** — courage and strength  
⬜ **White** — peace and truth  
🟩 **Green** — growth and prosperity  
🔵 **Navy Blue** — inspired by the Ashoka Chakra

The goal is to create a design that feels connected to a public-service platform while remaining modern and approachable.

---

# 🧭 How SETU Works

```text
                 🇮🇳 CITIZEN
                     │
                     ▼
          ┌─────────────────────┐
          │   Basic Information │
          │ Age • State • etc.  │
          └──────────┬──────────┘
                     │
                     ▼
          ┌─────────────────────┐
          │ Economic Profile    │
          │ Income • Occupation │
          └──────────┬──────────┘
                     │
                     ▼
          ┌─────────────────────┐
          │ Documents           │
          │ Aadhaar • Certificate│
          └──────────┬──────────┘
                     │
                     ▼
          ┌─────────────────────┐
          │ Eligibility Engine  │
          └──────────┬──────────┘
                     │
             ┌───────┼────────┐
             ▼       ▼        ▼
          🟢       🟡       🔴
        Eligible  Missing   Not Eligible
                  Document
## 🛠️ Tech Stack

### 🎨 Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling, layout & responsive design |
| JavaScript (ES6+) | Form logic, eligibility engine & UI interactions |
| LocalStorage | Saving user's selected language |

### ⚙️ Backend

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API server |
| CORS | Frontend-backend communication |
| dotenv | Environment variable management |

### 🤖 AI & Data

| Technology | Purpose |
|---|---|
| Anthropic API | AI-powered help chatbot |
| data.gov.in API | Government scheme data |

### ☁️ Deployment

| Platform | Used For |
|---|---|
| Vercel | Frontend deployment |
| Render | Backend deployment |
| GitHub | Source code & version control |
## 🚀 Live Deployment

### 🌐 Frontend — Vercel

[![Live Website](https://img.shields.io/badge/Live%20Website-Visit%20SETU-orange?style=for-the-badge)](https://government-website-schemes-96es-dihp4uooq.vercel.app)

👉 **Live Website:**  
https://government-website-schemes-96es-dihp4uooq.vercel.app


### ⚙️ Backend — Render

[![Backend](https://img.shields.io/badge/Backend-Live-success?style=for-the-badge)](https://setu-backend-0sc6.onrender.com)

👉 **Backend API:**  
https://setu-backend-0sc6.onrender.com

👉 **Health Check:**  
https://setu-backend-0sc6.onrender.com/api/health
