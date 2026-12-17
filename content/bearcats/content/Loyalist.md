---
type: faction
world: Greywatch
campaign: Ghosts of Saltmarsh redux
description: Loyal to the crown
publish: true
leader: "[[Eleandor Fireborn]]"
---
# `=this.file.name`
Loyal to [[King Kimbertos Skotti]]
Lead by [[Eleandor Fireborn]]

## Members
```dataview
TABLE
description,
location
WHERE type = "NPC"
AND faction = this.file.name
```
