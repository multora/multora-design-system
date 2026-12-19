# Avatar

Avatars stand for people (round) and companies (rounded square): a photo when there is one, else initials, else an icon.

## Sizes

| Size | Use |
|---|---|
| 24px | Table rows, the sidebar user, stacks |
| 32px | Lists, menus, comments, page headers |
| 40px | The detail dialog header |

## Rules

- **Initials:** at 32px and 40px, two letters (first and last name) at 14px (`text-sm`); at 24px, one letter (the first name's) at 12px (`text-xs`), because two letters don't fit. Weight 600, `text-brand` on `bg-brand-secondary`. The "+4" count in a stack is also `text-xs`. All avatars use the same color: color doesn't identify a person.
- **No photo and no name** (an invited email): the `user` icon in `fg-tertiary` on `bg-tertiary`.
- **Companies and locations:** a `radius-md` square with the logo, or `building` on `bg-tertiary`.
- **Stacks:** up to 3 avatars overlapping by 6px with a 2px `bg-primary` ring, then a "+4" avatar in `bg-tertiary`, `text-secondary`.
- The avatar never carries status alone; status dots sit beside the name.
- Next to a name it is decorative (`aria-hidden`); alone (a stack) it has an `aria-label` listing the people.
