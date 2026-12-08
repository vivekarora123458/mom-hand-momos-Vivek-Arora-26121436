MOM HAND MOMOS - WEBSITE FILES
=============================

FOLDER STRUCTURE
----------------
mom-hand-momos/
    index.html          home page (mandatory filename for GitHub Pages)
    style.css           the one external stylesheet
    script.js           the one script file, loaded at the bottom of the body
    README.txt          this file

The site is text only - there are no image files to upload.

WHAT TO REPLACE BEFORE YOU SUBMIT
---------------------------------
1. [TO_REPLACE_EMAIL]  in index.html, the contact form's action attribute.
   The address and phone number are already filled in.

HOW THE CONTACT FORM WORKS
--------------------------
The form uses a mailto action, so pressing "Send order" opens the visitor's
own email app with the message already written. Replace [TO_REPLACE_EMAIL]
with the shop's real email address and it works straight away.

If you would rather have the messages land in a Google Sheet, create a Google
Form, then change the form's action to the Google Form's "formResponse" URL
and keep the input name values the same as the Google Form's question names.

HOW TO PUT THIS ON GITHUB PAGES
-------------------------------
1. Go to github.com and sign in.
2. Press the "+" button in the top right, then "New repository".
3. Name the repository (for example mom-hand-momos), keep it Public,
   then press "Create repository".
4. On the empty repository page press "uploading an existing file".
5. Drag index.html, style.css, script.js and README.txt into the box,
   then press "Commit changes".
6. Go to Settings, then Pages in the left menu.
7. Under "Branch" choose main and the root folder, then press "Save".
8. Wait a minute. The live link appears at the top of the Pages page,
   something like https://your-username.github.io/mom-hand-momos/

TESTING CHECKLIST
-----------------
- Every nav link scrolls to its section.
- The menu filter buttons show All, Veg and Non-veg correctly.
- The back to top button appears after scrolling and works.
- The contact form opens an email with the details filled in.
- The Google Maps link opens the shop's location.
- The page looks right at 360px, 768px and 1200px widths.
- Nothing scrolls sideways.
- The live link opens in a private window with no sign-in.

IF YOU SEE "404 - File not found"
- index.html must be at the TOP of the repo, not inside a folder.
- Do not upload the .zip itself - unzip it and upload the 4 files.
- Settings -> Pages: Deploy from a branch, main, / (root), Save.
- If the repo is NOT named <username>.github.io, the site address is
  https://<username>.github.io/<repo-name>/
- Wait 1-2 minutes and refresh.
