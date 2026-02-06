# AI Voice Troubleshooting Guide

## Problem
The AI voice is not speaking during the interview session.

## What I Fixed

### 1. Enhanced Speech Synthesis Function
- Added comprehensive error handling
- Added voice selection logic (prefers English voices)
- Added debugging console logs
- Added toast notifications for errors
- Added event handlers to track speech start, end, and errors

### 2. Voice Loading
- Added a useEffect hook to preload voices when the component mounts
- This ensures voices are available before attempting to speak
- Handles the asynchronous nature of voice loading in browsers

### 3. Created Test Page
- Created `/test-speech` page to diagnose speech synthesis issues
- Shows available voices, browser support, and detailed logs

## How to Test

### Step 1: Test Speech Synthesis Support
1. Navigate to: `http://localhost:3000/test-speech`
2. Check if "Speech Synthesis is supported" shows ✅
3. Try clicking "Test Speech" button
4. Check the debug logs for any errors

### Step 2: Check Browser Console
1. Open your interview page
2. Open browser DevTools (F12)
3. Go to Console tab
4. Start the interview
5. Look for these logs:
   - "Voices loaded: X" (should show number of voices)
   - "Using voice: [voice name]"
   - "Speaking: [question text]..."
   - "Speech started"
   - "Speech ended"

### Step 3: Common Issues & Solutions

#### Issue 1: No voices available
**Symptoms:** Console shows "Available voices: 0"
**Solution:** 
- Refresh the page
- Try a different browser (Chrome/Edge work best)
- Check if your OS has text-to-speech voices installed

#### Issue 2: Speech synthesis blocked
**Symptoms:** Error message "not-allowed" or "canceled"
**Solution:**
- Make sure you clicked "Start AI Interview" button (user interaction required)
- Check browser permissions for audio
- Try clicking the test button on `/test-speech` page first

#### Issue 3: No sound but no errors
**Symptoms:** Console shows "Speech started" and "Speech ended" but no audio
**Solution:**
- Check system volume
- Check browser tab is not muted (look for speaker icon on tab)
- Try different voice in `/test-speech` page
- Check if other audio works in browser

#### Issue 4: Speech cuts off
**Symptoms:** Only first few words are spoken
**Solution:**
- This is now fixed with the 100ms delay before speaking
- If still happening, increase the delay in `speakQuestion` function

## Browser Compatibility

### ✅ Best Support
- **Google Chrome** (Windows, Mac, Linux)
- **Microsoft Edge** (Windows, Mac)
- **Safari** (Mac, iOS)

### ⚠️ Limited Support
- **Firefox** (may have fewer voices)
- **Opera**

### ❌ No Support
- Internet Explorer
- Very old browser versions

## Technical Details

### What the code does:
1. **On component mount:** Loads available voices
2. **When interview starts:** Speaks the first question after 1 second delay
3. **When next question:** Cancels previous speech, waits 100ms, speaks new question
4. **Voice selection:** Prefers non-Google English voices, falls back to any English voice, then any voice

### Debug Console Logs:
- `Voices loaded: X` - Shows how many voices are available
- `Available voices: X` - Shows voices available when trying to speak
- `Using voice: [name]` - Shows which voice was selected
- `Speaking: [text]...` - Shows what text is being spoken
- `Speech started` - Confirms speech actually started
- `Speech ended` - Confirms speech completed
- `Speech error: [error]` - Shows any errors

## Quick Fix Checklist

- [ ] Browser supports speech synthesis (check `/test-speech`)
- [ ] Voices are loaded (check console for "Voices loaded")
- [ ] System volume is up
- [ ] Browser tab is not muted
- [ ] User clicked "Start AI Interview" (user interaction required)
- [ ] No errors in console
- [ ] Try different browser if issues persist

## Still Not Working?

If speech still doesn't work after trying all the above:

1. **Test on different browser:** Try Chrome or Edge
2. **Check OS settings:** Ensure text-to-speech is enabled in your OS
3. **Try incognito mode:** Rules out extension conflicts
4. **Check the test page:** If `/test-speech` works but interview doesn't, there's a specific issue with the interview component
5. **Share console logs:** Copy any error messages from the console

## Files Modified

1. `src/components/interview/InterviewRoom.tsx`
   - Enhanced `speakQuestion` function (lines 46-101)
   - Added voice loading useEffect (lines 39-55)

2. `src/app/test-speech/page.tsx` (NEW)
   - Diagnostic page for testing speech synthesis

## Next Steps

1. Visit `http://localhost:3000/test-speech` to verify speech works
2. Check browser console for any errors
3. If test page works, try the interview again
4. Monitor console logs during interview to see what's happening
