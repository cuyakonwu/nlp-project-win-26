# Project Blog 2: Progress, Challenges, and UI Development

## Overview
Building upon the realignment outlined in Blog 1, this week we focused heavily on addressing mentor feedback and transitioning our theoretical "Probability Slider" from a concept into a functional, interactive prototype. The goal was to move away from a strictly engineering-focused pipeline and toward a platform that allows us to evaluate our core research question: *How do LLMs change their narrative tone, urgency, and journalistic framing when generating news about an unresolved event at varying levels of market confidence?*

## What Went Well
1. **Clarification of Research Goals:** The mentor feedback correctly identified that our initial proposal leaned too heavily into data engineering. We successfully pivoted the project to focus on the *LLM's generative capability* when bounded by financial consensus data.
2. **Interactive UI Prototyping:** We moved past static mockups and successfully generated a functional, local React application. This website serves as the testing ground for our "News from the Future" concept.
3. **Establishing the "Probability Slider":** We implemented the foundational logic for the slider. This allows us to visually and textually demonstrate how a news article about an event (like a SpaceX launch or an election result) reads when the prediction market (e.g., Kalshi or Polymarket) prices the outcome at 20% versus 80%.

## Challenges Faced
1. **Shifting from Engineering to Research Evaluation:** While the UI is a crucial tool, ensuring it serves the research evaluation (rather than just being a cool web dev project) required careful planning. We are currently finalizing the specific quantitative metrics (Writing Quality, Plausibility, Hallucination Rate) that our "LLM-as-a-judge" will use to score the generated articles at different probability thresholds.
2. **Simulating Live Market Data:** Integrating live, volatile API data initially proved complex for a localized test environment. To maintain stability during this development phase, we pivoted to using structured, simulated prediction market data. This allows us to control the inputs precisely for our baseline tests before introducing live API data.
3. **Prompt Engineering for Tone Adjustments:** Getting the LLM to write in a strictly journalistic style (AP/Reuters) while appropriately weighing the "market confidence" parameter requires highly nuanced prompt engineering. We noticed early iterations sometimes resulted in overly speculative language rather than grounded reporting.

## Next Steps
1. **Implement the Web Framework (In Progress):** We are finalizing the local React (Vite) deployment of the news site dashboard, complete with the functional Probability Slider and simulated market data.
2. **Refine Generative Prompts:** We will dedicate time next week to refining the LLM prompts to ensure the generated articles strictly adhere to professional journalistic standards, even when dealing with unresolved, low-probability events.
3. **Begin Formal Evaluation:** With the UI functional and prompts refined, we will begin running batches of synthetic articles through our LLM-as-a-judge framework to gather data for our final analysis.

---
*Attached below are screenshots/recordings of our new functional Vite React platform simulating a live news dashboard.*
