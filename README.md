# My Journeys — Travel Plans Website

A pure, production-ready static website designed for hosting personal travel plans. It uses zero frameworks, no build step, and no server. It runs purely on HTML, CSS, and JavaScript, meaning it works instantly offline and is ready for GitHub Pages out of the box.

## 5-Step Setup Instructions

1. **Clone or Download:** Get this folder to your local machine (or create a new GitHub repository and upload these files).
2. **Add Plan Files:** Ensure you have your HTML plan fragments in the `plans/` directory (e.g., `plans/spiti-valley.html`).
3. **Update Manifest:** Open `assets/main.js` and edit the `PLANS` array to match the files you've added.
4. **Push to GitHub:** Commit all files and push them to your repository's `main` branch.
5. **Enable GitHub Pages:** Go to your repository Settings > Pages. Set the source to the `main` branch and root `/` directory. Save, and your site is live within 60 seconds!

## How to Add a New Trip

To add a new trip, you simply need to generate a travel plan HTML fragment (with the same structure as `spiti-valley.html`, including the inline `<style>`, tab buttons, tab panels, and `<script>` at the bottom) and save it as `plans/your-destination.html` using a kebab-case filename. Once the file is saved, open `assets/main.js` and insert a new object into the `PLANS` array. Make sure the object's `id` matches your new filename exactly, and fill in the `title`, `region`, `description`, `tags`, `duration`, `icon`, and `added` date. Finally, commit and push your changes—the new trip will automatically appear on your landing page and be fully viewable.
