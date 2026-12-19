# Toggle

A toggle switches a setting on or off and applies it immediately: 36 × 20 track, 16px white knob, `bg-brand-solid` when on, `bg-quaternary` when off.

## Rules

- **Only for immediate effect.** If the change waits for a Save button, use a checkbox.
- Label on the left (`label`, `text-primary`), optional description below it in `text-tertiary`, switch right-aligned. Settings rows are 56px tall with `border-tertiary` between them.
- The label names the setting, not the state: "Email alerts", not "Turn on email alerts". Don't add On/Off text beside the switch.
- If saving can fail, show the switch in its new state, then revert it with an inline error if the save fails.
- Disabled: 50% opacity with the reason in the description.
- Motion: knob slides 150ms ease-in-out, track color 100ms.

## Code

`ToggleControl` (`Checked`, `Disabled`) for settings; `ModeSwitch` for the light and dark mode switch. The element is a `button` with `role="switch"` and `aria-checked`, labelled by the setting's title.
