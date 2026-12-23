# Coffee Personality Quiz — Requirements

## Personality → Coffee Pairings

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" |
| Health Nut | Oat Milk Americano | "Wellness in every sip" |
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" |

## Result Display

**Style: Show all four results**

At the end of the quiz, display all 4 personalities ranked by how often the user selected each one, shown as answer counts. Example:
- 3 of 6 Bold Adventurer → Double Espresso
- 2 of 6 Sweet Enthusiast → Caramel Latte
- 1 of 6 Health Nut → Oat Milk Americano
- 0 of 6 Artisan Snob → Pour-Over

If two or more personalities share the highest count, show a blended result that names each of them and their coffees.

---

## Visual Style

**Base layout:** Style 4 (warm/cozy — glassy card, icons next to answer options, progress bar at top)
**Color palette:** Style 2 (minimal/clean — white/light background, simple black typography, no heavy colors)

In practice:
- White or very light background
- Clean card with subtle shadow (no dark/espresso tones)
- Small icon to the left of each answer option
- Progress bar across the top showing question progress
- Minimal color accents — keep it clean and readable

## Images & Icons

- **Images:** None (skip for now, can add later)
- **Icons:** Yes — small emoji/icon next to each answer option

## Quiz Questions

**Style:** Lifestyle & preferences

Each answer is tagged with the personality it maps to (for scoring logic).

---

### Q1: It's Friday night. What are you doing?
- 🧗 Trying something new — a concert, a pop-up, a spontaneous plan → **Bold Adventurer**
- 🍰 Treating yourself — nice dinner, dessert, something indulgent → **Sweet Enthusiast**
- 🧘 Early night — workout done, meal prepped, ready for tomorrow → **Health Nut**
- 📖 Deep in a hobby — vinyl records, a craft project, something you've perfected → **Artisan Snob**

### Q2: Your ideal Saturday morning?
- 🏔️ Up early for a hike or outdoor adventure → **Bold Adventurer**
- ☕ Slow morning, good pastry, no rush → **Sweet Enthusiast**
- 🥑 Morning run, smoothie, and a healthy breakfast → **Health Nut**
- 🎵 Quiet, intentional — coffee ritual, music, no distractions → **Artisan Snob**

### Q3: How do you order at a new restaurant?
- 🌶️ Whatever sounds most adventurous on the menu → **Bold Adventurer**
- 🍮 Whatever sounds most delicious — probably the one with dessert built in → **Sweet Enthusiast**
- 🥗 Whatever's freshest and cleanest → **Health Nut**
- 🔍 Ask the server what the chef recommends, then interrogate them about it → **Artisan Snob**

### Q4: Your travel style?
- 🗺️ Minimal planning — figure it out when you get there → **Bold Adventurer**
- 🏨 Boutique hotel, good food scene, comfort is key → **Sweet Enthusiast**
- 🚴 Active trip — hiking, cycling, or some kind of physical challenge → **Health Nut**
- 🎨 Cultural immersion — local markets, museums, off-the-beaten-path spots → **Artisan Snob**

### Q5: Your relationship with your phone?
- 📲 Always on — you like staying connected and spontaneous → **Bold Adventurer**
- 📸 It's basically a food photography device → **Sweet Enthusiast**
- ⌚ Mostly for tracking workouts and sleep → **Health Nut**
- 🔕 Do Not Disturb, usually. You're intentional about screen time → **Artisan Snob**

### Q6: Someone asks for a gift recommendation. You...
- 🎟️ Suggest an experience — tickets, a class, something to do → **Bold Adventurer**
- 🎁 Go straight to the best chocolate/candle/treat shop you know → **Sweet Enthusiast**
- 🌿 Recommend something practical and good for them → **Health Nut**
- 🎶 Put serious thought into it — quality over quantity, always → **Artisan Snob**

## Scoring Logic

Each answer increments a counter for one of the 4 personalities. At the end:
1. Rank all 4 personalities by count, highest first
2. Treat every personality with the highest count as a winner
3. Each result shows: personality name, coffee recommendation and count; winners also show their tagline
