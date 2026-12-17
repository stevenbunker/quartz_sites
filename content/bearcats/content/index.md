---
world: Greywatch
campaign: Ghosts of Saltmarsh redux
publish: true
---
# The World of 'Ghosts of Saltmarsh redux'
## Background
We've been sent by the crown, [[King Kimbertos Skotti]] to investigate [[Saltmarsh]]. 
There's a power vacuum in the South, and the major factions are the [[Traditionalist]] and the [[Loyalist]]. The official story towards the loyalists is that we're consultants, the traditionalists will not want to hear that we've been sent by the king.
## Open Threads
```dataview
task
WHERE !completed
AND contains(string(file.folder), "ttrpg")
```
## Player Characters
```dataview
TABLE without ID
file.link as Name,
class,
description
WHERE type = "PC"
AND contains(string(file.folder), "ttrpg")
```
## Sessions
```dataview
TABLE
summary as Summary,
location
WHERE type = "session"
AND contains(string(file.folder), "ttrpg")
```
## Factions
```dataview
TABLE
leader as Leader,
description as Description
WHERE type = "faction"
AND contains(string(file.folder), "ttrpg")
```
## NPCs
```dataview
TABLE
location as Location,
description as Description
WHERE type = "NPC"
AND contains(string(file.folder), "ttrpg")
```
