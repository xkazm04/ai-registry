---
layer: application
type: application
subject: deterministic-simulation-authority
technique: snapshot-saves-that-survive-a-changing-game
stack: java
status: forged
verified_on: 2026-11-30
verified_against: java@17
---

# A factory game's saves cross thirteen format generations, content changes and player extensions

Source tree: the open-source factory and tower-defence game Mindustry at commit
`19a0f40d44514f4802a8b79770456e7e32e34da0` (the root of every path below). `java@17` is
witnessed by `build.gradle:197 "targetCompatibility = JavaVersion.VERSION_17"`. The game is
not deterministic in the replay sense; it is here because its saves have had to survive
thirteen container format generations
(`core/src/mindustry/io/SaveIO.java:23 "new Save12(), new Save13());"`), content added and retired across many releases, and
player extensions loaded and unloaded between sessions. That is the problem the technique
models. All anchors were re-opened on 2026-11-30. The source originates the technique and does
not authorise it: where the code and the technique differ, the technique stands.

## Length-prefixed regions and records

The save is a sequence of named regions, each written as a chunk
(`core/src/mindustry/io/SaveFileReader.java:109 "An integer of some length is written first, followed by the data."`),
starting with the content table (`core/src/mindustry/io/SaveVersion.java:83 "stream, this::writeContentHeader);"`).
The reader holds the prefix to account: a region that consumed a different number of bytes
than it declared is refused at that region, by name
(`core/src/mindustry/io/SaveFileReader.java:97 "read length mismatch. Expected: "`). That is
the technique's "consumed exactly the declared length" rule, and it came from here.

Per-building state is a nested chunk. When the block still has building code, the reader reads
it; when it does not, it steps over it by length:
`core/src/mindustry/io/SaveVersion.java:377 "skip the entity region, as the entity and its IO code are now gone"`.
Extension-owned custom data uses the same mechanism keyed by name
(`core/src/mindustry/io/SaveVersion.java:101 "public void readCustomChunks(DataInput stream) throws IOException{"`,
with the unknown case at `core/src/mindustry/io/SaveVersion.java:109 "skipChunk(stream);"`).

## Record revision under the file version

The container version picks one of thirteen readers, and an unknown one is refused as newer,
not as damaged: `core/src/mindustry/io/SaveIO.java:170 "Are you trying to load a save from a newer version?"`.
Under it, each building chunk opens with its own revision
(`core/src/mindustry/io/SaveVersion.java:266 "out.b(tile.build.version());"`), and the reader
hands that revision to the building's own reader
(`core/src/mindustry/io/SaveVersion.java:371 "tile.build.readAll(in, revision);"`).

## Content by name, remapped on load

The content table writes names, not ids
(`core/src/mindustry/io/SaveVersion.java:672 "stream.writeUTF(((MappableContent)c).name);"`).
On load each name is resolved against the running build, through an alias map for renamed
blocks: `core/src/mindustry/io/SaveVersion.java:640 "fallback.get(name, name)"`, the map itself
at `core/src/mindustry/io/SaveFileReader.java:10 "public static final ObjectMap<String, String> fallback = ObjectMap.of("`.
A position that resolved to nothing falls to a declared default:
`core/src/mindustry/core/ContentLoader.java:250 "default value is always ID 0"`.

The persisted enumeration of content kinds is frozen with retired slots kept:
`core/src/mindustry/ctype/ContentType.java:9 "Do not rearrange, ever!"`, with
`core/src/mindustry/ctype/ContentType.java:13 "mech_UNUSED,"` holding a dead ordinal.

## Readers generated from committed field lists

