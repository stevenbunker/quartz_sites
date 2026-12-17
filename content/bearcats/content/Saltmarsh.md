---
type: location
world: Greywatch
campaign: Ghosts of Saltmarsh redux
description: a backwater shithnole
publish: true
---
# `=this.file.name`
## People in `=this.file.name`
```dataview
TABLE
description,
faction
WHERE type = "NPC"
AND location = this.file.name
```

