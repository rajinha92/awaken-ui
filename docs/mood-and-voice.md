# Mood & voice

## The feeling

You are alone in the dark, and a cold blue window opens in the air in front of you. It speaks only to you. It is precise, a little ominous, and it keeps score.

Everything in Awaken UI serves that moment:

| Quality | What it means in the UI |
| --- | --- |
| **Abyssal** | Near-black navy backgrounds (`void-950`), never flat grey. Depth comes from light, not from lighter surfaces. |
| **Cold light** | The primary voice is electric blue (`system-500`) that *glows*. Light is the elevation system: the more important, the brighter it burns. |
| **Machine-precise** | Hard edges, chamfered corners, tabular numbers, uppercase tracked labels, `[BRACKETED]` titles. No rounded friendly cards. |
| **Power has a color** | Violet `umbra` is the dark, rare, premium power. Gold is reward and legend. Red is a gate breaking — danger that is about to happen. |
| **Ritual** | Big moments (level-up, rank-up, rewards) get ceremony: slow summon, rising gold type, a flash. Everything else stays fast and quiet. |
| **Earned scarcity** | Glow, gold and motion are scarce on purpose. One window per screen is fully awake (`level="focus"`); the rest stay dormant. |

### Mood board in words

- A frosted, translucent panel floating over a faint tactical grid.
- Corner brackets that catch the light like HUD reticles.
- A gauge with tick marks filling from deep navy to hot cyan.
- A violet aura slowly turning behind a portrait.
- A single gold word, letter-spaced wide, rising out of blur.
- Scanlines so faint you feel them more than see them.

## Color roles (in one breath)

`void` = the world · `ink` = text · `system` = the interface speaking · `mana` = magic resources · `umbra` = rare dark power · `gate` = danger · `status.heal / warn / gold` = outcomes · `rank.e → s` = rarity ladder.

## Voice

The interface is **the System**: terse, declarative, slightly formal, second person. It reports; it does not chat.

| Do | Don't |
| --- | --- |
| `[NOTIFICATION]` New objective received. | Hey there! 👋 You've got a new quest! |
| Daily quest: 2 of 4 objectives remaining. | You're almost there, keep going!! |
| Failing to complete this quest applies a **penalty**. | Oops, looks like you might miss this one. |
| Access denied. Rank B required. | Sorry, you can't do that right now. |
| Reward claimed: **+3 stat points**. | Awesome job, here are some points! |

Rules:

1. **Caps are the System speaking**: window titles of awake panels, alerts (`[WARNING]`) and log titles. Everything else — labels, buttons, tags, table headers, page titles — is sentence case.
2. **Numbers are facts**: always show the value and the max (`18,420 / 21,300`), in mono.
3. **Bold only the consequence**: the reward, the penalty, the rank. One bold phrase per message.
4. **No emoji, no exclamation marks.** Urgency comes from the red tone and `role="alert"`, not punctuation.
5. **Second person, present tense**: "You have reached level 87."
6. **Timers count down**, in `HH:MM:SS`.

## Iconography

- The **diamond** (a 45° square, `.aw-diamond`) is the system's mark: it prefixes every window title.
- Alert glyphs are text, not pictures: `!`, `!!`, `?`. They sit in a 1.5px outlined square.
- Rank is always the **octagon badge** (`<RankBadge>`), never a colored word alone.
- If you add an icon set, use thin (1.5px) outline icons with square caps, tinted with the current tone.
