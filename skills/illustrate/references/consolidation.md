# After the owner decides

## A final pick

1. Delete the losing variant files and the switcher, and render the winner directly. The
   round was committed on the prototype branch, so the losers stay in its history.
2. Keep the winner's extractable sub-components where the project keeps shared components.
3. Cap the art at the width of the slot it replaces, unless the owner saw and wanted the
   wider version.
4. Run the gates again, including tests that read tour anchors, analytics attributes and
   test ids. Capture once more.
5. Merge the branch with the project's merge convention. Never push unless asked.

## Parts of two variants

This is a new spec, not a merge of files. Go back to Phase 4 with it, build one variant, and
take it through Phase 7 again.

## All of them rejected

A rejected round is a result. Before touching anything:

1. Write down the owner's words, verbatim, with the date and the version of this skill.
2. Compare them with the flags. If the instrument passed what the owner rejected, name the
   property it does not measure.
3. Keep the run folder. Its `report.json` is the only calibration data for the SPARSE and
   TEXT-THIN limits, which were set from accepted art alone.
4. Remove the switcher and the variant files, or leave the branch unmerged. Current stays.
5. Do not start another round without a changed brief. Say what will be different.

## Record it

If the project has an overlay, add one line per section to its run log: date, variants by
name, the pick, and the owner's reason. Otherwise put it in the response.

## Removing the worktree

A recursive or forced worktree removal follows links. If a skill, `node_modules` or anything
else was linked into the worktree (a symlink, or a junction on Windows), the removal empties
the linked source. Remove the link itself first, never with a recursive flag, confirm that
the source still exists, then remove the worktree, without `--force` if you can. Check that
nothing you want to keep is inside it.