Entity serialisation is generated at build time. Fields are ordered by name
(`annotations/src/main/java/mindustry/annotations/entity/EntityIO.java:66 "fields.sortComparing(f -> f.name);"`),
and a changed field list produces a new committed revision snapshot:
`annotations/src/main/java/mindustry/annotations/entity/EntityIO.java:73 "add new revision if it doesn't match or there are no revisions"`.
The snapshots live under
`annotations/src/main/java/mindustry/annotations/entity/EntityProcess.java:421 "annotations/src/main/resources/revisions"`
(205 tracked files at this commit, counted with `git ls-files`). The writer uses the newest
(`annotations/src/main/java/mindustry/annotations/entity/EntityIO.java:93 "write uses most recent revision"`);
the reader has a branch per revision and reads and discards a removed field:
`annotations/src/main/java/mindustry/annotations/entity/EntityIO.java:114 "if the field doesn't exist, the result will be an empty string, it won't get assigned"`.
An unknown revision is an error naming the entity type
(`annotations/src/main/java/mindustry/annotations/entity/EntityIO.java:121 "Unknown revision '"`).

## Upward lessons taken

- **Clamp loaded values to today's content.** `core/src/mindustry/entities/comp/BuildingComp.java:221 "cap health by block health in case of nerfs"`.
  This became the technique's first decision rule.
- **Optional modules declare their presence.** `core/src/mindustry/entities/comp/BuildingComp.java:194 "so removing/adding them does not corrupt future saves"`:
  a bitmask says which optional sub-records follow, so adding a module to a block does not
  shift the stream.
- **Reserve the revision from the start.** The hand-written building base predates the
  generator and says so (`core/src/mindustry/entities/comp/BuildingComp.java:186 "this code is a legacy mess"`);
  its version was retrofitted into the high bit of the rotation byte
  (`core/src/mindustry/entities/comp/BuildingComp.java:190 "write.b(rotation | 0b10000000);"`).
  The technique's "naive format" entry comes from this.

## Old-build fixtures in CI

Six saves from five older builds (77, 85, 108, 114 and two from 152) are committed as test resources and loaded by the suite
(`tests/src/test/java/ApplicationTests.java:604 "void load77Save(){"`), and the pull request
workflow runs it (`.github/workflows/pr.yml:24 "run: ./gradlew tests:test --stacktrace --rerun"`).

## Deviations

**The fixtures check that the load did not crash, not what loaded.** The test says so itself:
`tests/src/test/java/ApplicationTests.java:608 "no validity checks currently"`; it asserts the
map's width and height. A load that resolved every building to the default would pass. The
technique's rule stands: assert the content that was in the save.

**The build stamp is written and almost never read.** Every save records it
(`core/src/mindustry/io/SaveVersion.java:132 "Version.build"`), but the one consumer found is a
migration that deletes campaign saves from a beta range
(`core/src/mindustry/game/Saves.java:55 "s.meta.build < 157 && s.meta.build > 146"`, then
`core/src/mindustry/game/Saves.java:57 "s.file.delete();"`). An unknown record revision fails
as a read error for a block, without the producing build in the message. The technique asks
for the stamp in the refusal, and for quarantine rather than deletion.

**The alias map covers one content kind.** `core/src/mindustry/io/SaveVersion.java:639 "fallback only for blocks"`.
A renamed item or unit falls to the default.

**Unknown content is replaced, not held.** A missing block becomes the kind's default and its
building chunk is skipped, so the next save writes the default. Read from the code above, not
measured: a player who removes an extension and saves once loses that content for good.

**Hedged: the name table and the ids can disagree after a removal.** This is an inference from
the code, unmeasured. Content takes its id from the list size at creation
(`core/src/mindustry/ctype/Content.java:21 "this.id = (short)Vars.content.getBy(getContentType()).size;"`),
the table is written by list position (line 672 above), and content can be removed from the
middle of that list (`core/src/mindustry/core/ContentLoader.java:273 "getBy(type).remove(content);"`).
The check that ids are dense exists
(`core/src/mindustry/core/ContentLoader.java:85 "check up ID mapping, make sure it's linear (debug only)"`)
but no caller of it was found in the tree. If removal happens before a save, later content
would be written under the wrong name. Whether any shipped path removes non-last content before
a save was not tested here.

## What this realization cannot show

- No old-build fixture was loaded for this write-up; the suite was read, not run.
- The skip-by-length path was read from code; no save with a retired block was loaded.
- The project has no seed-and-tape save, so the composition rule has no witness here.
