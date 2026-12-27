# Handoff: GitHub profile README

This repo is the GitHub profile README for github.com/Aperturesurvivor. GitHub shows `README.md` at the top of the profile page.

## Purpose

The profile is aimed at hiring managers for AI roles (implementation, automation, agent engineering, applied research). It should show the strongest verifiable AI work within about ten seconds of reading.

## Rules for editing

- Every change is its own small PR. Update this file in the same PR.
- Public repo: no personal details beyond the name, the Coeur d'Alene area, the portfolio site and its contact page.
- Only claim what a linked repo or live page shows. No customer, user or revenue numbers. No model benchmark scores unless they have been independently re-verified.
- Do not link private repos (for example, Dripstone's code is private, so link the live site and the write-up instead).
- Check every link and the rendering at phone and desktop widths before merging.

## Nov 30, 2026

- README rewritten around a one-line pitch, what roles he is open to, then Shipped, AI research, Tools for working with agents, and stack.
- Left out Mastbound (its content is personal to a job-search profile) and Murphy's CountDown (not an AI project).
- Removed the old link to a Universe Screen article on the portfolio site, which no longer loads.
- Sources used for claims: each linked repo's README, playdripstone.com, the project pages on josiahwilson.me, and the App Store links listed on those pages.

## Dec 6, 2026

- Added Vector and CraftStack AI to Shipped, to match the Dec 3 resume. Vector's repo is private, so it has no link. Claims checked against each repo's README and ops log and the live CraftStack site.
- Left out Idaho Bid Brief (not an AI project) and AIRFRAME (its repo is private and the game is still in progress).
- Dec 8: checked again. The resume files are unchanged since Dec 3 and main has not moved, so this update still matches.

## Dec 27, 2026

- Vector's repo (kerbal-manager) is now public with an MIT alpha release, so its entry links the repo and its download page, and it joins the suggested pins in place of Open Learning Atlas.
- Added Orphanware Recovery, matching the Dec 11 resume and its project page. Claims kept to the process, with no test counts.
- Contact now links the portfolio site's contact section. contact@josiahwilson.me was never confirmed to receive mail, and the site lists a different address.
- Portfolio link now points to the site's projects page, after the site redesign.
- Added the public Starship flight tracker and Lake Coeur d'Alene sailing repos to the "Also on GitHub" line, and three.js to the tools line.
- Still left out: Mastbound (public now, still personal for this profile), GPTripping (wrong fit for a job-search profile), Arboris/greensearch (README names another owner's repo), Tiny World (no README), and private repos (Local Bot, Idaho Bid Brief, AIRFRAME).
- CraftStack AI's entry now claims only what its write-up says, since its repo and ops log are private. Erinyes now says the agents score cases against written rules and file only the strongest as tips, matching its write-up, and links the write-up.
- Suggested pins: kerbal-manager, neural-firmware-arithmetic, open-latent-interfaces, tiered-kv-cache-research, universe-screen, costclaw-telemetry.

## Dec 27, 2026 (later): visual round

- The H1 is now an SVG banner (`assets/banner-*.svg`, light and dark through `<picture>`). It is static apart from a CSS loop that lights up Direct, Build, Verify and Ship in turn, and it stops for readers who ask for reduced motion. To change its words, edit `scripts/build-banner.mjs` and run `node scripts/build-banner.mjs`.
- A "Latest commits" card (`assets/activity-*.svg`) sits above "What I work with". It lists the newest commit on each public repo in `scripts/featured.json`, newest first, five at most, with each commit's date (Pacific time) and subject. Subjects that mention hostnames, secrets, tokens, "private" and the like, or reverts and WIP commits, are skipped in favour of the next older commit.
- `.github/workflows/activity.yml` rebuilds the card daily and on demand. It clones only the public repos in `featured.json`, without file contents, so it needs no API token and no third-party service. It commits the two SVGs only when they change. The job's only permission is `contents: write`, and checkout is pinned to a commit.
- How it fails: a repo that can't be cloned is skipped with a warning. If fewer than three repos can be read, the job stops before writing, so the last good card stays up, and GitHub emails a failure notice. If `main` moves during a run, the push is rebased once and retried. GitHub turns off scheduled workflows in a repo with no activity for 60 days. Run it again from the Actions tab.
- The card shows real commit subjects from public repos. A careless commit message in a featured repo will show on the profile, so remove a repo from `featured.json` if its history is not meant for the profile.
- Each Shipped entry is one list line, so an entry can be reworded, moved or removed without touching the layout.

## Things only the owner can change (GitHub settings, not this repo)

Bio, avatar, pinned repositories, status, social links and the other profile fields. The suggested bio and pin order from this refresh were sent to him in chat.

## Not confirmed

- Vector's download has not been tested on a second Mac (its own README lists this as pending).

## Ideas not done

- Light/dark screenshots (using `<picture>` with `prefers-color-scheme`) for Dripstone or Universe Screen, if they can be shown without personal data.
- A link to a public Dripstone code sample, if part of that repo is ever made public.
