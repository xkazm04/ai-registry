---
layer: technique
type: technique
subject: device-first-hybrid-inference
technique: local-model-lifecycle
status: forged
laws: [unknown-is-not-a-value, gate-sees-target, creation-names-reaper]
shared_with: []
use_when: [showing whether an on-device model is ready, deciding when and how the local model download starts, later model tasks hang while another task holds the device model]
---

# Local model lifecycle

A cloud model is up or it is down, and the person never sees its installation.
A model on the device has a lifecycle the person lives through, and each phase
asks something different of them. Treating the local model as an implementation
detail - "call it, and fall back if it throws" - produces a product that is
mysteriously slow on one machine, silently cloud-bound on another and hung on a
third. This technique makes the model's state first-class product state.

## Four states, each with its own words

On-device runtimes report availability in roughly the same four states, and the
product renders each:

| State | What it means | What the person sees |
| --- | --- | --- |
| **unavailable** | this device or runtime cannot run the model (hardware, region, language, policy) | "This device can't run an on-device model." Device-only features say so; nothing offers a download. |
| **downloadable** | it can, but the model is not on disk | the size in plain units and an explicit "Download" action |
| **downloading** | a download is in progress | progress from the runtime, and the features honestly "not yet" |
| **available** | ready to create sessions | nothing, or a quiet "on-device model ready" |

Two refinements matter. **Unavailable has reasons**, and some resolve on their
own (a system still preparing, a setting the person can change) while others never
will (ineligible hardware). Surface the reason when the runtime gives one, and
keep a catch-all for reasons that do not exist yet. And **unknown is a fifth
state, not one of the four**: before the first probe returns, the model row says
"checking", never "unavailable" and never "ready"
([unknown-is-not-a-value](../../../../_laws.md#unknown-is-not-a-value)).

The state is shown while it matters - in the setting that governs AI, beside a
device-only feature that cannot run, during a download - and is otherwise quiet.
A permanent status pill for a ready model is noise.

## The download is offered, never assumed

Model weights are hundreds of megabytes to a few gigabytes. Starting that
download because a page called the API is a decision about the person's disk,
bandwidth and data plan, made without them. The rules:

- **Explicit action.** The download starts from a control the person pressed;
  runtimes commonly require a user gesture anyway, and the product should want it
  for its own reasons.
- **Size first.** The offer names what it costs in plain units, and, where it can
  tell, warns on a metered connection.
- **Progress from the runtime.** Show the runtime's download progress events,
  not a fake bar. When the runtime reports no progress, say "downloading" with no
  number rather than inventing one.
- **Resumable framing.** Closing the page does not lose the person's decision;
  the next visit shows "downloading" or "ready", read from a fresh probe. While
  the state is "downloading" and no progress events reach this surface, re-probe
  on a short interval so the row turns "ready" without a reload.
- **No download in the middle of a task.** Some runtimes start the download when
  a session is created on a "downloadable" device. A device-only task that meets
  any state other than "available" refuses with words and points at the offer;
  it never becomes the trigger of a multi-gigabyte transfer the person did not
  press for.

## Probe the capability you will use

"Is there a model" is the wrong question. Probe with the **same options the task
will use**: input modalities (text, image, audio), output language, the response
constraint. A device that runs text prompts may refuse image input, and a feature
that reads photographs and probed for text has gated on a proxy
([gate-sees-target](../../../../_laws.md#gate-sees-target)). Cache the probe
briefly, re-probe after a download completes and after any failure that suggests
the state moved.

The mirror failure hides in defaults. A hybrid layer that, left unset, asks the
device for text **and** image input on every session makes a text-only device
read as unavailable for a plain text task - "device only" then fails, and
"prefer the device" goes to the cloud without a word. Set the expected inputs
explicitly on every session, text alone for a text prompt and image only when the
prompt carries one, so the session asks for exactly what the probe checked.

## One session, owned and released

An on-device runtime commonly serves one model instance to the whole browser or
operating system, and a session holds real memory. Several features - or the same
feature in several tabs - that each create a session and leave it open will queue
behind each other, and the later tasks do not fail; they wait. A task that waits
forever is indistinguishable from a task that is thinking, which is the worst
failure a model surface can have.

- **Every session names its reaper** ([creation-names-reaper](../../../../_laws.md#creation-names-reaper)):
  created for a task, destroyed when the task ends or is abandoned, including on
  navigation and tab close.
- **Background work yields.** Tasks the person did not ask for right now -
  precomputing a summary in a background tab - do not hold the session, or run
  only in the focused surface. The failure is easy to miss in development, where
  one tab is open, and certain in use: a person with five articles open has five
  surfaces each starting their own automatic tasks, and the task they are
  actually looking at queues behind the four they are not.
- **Queue visibly.** When a task waits for the session, it says so ("waiting for
  the on-device model"), and a wait that exceeds a bound becomes a failure with
  words, not an eternal spinner.
- **Cancel releases.** A cancelled task aborts its call and frees the session at
  once.

## Decision rules

- **When the state is not yet known, render "checking".** Never default to a
  definite state.
- **When a device-only feature meets "downloadable", offer the download in place.**
  When it meets "unavailable", explain and stop.
- **When a feature needs a modality, probe that modality.**
- **When a model task waits beyond its bound, fail with words** and release.

## When not to use this

- **Models the product ships and supervises itself** (a bundled binary, a
  sidecar engine): acquisition, integrity and storage are the provisioning
  subject's mechanics; this technique only owns the states the person sees.
- **Cloud-only products.** There is no lifecycle to show.
