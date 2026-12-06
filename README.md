# Dove & Smile Studio

A responsive front-end portfolio demo for a fictional dental clinic. Explore the services, sample pricing and article cards, team profiles, and a contact-page interaction. The site uses HTML, CSS, and vanilla JavaScript with shared navigation and footer fragments.

## Run it locally

From the repository directory, run:

```sh
python3 -m http.server 8000
```

Then open [http://localhost:8000/](http://localhost:8000/). Use an HTTP server instead of opening `index.html` directly: the shared navigation and footer are loaded using `fetch()`. No build step or backend is required.

## Demo walkthrough

1. Open the home page and select **Explore Plans**.
2. Pick a **Preview inquiry** link.
3. Choose a sample topic and submit the preview. The page displays the chosen topic locally and sends nothing.
4. On a narrow screen, use the menu button to reach any page. Pressing Escape closes the menu when it is focused.

The site does not create accounts, store credentials, send inquiries, or book appointments. All clinic information on the site is illustrative.
