---
type: faction
world: Greywatch
campaign: Ghosts of Saltmarsh redux
description: Attacked Nedri's village. Not much is known
publish: true
---
# `=this.file.name`


## Members
```dataview
TABLE
description,
location
WHERE type = "NPC"
AND faction = this.file.name
```