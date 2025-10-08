# Educational Platform - Quick Test Guide

## 🚀 Quick Start Testing

### Prerequisites
- Application is running on http://localhost:5000
- Browser DevTools open (F12)

---

## ✅ Complete Test Flow (5 Minutes)

### 1. **Registration Flow** (1 min)

**Clear & Start Fresh:**
```javascript
// In browser console:
localStorage.clear()
location.reload()
```

**Steps:**
1. ✏️ Enter name: **Emma**
2. ➡️ Click "Next"
3. 👶 Select age: **4-6 years**
4. ➡️ Click "Next"
5. 🐾 Select topic: **Animals**
6. 🎉 Click "Start Learning!"

**Expected:** Dashboard loads with "Hello, Emma! 👋"

---

### 2. **Dashboard Verification** (30 sec)

✅ Header shows: "Hello, Emma! 👋"  
✅ Badge shows: "Age 4-6"  
✅ Four tabs visible: 📚 Cue Cards | ❓ Quizzes | 🎮 Games | 📖 Stories

---

### 3. **Cue Cards Tab** (1 min)

**Steps:**
1. Click "📚 Cue Cards" tab
2. Wait 3-5 seconds for loading

**Verify:**
- ✅ 15 cards display in grid
- ✅ Each card has title (e.g., "Lion", "Elephant")
- ✅ Each card has description
- ✅ Images or placeholders visible
- ✅ Hover effect works (card elevates)

**Sample Cards:**
- Lion, Elephant, Penguin, Dolphin, Giraffe
- Butterfly, Rabbit, Monkey, Bear, Owl
- Frog, Dog, Cat, Horse, Bee

---

### 4. **Quizzes Tab** (1 min)

**Steps:**
1. Click "❓ Quizzes" tab
2. Wait 3 seconds for quiz

**Verify:**
- ✅ Question displays in large text
- ✅ Four answer buttons visible
- ✅ Click any answer
- ✅ Feedback appears:
  - Correct: ✓ "Great job! 🎉"
  - Incorrect: ✗ "Try again! 💪"
- ✅ Auto-advances to next quiz (2s)

**Sample Quiz:**
*"What sound does a lion make?"*
- Meow / Bark / **Roar** / Moo

---

### 5. **Games Tab** (1 min)

**Steps:**
1. Click "🎮 Games" tab
2. Wait 3 seconds for game

**Verify:**
- ✅ Title: "Match the Animals"
- ✅ Left column: Lion, Dog, Cat, Cow
- ✅ Right column: Roar!, Woof!, Meow!, Moo!

**Play:**
1. Click "Lion" (left side)
2. Click "Roar!" (right side)
3. Both items turn grey/secondary
4. Repeat for all pairs
5. Completion message: "Perfect! You matched them all! 🎉"

---

### 6. **Stories Tab** (1 min)

**Steps:**
1. Click "📖 Stories" tab
2. Wait 3 seconds for story

**Verify:**
- ✅ Story title displays
- ✅ Story image on left
- ✅ Story text on right
- ✅ Two navigation buttons

**Test Navigation:**
- Click "Next" → Story 2 loads
- Click "Previous" → Story 1 loads

**Sample Stories:**
1. "Leo the Friendly Lion"
2. "Ellie the Elephant's Adventure"

---

### 7. **Persistence Test** (30 sec)

**Steps:**
1. Refresh page (F5 or Ctrl+R)
2. Observe behavior

**Verify:**
- ✅ NO registration form
- ✅ Dashboard loads immediately
- ✅ Still shows "Hello, Emma! 👋"
- ✅ Profile data persisted

**Check localStorage:**
```javascript
// In console:
JSON.parse(localStorage.getItem('childProfile'))
// Should show: {name: "Emma", ageGroup: "4-6", selectedTopic: "animals"}
```

---

### 8. **Console Check** (30 sec)

**Steps:**
1. Open DevTools Console tab
2. Look for errors (red text)

**Expected:**
- ✅ Only Vite connection messages
- ✅ No React errors
- ⚠️ Server warnings about API quotas (NORMAL - fallback working)

**NOT Expected:**
- ❌ TypeError
- ❌ Uncaught exceptions
- ❌ Failed to fetch (with no recovery)

---

## 🎯 Quick Verification Checklist

| Feature | Test | Status |
|---------|------|--------|
| Registration | Enter Emma, age 4-6, animals topic | ☐ |
| Dashboard | Shows "Hello, Emma!" | ☐ |
| Cue Cards | 15 cards with titles & descriptions | ☐ |
| Quizzes | Interactive with feedback | ☐ |
| Games | Matching game works | ☐ |
| Stories | Navigation works | ☐ |
| Persistence | Refresh keeps profile | ☐ |
| Console | No critical errors | ☐ |

---

## 🐛 Troubleshooting

### Issue: Cards not loading
**Solution:** Wait 5-10 seconds. Fallback content may take time due to API retries.

### Issue: Images show emoji placeholders
**Status:** NORMAL - API quota exceeded, using fallback SVG images

### Issue: Registration doesn't submit
**Check:** All fields filled? (name, age, topic)

### Issue: Dashboard doesn't persist
**Check:** 
```javascript
localStorage.getItem('childProfile')
```
Should return JSON string, not null

---

## 📊 Test Results Summary

**All tests should PASS ✅**

The application uses a robust fallback content system that ensures full functionality even when AI APIs are unavailable (quota exceeded).

**Expected Warnings (OK):**
- Gemini API quota warnings in server logs
- OpenAI API quota warnings in server logs
- Image generation fallback to SVG

**No Expected Errors:**
- Browser console should be clean
- All features work with fallback content
- User experience is unaffected

---

## 🔄 Reset for Next Test

```javascript
// Clear everything:
localStorage.clear()
location.reload()
```

---

## 📝 Test IDs Reference

**Registration:**
- `input-name` - Name input field
- `button-next-name` - Next button (step 1)
- `button-age-4-6` - Age selection button
- `button-next-age` - Next button (step 2)
- `button-topic-animals` - Animals topic button
- `button-start-learning` - Submit button

**Dashboard:**
- `input-search` - Search input
- `tab-cuecards` - Cue Cards tab
- `tab-quizzes` - Quizzes tab
- `tab-games` - Games tab
- `tab-stories` - Stories tab

**Content:**
- `card-cue-{id}` - Individual cue cards
- `button-answer-{0-3}` - Quiz answer buttons
- `button-left-{id}` - Game left items
- `button-right-{id}` - Game right items
- `button-next-story` - Next story button
- `button-previous-story` - Previous story button

---

**Total Test Time: ~5 minutes**  
**Expected Result: ALL PASS ✅**
