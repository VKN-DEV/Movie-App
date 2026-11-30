# 🎬 The Movie WebApp

A modern, responsive movie discovery web application built with **React**, **TypeScript**, **Tailwind CSS**, and the **TMDB API**.

## ✨ Key Features & UI Structure

- **Header & Debounced Search:** Features custom branding and a real-time search bar powered by a 500ms `setTimeout` debounce and `useEffect` cleanup to prevent excessive API calls while typing.
- **Featured Hero Banner:** Showcases a spotlight movie (e.g., *Inception*) layered beneath dual linear-gradient overlays, complete with plot overview, rating, release year, genre tags, and **Play Now** / **More Info** action buttons.
- **Responsive Popular Movies Grid:** Dynamically fetches and displays the top 20 trending films from TMDB's `/discover/movie` endpoint in an adaptive layout that scales from 2 columns on mobile up to 5 columns on desktop.
- **Interactive Movie Cards:** Displays poster artwork with smooth hover zoom effects (`scale-110`), 1-decimal star ratings, release dates, line-clamped titles, and an automatic SVG fallback placeholder when poster paths are missing.
- **On-Demand YouTube Trailer Modal:** Clicking any movie card queries TMDB's `/movie/{id}/videos` endpoint (prioritizing official YouTube trailers over teasers) and plays the video inside an accessible `react-modal` overlay powered by `react-youtube`, complete with loading and unavailable-trailer fallback states.
- **Live Search & Empty States:** Queries TMDB's `/search/movie` endpoint on input and renders a custom "No movies found" graphic tailored to the user's search term when zero matches are returned.
