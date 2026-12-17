---
type: faction
world: Greywatch
campaign: Ghosts of Saltmarsh redux
description: Happier when the King left them alone
publish: true
leader: "[[Eda Oweland]]"
---
# `=this.file.name`
Want to leave things as they are, want to be left to their own devices.
Lead by [[Eda Oweland]]

## Members
```dataview
TABLE
description,
location
WHERE type = "NPC"
AND faction = this.file.name
```
