SAFFRON & STEAM — WEBSITE DEMO
================================

This is a static, mobile-friendly sample café website. It is a demonstration project, not a real café listing. The menu, prices, name and copy are sample content.

FILES
-----
index.html  Website structure and content
style.css   Layout, colours, responsive/mobile design
script.js   Menu filters, mobile navigation and demo enquiry form

PREVIEW ON YOUR PHONE
---------------------
1. Extract this ZIP into a folder named cafe-demo-site.
2. Open index.html in a browser or use a local HTML preview app.
   Some Android file managers may not preview HTML. In that case, publish
   the files to a free Pages host using the instructions below.

PUBLISH USING GITHUB + CLOUDFLARE PAGES
---------------------------------------
1. Sign in to GitHub and create a NEW repository named cafe-demo-site.
2. Keep the repository public or private; Cloudflare Pages supports both.
3. In the repository, choose Add file > Upload files.
4. Upload index.html, style.css and script.js from the extracted folder.
   Upload the three files themselves, not the ZIP. Keep them at the root.
5. Commit the files to the main branch.
6. Sign in to Cloudflare and open Workers & Pages.
7. Create application > Pages > Import an existing Git repository.
8. Connect GitHub, choose cafe-demo-site, then Begin setup.
9. Use these settings for this plain HTML project:
      Production branch: main
      Framework preset: None
      Build command: exit 0
      Build output directory: /
10. Choose Save and Deploy. Cloudflare will provide a *.pages.dev URL.
11. Open that URL on another phone to test the public website.

IMPORTANT CLOUDFLARE NOTE
------------------------
Choose Git integration if you want automatic deployment whenever you update
and commit files in GitHub. Cloudflare currently says a Git-integrated Pages
project cannot later be switched to Direct Upload. If you choose Direct Upload,
you would need a new project to use Git integration later.

CUSTOM DOMAIN (OPTIONAL; DO NOT BUY ONE FOR THIS DEMO)
-----------------------------------------------------
After the Pages site is deployed, open the project > Custom domains > Set up
a custom domain. Follow the DNS/nameserver instructions shown by Cloudflare.
Do not copy random IP addresses or DNS values from examples. Use the exact
values shown for your project and domain provider.

BEFORE USING FOR A REAL BUSINESS
--------------------------------
- Replace the sample name, menu, prices, text, address and opening hours.
- Replace sample emoji art with customer-approved photos if available.
- In script.js, set WHATSAPP_NUMBER to the owner's country code + number,
  digits only (for example: 919876543210). Do not leave the sample blank.
- Test the enquiry form, all links, phone layout and spelling.
- Get the owner's approval for all content and confirm who owns the domain.
- Do not put customer passwords, payment credentials or private data in code.

This static demo does not include a database, online payment processing,
customer accounts or an order-management backend.
