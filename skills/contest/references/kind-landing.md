# Host notes: `--landing`

For a representative or landing page, where the prize is a stranger's first three seconds: visual
quality, motion and creativity are judged hardest, and utility is the floor. **A working tool is not
a landing page.** On a five-tool page this preset pushed five of six variants into showing everything
at once, and the owner chose the calmest. For a tool surface use the standard brief, or say in the
brief that each task gets its own view.

`--landing` sets, under any option the call names explicitly:

- the UI roster (`claude:claude-sonnet-5-5@max,claude:claude-opus-5-5@xhigh`), 3 variants each, a
  90 min ceiling. Graphics-heavy variants took 46 to 66 min and reported $19 to $36 a seat;
- `--review owner`: the seats are told the owner reviews every variant in a browser, blind. There is
  no judge panel by default; the host's visual pass (step 6) and the owner decide;
- `landing-bar.md` appended to the brief: visually dominant, nested layers, custom illustration.

What made landing contests land:

- **When a current page exists, stage it**: screenshots of its states at 1600x900 plus its source
  under `data/current-landing/`, with its known faults named in the brief. A seat that can see what
  it has to beat builds a recognisable successor.
- **The successor slot.** One variant per seat may be fixed as the direct successor (keep the
  concepts, upgrade every one) when the owner's complaint names a fault in the page, such as
  legibility, and not its look. In that case recommend the successor first, and say which free
  variant's ideas could be fused into it. Otherwise fix no shape at all.
- **Name the sizes.** The bar assumes 1280x800 to 2560x1440 unless the brief names others. For a
  phone-first page, name the phone sizes and shoot those.
- **Give the honesty rule for imagery**: only real screenshots may be presented as real, and
  designed key art is labelled as stylised. Warn that a `file://` image cannot become a WebGL
  texture.
- **The visual pass**: open each item through its accessible button (`role:button=...` in a drive
  file), because a text click lands on captions and external links. Shoot the intro at about 0.7,
  1.8 and 3.2 s, the settled overview (about 7 s: count-up figures are wrong before that), an opened
  live item and an opened in-progress item, at 1920x1080, 1280x800 and 390x844. The 390 px frame has
  decided contests: four of six variants once scaled the whole canvas down to 2-3 px text.
- **Present successors by component**, not only by total. The owner of the first one took one seat's
  component design and the other seat's sizing and header.
