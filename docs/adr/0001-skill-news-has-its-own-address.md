# 0001: Skill News is at skill-news.flisk.si

Status: accepted, 2026-12-29

## Context

Skill News used skills.flisk.si, on GitHub Pages. Flisk now has one catalog for each kind of thing, and the catalog of skills, [awesome-claude-skills](https://github.com/flisk-sh/awesome-claude-skills/blob/main/docs/adr/0001-one-repository-for-each-catalog.md), needs that address. Skill News is about what is new, not about all skills.

## Decision

1. Skill News moves to **skill-news.flisk.si**, the name of its repository.
2. It is a Cloudflare Worker with only static files, like mcps.flisk.si. The deploy makes the DNS record, so nobody edits DNS by hand.
3. The feed stays where it is, on raw.githubusercontent.com, so no reader has to subscribe again.
4. `docs/CNAME` stays until the skills catalog takes skills.flisk.si over, so the old address keeps working until then.

## Alternatives

- **skills.flisk.si/news.** One address less, but two repositories would then share one site.
- **Stay on GitHub Pages with a new address.** It needs a DNS record and a repository setting, both by hand.

## Consequences

- A link to skills.flisk.si will open the catalog of skills. The catalog links to Skill News.
- The first deploy waits for its Cloudflare token, which flisk-sh/secrets gives within three hours.
