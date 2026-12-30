# Your website

## Preview it on your Mac
Double-click `Preview website.command` in the "2026 CV" folder. The site opens at http://localhost:4000. Close the Terminal window to stop it.

## Write a blog post
The blog is hidden while there are no posts. It appears in the menu and on the home page as soon as the `_posts` folder holds its first post, and hides again if you remove them all.

1. Copy `post-template.md` into the `_posts` folder.
2. Rename the copy to the date and a short English name: `2027-01-15-my-new-post.md`.
3. Change the title and description at the top, then write underneath. Use `lang: zh` for a Chinese post.
4. Refresh the preview. The post is already in the blog list.

## Change the words on the site
English is in `_data/en.yml` and Chinese is in `_data/zh.yml`. A change to one does not change the other. If a sentence contains a colon followed by a space, put quotation marks around the whole sentence. Your email and LinkedIn addresses are in `_config.yml`.

## Put it online for free (GitHub Pages)
1. Make a free account at github.com.
2. Create a new public repository named `YOURNAME.github.io`, using your GitHub username.
3. Choose "uploading an existing file" and drag in everything inside this `website` folder, but not the folder itself. Leave out `_site` and `.jekyll-cache` if you see them. Commit.
4. Open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`. Save.
5. After a minute or two the site is at https://YOURNAME.github.io.

Everything in a public repository can be read by anyone, so keep your resume PDFs out of this folder.

## Publish a post once the site is online
On GitHub, choose Add file, then Upload files, and drag in your whole `_posts` folder. The site updates itself in a minute or two.
