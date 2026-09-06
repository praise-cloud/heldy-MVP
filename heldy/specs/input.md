# Input Component Spec

## Overview

Form inputs for text, selects, textareas, and date pickers. Dark theme with teal focus states.

## Base Input

- **Background:** `#111111` (bg-raised)
- **Border:** 1px solid `#222222`
- **Text:** `#FFFFFF`
- **Placeholder:** `#666666`
- **Padding:** 14px 16px
- **Border-radius:** 12px (`radius-md`)
- **Font:** 14px, weight 400
- **Height:** 48px (default), 40px (sm), 56px (lg)

### States

| State | Change |
|-------|--------|
| Default | Base styles |
| Hover | Border `#333333` |
| Focus | Border `#00D4AA`, `box-shadow: 0 0 0 3px rgba(0,212,170,0.15)` |
| Error | Border `#EF4444`, `box-shadow: 0 0 0 3px rgba(239,68,68,0.15)` |
| Disabled | Background `#0A0A0A`, opacity 0.5, cursor not-allowed |
| Read-only | Background `#0A0A0A`, no border change |

## Label

- **Position:** Above input (not floating)
- **Font:** 14px, weight 500, `#A0A0A0`
- **Margin-bottom:** 8px
- **Required:** Red asterisk `*` after label text, `aria-required="true"`

## Helper Text

- **Position:** Below input
- **Font:** 12px, weight 400, `#666666`
- **Margin-top:** 6px
- Replaced by error text when in error state

## Error State

- **Border:** `#EF4444`
- **Error text:** 12px, `#EF4444`, below input
- **Icon:** Exclamation circle, 16px, left of error text
- **Announce:** `aria-describedby` points to error message

## Text Input

### Layout

```
Label (optional)
┌─────────────────────────────┐
│  Placeholder or value       │
└─────────────────────────────┘
Helper text / Error text
```

### Variants

| Variant | Description |
|---------|-------------|
| Default | Single line text |
| With left icon | Icon 20px, 12px gap, padding-left adjusted |
| With right action | Button/icon on right (clear, toggle password) |
| With prefix/suffix | "₦" prefix or "/month" suffix |

## Select

- **Appearance:** Same as text input, with chevron icon on right
- **Dropdown:** Appears below, max-height 240px, scrollable
- **Dropdown bg:** `#1A1A1A`, border `#333333`, border-radius 12px
- **Option padding:** 12px 16px
- **Option hover:** `#222222` background
- **Option selected:** `#00D4AA` text, `rgba(0,212,170,0.1)` background
- **Keyboard:** Arrow keys navigate, Enter selects, Escape closes

### States

Same as text input, plus:
| State | Change |
|-------|--------|
| Open | Chevron rotates 180deg, dropdown visible |
| Selected | Value displayed, dropdown closed |

## Textarea

- **Min-height:** 120px
- **Resizable:** Vertical only
- **Font:** Same as text input
- **Line-height:** 1.6
- **Character count:** Optional, bottom-right, `#666666`

### States

Same as text input.

## Date Picker

- **Trigger:** Text input with calendar icon on right
- **Calendar dropdown:** Same styling as select dropdown
- **Calendar grid:** 7 columns, day cells 40x40px
- **Today:** `#00D4AA` text, subtle border
- **Selected:** `#00D4AA` background, dark text
- **Range:** Teal background on range days
- **Month/year navigation:** Chevron buttons at top

### States

Same as text input, plus:
| State | Change |
|-------|--------|
| Open | Calendar dropdown visible |
| Date selected | Value displayed, dropdown closed |

## Accessibility

- All inputs have associated `<label>` (visible or `aria-label`)
- `aria-required="true"` for required fields
- `aria-invalid="true"` + `aria-describedby` for error states
- `role="listbox"` on select dropdown, `role="option"` on items
- Date picker: keyboard navigation within calendar grid
- Screen reader: announce "Invalid, [error message]" on error

## Tailwind Classes (Web)

```tsx
<input
  className="w-full px-4 py-3 bg-[#111111] border border-[#222222] rounded-xl text-white text-sm
    placeholder:text-[#666666]
    hover:border-[#333333]
    focus:outline-none focus:border-[#00D4AA] focus:shadow-[0_0_0_3px_rgba(0,212,170,0.15)]
    disabled:opacity-50 disabled:bg-[#0A0A0A] disabled:cursor-not-allowed
    transition-all duration-200"
  aria-required="true"
  aria-invalid={hasError}
  aria-describedby={hasError ? 'error-id' : undefined}
/>
```

## Flutter Notes

```dart
TextField(
  style: TextStyle(color: Colors.white),
  decoration: InputDecoration(
    filled: true,
    fillColor: Color(0xFF111111),
    border: OutlineInputBorder(
      borderRadius: BorderRadius.circular(12),
      borderSide: BorderSide(color: Color(0xFF222222)),
    ),
    focusedBorder: OutlineInputBorder(
      borderSide: BorderSide(color: Color(0xFF00D4AA), width: 2),
    ),
    errorBorder: OutlineInputBorder(
      borderSide: BorderSide(color: Color(0xFFEF4444)),
    ),
  ),
)
```
