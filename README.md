# Aikyer Bandhan Jagaddhatri Puja website (Next.js)

## Run
Install Node.js (LTS, 20.9 or newer), open a terminal in this folder:

    npm install
    npm run dev        # open http://localhost:3000

## Publish
    npm run build      # upload the "out" folder to Netlify or any host (domain root)

## Where to change things
| Want to change | File |
|---|---|
| Text, address, members, years, gallery, ALL images | data/site.js |
| About photo | components/Sections.js |
| Colours, fonts, animations, layout | app/globals.css |
| Menu names | components/Navbar.js |
| Section order | app/page.js |

## Add or change an image
1. Put the file in `public/images/`, e.g. `public/images/maa.jpg`
2. In `data/site.js` set `image: "/images/maa.jpg"`
3. Save. The page updates by itself.

Logo instead of a photo: set `imageFit: "contain"`. Picture on the right: `imageSide: "right"`.
Keep photos under about 500 KB so the site loads fast.

## Quick guide (all in data/site.js unless noted)
- Top logo: save as public/images/logo.png, set `export const logo = "/images/logo.png"`
- Member photo: save as public/images/members/member1.jpg, set `photo: "/images/members/member1.jpg"`
- Member name or post: edit `name` / `role` in `members`
- Gallery photo: save in public/images/gallery/, then e.g. `g("অঞ্জলি", "পুজো", "/images/gallery/anjali.jpg")`
- Facebook / Instagram: replace `"#"` in `social`
- Counts (years, members): `stats`
- Fonts: app/layout.js (loading) and `--font-body` in app/globals.css
