window.DATA={
 "sub": "Pick a style, copy its prompt and paste it into your AI agent. These five are the most used right now, and five more are below.",
 "hints": {
  "light": "Faster and uses fewer tokens. Still backgrounds with moving characters.",
  "heavy": "Full detail in every frame. Uses a lot of tokens and time, so start with 15 seconds."
 },
 "voice": {
  "ai": {
   "sound": "with a free AI voice telling the story",
   "script": " Also write the full voiceover, one or two short spoken sentences per scene, in the same language as my topic. It must fit the length above when read at a natural speed. Show it to me with the pictures, and tell me which voice you will use.",
   "how": "VOICE: FREE AI VOICE\n- Use edge-tts, a free Python tool that needs internet but no account or key (pip install edge-tts). List its voices, pick a natural one for the language of my voiceover, and keep the same voice for the whole video. For Khmer, use km-KH-PisethNeural (male) or km-KH-SreymomNeural (female).\n- Only after I say yes, make one sound file per scene and measure how long each one is before you animate. If the total is too long or too short, change the words, not the speed.\n- If edge-tts does not work, tell me and suggest another free voice. Never use a paid one, and never copy a real person's voice.\n- Time the pictures to the voice: each scene starts with its own sentence, and big moments land on the word that describes them. If a character is speaking, move the mouth while the voice plays and close it in the pauses.\n- Put the voice into final.mp4 at a clear, even volume. The video should end about half a second after the last word.\n\n"
  },
  "own": {
   "sound": "with my own recorded voice telling the story",
   "script": " Also write the full voiceover for me to read, one or two short spoken sentences per scene, in the same language as my topic. It must fit the length above when read at a natural speed. Show it to me with the pictures.",
   "how": "VOICE: MY OWN RECORDING\n- After I say yes, give me the final voiceover as a simple numbered list and ask me to record it in one take, with a short pause between sentences. Tell me which folder to put the file in and to name it voice (wav, mp3 or m4a). Then STOP and wait until I say it is ready. Do not use an AI voice instead.\n- Never change how my voice sounds. You may only cut long silences and make the volume even. Keep my original file.\n- Find when each sentence starts and ends, using the pauses or a free speech-to-text tool such as Whisper. If I said something differently from the script, follow my recording. The recording decides the final length.\n- Time the pictures to the voice: each scene starts with its own sentence, and big moments land on the word that describes them. If a character is speaking, move the mouth while the voice plays and close it in the pauses.\n- Put the voice into final.mp4 at a clear, even volume. The video should end about half a second after the last word.\n\n"
  },
  "none": {
   "sound": "no sound",
   "script": "",
   "how": ""
  }
 },
 "voiceHints": {
  "ai": "Your agent writes the story and reads it with a free voice. Khmer and English both work.",
  "own": "Your agent writes the words, waits for your recording, then matches the animation to your voice.",
  "none": "A silent video. Add your own sound later."
 },
 "styles": [
  {
   "id": "blocky-town",
   "name": "Roblox-style town stories",
   "nav": "Roblox-style",
   "look": "Blocky toy-like avatars with simple faces in bright plastic streets, one strange rule announced in the first line, big word-by-word captions.",
   "whyItWorks": "The first sentence gives a rule (\"In this town, everyone gets $1 when you say their name\") and viewers stay to see how the main character breaks it.",
   "formats": [
    "One strange rule, one person who breaks it",
    "Emotional or moral story",
    "True story re-enacted with avatars",
    "Sound/meme remix (\"huss\")"
   ],
   "tools": [
    "Claude Code + free roblox-reels-skill (three.js inside Remotion, MIT)",
    "Roblox Studio",
    "Blender"
   ],
   "difficulty": "Medium",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: bright toy town\nBlocky toy people with square heads, simple black oval eyes, a small line mouth, chunky hair, box arms and box legs. Glossy plastic in strong colours. A sunny street with colourful block buildings with windows, block trees, a road and a blue sky. One main character in a colour nobody else wears, and at least 6 other townspeople who all do the same thing together. Stand the crowd on steps or at different heights, to the sides of the main character, so every face shows. Low camera that slowly moves in, background slightly out of focus.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nThe slow part of animation is drawing a whole 3D world again for every frame. Do not do that.\n- Backgrounds: use Blender (EEVEE, run from the command line) to make ONE still picture per place, a little bigger than the video so there is room to move. Use the same place again in later scenes. If the light changes, make a second picture of the same place with different light and fade between them. If Blender is not installed, tell me, and offer to paint the backgrounds in code instead.\n- Make Blender scripts fast: create each shape once with bmesh and share its mesh between copies. Do not call bpy.ops for hundreds of objects.\n- Characters: make the body parts once as pictures with a clear background in Blender (body, head, arms, legs, and 3 or 4 different faces), then move them like paper puppets in 2D by turning, sliding and swapping them. Make the townspeople from the same parts in other colours.\n- Movement: put everything together in Remotion (it needs Node.js). Give each background a slow zoom or slide, and slide a few near objects faster in front of it so the picture feels deep. Add small moving things such as blinking lights, smoke, rain or dust.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: bright toy town\nBlocky toy people with square heads, simple black oval eyes, a small line mouth, chunky hair, box arms and box legs. Glossy plastic in strong colours. A sunny street with colourful block buildings with windows, block trees, a road and a blue sky. One main character in a colour nobody else wears, and at least 6 other townspeople who all do the same thing together. Stand the crowd on steps or at different heights, to the sides of the main character, so every face shows. Low camera that slowly moves in, background slightly out of focus.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (BEST LOOKING)\nUse Blender from the command line with a Python script and the EEVEE renderer, then ffmpeg to join the frames into an MP4. If Blender or ffmpeg is missing, stop and tell me how to install it.\n- Round every edge with bevels and use smooth shading. Plain cubes and spheres with no detail are not finished.\n- Light it with one warm main light, one cooler fill light and one light from behind. Fill the background, so nothing floats in empty space.\n- Keep the main character or object large and in the upper two thirds of the picture, with faces towards the camera.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n- Change the camera distance or angle between scenes.\n\nCHECK YOUR WORK\n1. Render 2 small test frames per scene and look at them. Fix anything hidden, cut off, too dark, floating or passing through something else.\n2. Render the whole video small and fast, then look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Only then render at full size, in the background. This can take 30 minutes for a short video and hours for a long one, so tell me how long you expect before you start.\n4. Look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "@larpniverse \"While they are out partying\": 121.7M plays; follow-up 68.3M. Account about 1.19M followers.",
     "url": "https://www.tiktok.com/@larpniverse/video/7707635922652630285",
     "date": "posted 2026-11-13, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "TikTok hashtag #inthistown: 8.92B views, 728K videos; #robloxanimation: 15.95B views, 380K videos. All-time totals, not AI-only.",
     "url": "https://www.tiktok.com/tag/inthistown",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "YouTube channel Blocko (@blockotown): 351K subscribers, 384M views from 55 videos; \"Inside Voice\" 21.9M.",
     "url": "https://www.youtube.com/@blockotown/about",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "@neyroblox23: three November posts at 18.6M, 17.8M and 8.2M; mid-December posts mostly 50K to 2.3M.",
     "url": "https://www.tiktok.com/@neyroblox23",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Virlo tracker labels the trend stage \"late\" / fading (3 of 26 scanned videos in the last 7 days, down from 7). Small sample.",
     "url": "https://virlo.ai/trends/in-this-town-roblox-stories",
     "date": "2026-12-28",
     "quality": "third-party tracker (sells analytics)"
    },
    {
     "claim": "Tutorial \"How to Make Viral In This Town Roblox Animations With Claude AI\": 479K views.",
     "url": "https://www.youtube.com/watch?v=uIqUz_-RrlQ",
     "date": "2026-11-23",
     "quality": "measured"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/H_v-xXfyVkc",
     "videoId": "H_v-xXfyVkc",
     "title": "Inside Voice 🤫",
     "author": "Blocko",
     "views": "21.9M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/H_v-xXfyVkc.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/47J1l3p1Abc",
     "videoId": "47J1l3p1Abc",
     "title": "In this world, everyone gets one superpower, but only once.",
     "author": "Flupzzy",
     "views": "5.4M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/47J1l3p1Abc.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/eSXKN7uky2c",
     "videoId": "eSXKN7uky2c",
     "title": "In This Town Huss Meme 🍔 Roblox Animation",
     "author": "TalkCut",
     "views": "856K views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/eSXKN7uky2c.jpg"
    },
    {
     "platform": "TikTok",
     "url": "https://www.tiktok.com/@larpniverse/video/7707635922652630285",
     "videoId": "7707635922652630285",
     "title": "While they are out partying🪩",
     "author": "@larpniverse",
     "views": "121.7M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/7707635922652630285.jpg"
    }
   ],
   "samples": {
    "heavy": {
     "src": "blocky",
     "note": "Best looking version, real test: “a town where everyone must pay one coin to say hello”. Made by Claude Code (Opus 5.6) with Blender."
    }
   },
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js and Blender (both free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Blender and ffmpeg (both free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Vertical 9:16 3D render of an original toy-like character with a square head, cylinder hands and a simple printed smile, wearing a plain orange hoodie. Standing in the middle of a bright small town built from smooth plastic blocks, with rounded shop fronts, green block trees and a clear blue sky. Ten other blocky townspeople stand behind, all with the same blank smile. Soft daylight, clean shadows, saturated colours, low camera angle. Original design, no logos, no brand names, no text."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "The townspeople all walk backwards in step, with stiff toy-like arms and legs. The orange-hoodie character walks forwards, stops, and turns the head left and right, confused. Low camera pushes in slowly to a close-up of the face. Bouncy movement, quick poses, no cuts, 6 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write a 35-second vertical video script that opens with \"In this town, [one strange rule]\". Show what life is like under the rule, then one character who breaks it, then what it costs them, then a twist ending. 8 shots, one short spoken line per shot, and for each shot describe the setting, the character's action and the camera. Topic: [your topic]."
    }
   ]
  },
  {
   "id": "stick-3d-explainer",
   "name": "Stick figures in a 3D world",
   "nav": "Stick figures",
   "look": "Flat white-headed stick people with thick black outlines and tiny hats, moving through fully lit, detailed 3D places.",
   "whyItWorks": "Simple faces read instantly on a phone, the 3D world looks expensive, and each title is one open question.",
   "formats": [
    "\"Why X does not work\"",
    "Strange history in 60 seconds",
    "Survival or psychology fact",
    "Long \"What if you...\" stories with cartoon stick heroes"
   ],
   "tools": [
    "Claude Code + claude-animated-shorts skill",
    "three.js + Remotion (@remotion/three)",
    "Blender",
    "Kling / Google Flow for the image-to-video route"
   ],
   "difficulty": "Medium",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: flat stick character in a real 3D world\nThe characters are flat 2D drawings: round white head, thick black outline, black dot eyes, simple eyebrows, a hat or outfit that shows their job, thin limbs with a light outline so they show up on dark backgrounds. Light and shadow never touch them, and they always face the camera. Eyebrows must stay visible below hats. The world around them is the opposite: detailed, realistic 3D with reflections, depth and dramatic light. Big changes in light help tell the story.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nThe slow part of animation is drawing a whole 3D world again for every frame. Do not do that.\n- Backgrounds: use Blender (EEVEE, run from the command line) to make ONE still picture per place, a little bigger than the video so there is room to move. Use the same place again in later scenes. If the light changes, make a second picture of the same place with different light and fade between them. If Blender is not installed, tell me, and offer to paint the backgrounds in code instead.\n- Make Blender scripts fast: create each shape once with bmesh and share its mesh between copies. Do not call bpy.ops for hundreds of objects.\n- Characters: draw them as flat SVG shapes in code, with arms and legs that bend. No 3D is needed for them.\n- Movement: put everything together in Remotion (it needs Node.js). Give each background a slow zoom or slide, and slide a few near objects faster in front of it so the picture feels deep. Add small moving things such as blinking lights, smoke, rain or dust.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: flat stick character in a real 3D world\nThe characters are flat 2D drawings: round white head, thick black outline, black dot eyes, simple eyebrows, a hat or outfit that shows their job, thin limbs with a light outline so they show up on dark backgrounds. Give them plain emission materials so light and shadow never touch them, and always turn them to the camera. Eyebrows must stay visible below hats. The world around them is the opposite: detailed, realistic 3D with reflections, depth and dramatic light. Big changes in light help tell the story. The camera glides sideways so the depth is easy to see.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (BEST LOOKING)\nUse Blender from the command line with a Python script and the EEVEE renderer, then ffmpeg to join the frames into an MP4. If Blender or ffmpeg is missing, stop and tell me how to install it.\n- Round every edge with bevels and use smooth shading. Plain cubes and spheres with no detail are not finished.\n- Light it with one warm main light, one cooler fill light and one light from behind. Fill the background, so nothing floats in empty space.\n- Keep the main character or object large and in the upper two thirds of the picture, with faces towards the camera.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n- Change the camera distance or angle between scenes.\n\nCHECK YOUR WORK\n1. Render 2 small test frames per scene and look at them. Fix anything hidden, cut off, too dark, floating or passing through something else.\n2. Render the whole video small and fast, then look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Only then render at full size, in the background. This can take 30 minutes for a short video and hours for a long one, so tell me how long you expect before you start.\n4. Look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "Ricks Clips: 265K subscribers, 525.6M channel views, 156 videos.",
     "url": "https://www.youtube.com/@RicksClips3000/about",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "\"Why Perfect Railroads Don't Work\" 37.7M; \"The Instinct That Makes You Crash\" 15.8M; \"How One Cart Stopped an Entire Army\" 12.2M.",
     "url": "https://www.youtube.com/watch?v=7xS87iActkU",
     "date": "posted 2026-11-01, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Copying it is a mass activity: stickman tutorial by Mark Ai Guy 2.15M views; Mr omi workflow 1.97M views.",
     "url": "https://www.youtube.com/watch?v=OtbLL6OBNE4",
     "date": "2026-10-31",
     "quality": "measured"
    },
    {
     "claim": "Open-source claude-animated-shorts skill for this look (three.js + Remotion): about 8.0K GitHub stars, 1.6K forks.",
     "url": "https://github.com/mromidev/claude-animated-shorts",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Related stick \"what if\" channel TOI: 658K subscribers, 210.6M views since joining 2026-11-05 (long videos, not Shorts).",
     "url": "https://www.youtube.com/@TOI-Histoire/about",
     "date": "2026-12-29",
     "quality": "measured"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/7xS87iActkU",
     "videoId": "7xS87iActkU",
     "title": "Why Perfect Railroads Don't Work",
     "author": "Ricks Clips",
     "views": "37.7M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/7xS87iActkU.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/i4hYq1oSXTg",
     "videoId": "i4hYq1oSXTg",
     "title": "How One Cart Stopped an Entire Army",
     "author": "Ricks Clips",
     "views": "12.2M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/i4hYq1oSXTg.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/aD73kaL_PtY",
     "videoId": "aD73kaL_PtY",
     "title": "The Instinct That Makes You Crash",
     "author": "Ricks Clips",
     "views": "15.8M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/aD73kaL_PtY.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/_sXxhVbyluE",
     "videoId": "_sXxhVbyluE",
     "title": "Want Cartoons Like Ricks Clips? I Made This With Claude",
     "author": "Zonked",
     "views": "57K views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/_sXxhVbyluE.jpg"
    }
   ],
   "samples": {
    "heavy": {
     "src": "stick",
     "note": "Best looking version, real test: “what happens if someone unplugs the internet”. Made by Claude Code (Opus 5.6) with Blender."
    },
    "light": {
     "src": "stick-light",
     "note": "Lightweight version, real 10-second test: “a stickman with 1% battery races through a night market to find a charger”. Made by Claude Code (Opus 5.6) with Blender and Remotion."
    }
   },
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js and Blender (both free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Blender and ffmpeg (both free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Vertical 9:16. A flat 2D cartoon stick character with a round white head, thick black outline, dot eyes and a small engineer cap, standing inside a realistic, richly lit 3D server room. The character stays completely flat, like a paper sticker, while the room has real depth, reflections and soft fog. Warm rim light, blue server lights, shallow depth of field. No text, no logos."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "The flat stick character walks in with a bouncy two-frame walk, grabs one glowing cable and pulls it out. Every light in the room switches off row by row. The character slowly looks at the camera, alarmed. Smooth camera glide from left to right around the 3D room, while the character always stays flat and faces the camera. 6 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write a 40-second curiosity explainer titled \"Why [thing] doesn't work\". Open with the surprising result in the first 2 seconds, then explain the cause in 5 simple steps, one idea per shot. For each shot give one spoken sentence, what the flat stick character does, the 3D place around it, and one visual joke. Use only facts you can source, and list the sources. Topic: [your topic]."
    }
   ]
  },
  {
   "id": "fruit-drama",
   "name": "Talking fruit dramas",
   "nav": "Talking fruit",
   "look": "Glossy 3D people with fruit or food heads, big wet eyes and expensive clothes, acting out family drama.",
   "whyItWorks": "Absurd characters with very familiar betrayal and revenge plots, split into parts so viewers come back.",
   "formats": [
    "Multi-part cheating or family drama",
    "Dating-show parody",
    "Bullying and revenge story",
    "Cute food characters cooking a dish"
   ],
   "tools": [
    "Image model for character sheets (Nano Banana, Seedream)",
    "Kling / Veo / Seedance for talking shots",
    "ElevenLabs or native model voices",
    "CapCut"
   ],
   "difficulty": "Easy",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: glossy fruit soap opera\nThe characters are people with fruit for heads, wearing smart clothes. Shape each head like the real fruit, with colour that changes across the skin, a stem or leaves, big wet eyes with iris, pupil and two white highlights, eyelids that open and close, expressive eyebrows and a mouth. Slightly shiny skin. Acting is everything: show each feeling with eyes, lids, brows, mouth and head tilt. A rich evening place with warm lamps and soft blurred lights behind. Mostly close-ups with a shallow depth of field and a slow push-in; use a medium-wide shot only for a physical joke. Hands match the fruit's colour. Changes such as tears or brown spots stay until the end. Characters that are not fruit are allowed if my topic needs them.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nThe slow part of animation is drawing a whole 3D world again for every frame. Do not do that.\n- Backgrounds: use Blender (EEVEE, run from the command line) to make ONE still picture per place, a little bigger than the video so there is room to move. Use the same place again in later scenes. If the light changes, make a second picture of the same place with different light and fade between them. If Blender is not installed, tell me, and offer to paint the backgrounds in code instead.\n- Make Blender scripts fast: create each shape once with bmesh and share its mesh between copies. Do not call bpy.ops for hundreds of objects.\n- Characters: make the body parts once as pictures with a clear background in Blender (body, head, arms, legs, and 3 or 4 different faces), then move them like paper puppets in 2D by turning, sliding and swapping them. Draw the eyes, eyelids, eyebrows and mouths as separate parts, because faces tell this story.\n- Movement: put everything together in Remotion (it needs Node.js). Give each background a slow zoom or slide, and slide a few near objects faster in front of it so the picture feels deep. Add small moving things such as blinking lights, smoke, rain or dust.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: glossy fruit soap opera\nThe characters are people with fruit for heads, wearing smart clothes. Shape each head like the real fruit, with colour that changes across the skin, a stem or leaves, big wet eyes with iris, pupil and two white highlights, eyelids that open and close, expressive eyebrows and a mouth. Slightly shiny skin. Acting is everything: show each feeling with eyes, lids, brows, mouth and head tilt. A rich evening place with warm lamps and soft blurred lights behind. Mostly close-ups with a shallow depth of field and a slow push-in; use a medium-wide shot only for a physical joke. Hands match the fruit's colour. Changes such as tears or brown spots stay until the end. Characters that are not fruit are allowed if my topic needs them.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (BEST LOOKING)\nUse Blender from the command line with a Python script and the EEVEE renderer, then ffmpeg to join the frames into an MP4. If Blender or ffmpeg is missing, stop and tell me how to install it.\n- Round every edge with bevels and use smooth shading. Plain cubes and spheres with no detail are not finished.\n- Light it with one warm main light, one cooler fill light and one light from behind. Fill the background, so nothing floats in empty space.\n- Keep the main character or object large and in the upper two thirds of the picture, with faces towards the camera.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n- Change the camera distance or angle between scenes.\n\nCHECK YOUR WORK\n1. Render 2 small test frames per scene and look at them. Fix anything hidden, cut off, too dark, floating or passing through something else.\n2. Render the whole video small and fast, then look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Only then render at full size, in the background. This can take 30 minutes for a short video and hours for a long one, so tell me how long you expect before you start.\n4. Look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "#fruitstory: 38.3B views, 486K videos; #fruitdrama: 18.8B, 280K; #aifruit: 18.1B, 239K. All-time totals.",
     "url": "https://www.tiktok.com/tag/fruitstory",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "@alexagrwxys fruit series: Part 2 has 23.6M plays, Part 3 6.1M, Part 7 4.0M.",
     "url": "https://www.tiktok.com/@alexagrwxys/video/7706847473016327438",
     "date": "posted 2026-11-11, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "\"Fruit Love Island\" averaged over 10M views per episode in spring; Know Your Meme dates the trend to late February 2026.",
     "url": "https://gizmodo.com/whatever-just-happened-with-fruit-love-island-nobody-won-2000739498",
     "date": "spring 2026",
     "quality": "press (read through search summary)"
    },
    {
     "claim": "Virlo niche page: 1.2K videos analysed, 733M views, themes \"steady\".",
     "url": "https://virlo.ai/agents/ai-fruit-video-3cfgp2",
     "date": "2026-12-09",
     "quality": "third-party tracker (sells analytics)"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/watch?v=gN_iAbWjsk8",
     "videoId": "gN_iAbWjsk8",
     "title": "He Chose the Rich Girl... | Fruit Drama",
     "author": "Fruvella Ai",
     "views": "247K views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/gN_iAbWjsk8.jpg",
     "pos": "4% 50%"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/MvklrtINAqM",
     "videoId": "MvklrtINAqM",
     "title": "WHY CANT SHE HAVE CURLY HAIR?",
     "author": "aifruits",
     "views": "697K views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/MvklrtINAqM.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/JxzxDak-TKo",
     "videoId": "JxzxDak-TKo",
     "title": "They Bullied Her Because She Was Different… 😢🍐 | AI Fruit Story",
     "author": "Fruit drama",
     "views": "740K views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/JxzxDak-TKo.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/B8O4-8AjCMk",
     "videoId": "B8O4-8AjCMk",
     "title": "🍔 Funny AI Burger Making 🍔 | Cute Food Characters Making a Giant Burger 😂🤤",
     "author": "Shivkesh AI World",
     "views": "25K views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/B8O4-8AjCMk.jpg"
    }
   ],
   "samples": {
    "heavy": {
     "src": "fruit",
     "note": "Best looking version, real test: “a banana loses his office job to a robot”. Made by Claude Code (Opus 5.6) with Blender."
    }
   },
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js and Blender (both free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Blender and ffmpeg (both free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Vertical 9:16 glossy 3D animated drama still. An original character with a ripe mango for a head, large expressive eyes and an elegant green suit sits at a candle-lit dinner table, holding a phone. Across the table a dragon-fruit character in a silk dress looks away. Cinematic close-up, warm key light, soft bokeh, shallow depth of field, rich skin-like fruit texture. No text, no logos."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "The mango character reads the phone, freezes, then slowly lowers it, eyes going wide. The dragon-fruit character glances over and quickly looks down. Slow push-in on the mango's face, candle flames flicker, subtle facial acting and natural blinking. The mango says: \"You asked the AI about me?\" 7 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write part 1 of a 4-part comedy drama in which every character is a fruit. 45 seconds, 7 shots, short spoken lines, one secret revealed in the first 3 seconds and a cliffhanger at the end. Give each character a fruit, an outfit and one clear personality trait, and repeat that exact description in every shot so the look stays the same. Family friendly, no violence or humiliation. Topic: [your topic]."
    }
   ]
  },
  {
   "id": "clay-village",
   "name": "Clay village stories",
   "nav": "Clay",
   "look": "Unpainted brown or grey clay people and animals with finger marks, on a sandy tabletop in front of real-looking flowers and grass.",
   "whyItWorks": "Looks handmade, so viewers check whether it is real, and a tiny disaster happens within seconds with no language needed.",
   "formats": [
    "15 to 20 second animal mishap",
    "Mother and child kitchen scene",
    "\"AI vs real clay\" comparison",
    "Cobra or giant-animal surprise"
   ],
   "tools": [
    "Image model for the clay still",
    "Image-to-video (Veo, Kling, Flow)",
    "Stepped frame rate in the edit (about 12 fps)"
   ],
   "difficulty": "Easy",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: handmade stop-motion clay\nEverything is made of clay in earthy brown, red and grey: people, animals, houses, trees and props. Lumpy shapes that are never perfectly straight, with fingerprint lines and small dents made with bump and displacement. Simple faces with small shiny black bead eyes, round cheeks and a ball nose. The set is a sandy tabletop with a small wooden village house to one side, where the characters do not hide it, and a blurred green garden behind. Water, plants and screens may use soft blue and green.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nThe slow part of animation is drawing a whole 3D world again for every frame. Do not do that.\n- Backgrounds: use Blender (EEVEE, run from the command line) to make ONE still picture per place, a little bigger than the video so there is room to move. Use the same place again in later scenes. If the light changes, make a second picture of the same place with different light and fade between them. If Blender is not installed, tell me, and offer to paint the backgrounds in code instead.\n- Make Blender scripts fast: create each shape once with bmesh and share its mesh between copies. Do not call bpy.ops for hundreds of objects.\n- Characters: make the body parts once as pictures with a clear background in Blender (body, head, arms, legs, and 3 or 4 different faces), then move them like paper puppets in 2D by turning, sliding and swapping them. Change the pose only 12 times per second and shift every part by a tiny random amount each time, so it looks moved by hand.\n- Movement: put everything together in Remotion (it needs Node.js). Give each background a slow zoom or slide, and slide a few near objects faster in front of it so the picture feels deep. Add small moving things such as blinking lights, smoke, rain or dust.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: handmade stop-motion clay\nEverything is made of clay in earthy brown, red and grey: people, animals, houses, trees and props. Lumpy shapes that are never perfectly straight, with fingerprint lines and small dents made with bump and displacement. Simple faces with small shiny black bead eyes, round cheeks and a ball nose. The set is a sandy tabletop with a small wooden village house to one side, where the characters do not hide it, and a blurred green garden behind. Water, plants and screens may use soft blue and green. Move the poses only 12 times per second, so render just 12 pictures per second and hold each one for 2 or 3 frames, and shift every piece by a tiny random amount each time, so it looks moved by hand.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (BEST LOOKING)\nUse Blender from the command line with a Python script and the EEVEE renderer, then ffmpeg to join the frames into an MP4. If Blender or ffmpeg is missing, stop and tell me how to install it.\n- Round every edge with bevels and use smooth shading. Plain cubes and spheres with no detail are not finished.\n- Light it with one warm main light, one cooler fill light and one light from behind. Fill the background, so nothing floats in empty space.\n- Keep the main character or object large and in the upper two thirds of the picture, with faces towards the camera.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n- Change the camera distance or angle between scenes.\n\nCHECK YOUR WORK\n1. Render 2 small test frames per scene and look at them. Fix anything hidden, cut off, too dark, floating or passing through something else.\n2. Render the whole video small and fast, then look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Only then render at full size, in the background. This can take 30 minutes for a short video and hours for a long one, so tell me how long you expect before you start.\n4. Look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "Ss Toys Update: two mid-December clay Shorts at 29.0M and 27.6M views; channel 364.8M views.",
     "url": "https://www.youtube.com/watch?v=I_PkxZlXeoc",
     "date": "posted 2026-12-15, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Rekhaarr: 250.6M views since joining 2026-05-14; \"Buffalo Milk Story\" 4.7M in 11 days.",
     "url": "https://www.youtube.com/@Rekhaarr/about",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "#claymation 4.02B views, 97K videos; #clayanimation 880M, 26K. Includes real clay work and older videos.",
     "url": "https://www.tiktok.com/tag/claymation",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "OpusClip describes claymation AI as a cosy counter-trend to glossy AI video.",
     "url": "https://www.opus.pro/blog/claymation-ai",
     "date": "2026",
     "quality": "vendor marketing"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/I_PkxZlXeoc",
     "videoId": "I_PkxZlXeoc",
     "title": "Baby Snake Ate Spicy Chili! 🌶️🐍",
     "author": "Ss Toys Update",
     "views": "29.0M views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/I_PkxZlXeoc.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/bPMPJLMUjr8",
     "videoId": "bPMPJLMUjr8",
     "title": "Baby Snake Stole a Dinosaur Egg! 😱🐍🔥",
     "author": "Ss Toys Update",
     "views": "27.6M views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/bPMPJLMUjr8.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/786cTF7FAF0",
     "videoId": "786cTF7FAF0",
     "title": "A Cute Clay Family Cooking Scene Turns Into a Magical Miniature World! 😍🔥",
     "author": "Rekhaarr",
     "views": "3.6M views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/786cTF7FAF0.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/aWlwVEQn9fE",
     "videoId": "aWlwVEQn9fE",
     "title": "A Giant Snake Comes Out of a Samosa!😱🐍",
     "author": "Rekhaarr",
     "views": "2.8M views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/aWlwVEQn9fE.jpg"
    }
   ],
   "samples": {
    "heavy": {
     "src": "clay",
     "note": "Best looking version, real test: “a fisherman catches a smartphone”. Made by Claude Code (Opus 5.6) with Blender."
    }
   },
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js and Blender (both free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Blender and ffmpeg (both free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Vertical 9:16 macro photo of a handmade clay scene. An unpainted brown clay grandmother with visible fingerprints and tool marks cooks rice over a tiny fire beside a wooden stilt house, on a sandy tabletop with miniature palm trees and real grass. A small clay robot peeks over the pot. Soft window light, shallow depth of field, real clay texture. No text."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "Stop-motion clay animation at 12 frames per second. The grandmother stirs the pot, the small robot reaches up, steals the spoon and runs away, and she turns and shakes her fist. Slight wobble in the clay between frames, small fingerprints that shift, locked camera with one tiny push-in. 6 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write a 20-second clay animation story with no dialogue that anyone in any country can follow. One small character wants one simple thing, something goes wrong within 3 seconds, it gets worse, then a funny or kind ending. 5 shots. For each shot give the action, the clay props and the sound effect. Setting: a Cambodian village. Topic: [your topic]."
    }
   ]
  },
  {
   "id": "cutaway-3d",
   "name": "3D cutaway explainers",
   "nav": "3D cutaway",
   "look": "Clean 3D buildings, streets or machines sliced open, with arrows, moving parts and a camera that never stops.",
   "whyItWorks": "Shows something normally hidden, and every second reveals another layer.",
   "formats": [
    "How a building was designed",
    "What is under the street",
    "Exploded machine or gadget",
    "How AI actually works"
   ],
   "tools": [
    "Claude Code + Blender (MCP or Python)",
    "three.js inside Remotion",
    "Tripo or similar for models"
   ],
   "difficulty": "Hard",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: clean 3D cutaway explainer\nShow the real object from my topic, whole at first. Then it opens into separate floating layers so the parts inside are visible, and the picture zooms in to the one part that matters. Build the inside with believable detail: many small parts, wires, screws, chips or pipes, not just a few boxes. Realistic metal, glass and plastic, a dark blue background with a thin glowing floor grid, and orange used only for the part that is working. Small lights or arrows travel along the path to show how it works. Explain it in order: the surprise, how it works step by step, then the result. No faces or characters are needed. If there are different kinds of the object, choose the simplest one. Every step shown must be technically true.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new layer, a new part or a clear change. End with the answer, back at the whole object. Someone with the sound off must understand it. Every step shown must be technically true.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nThe slow part of animation is drawing a whole 3D world again for every frame. Do not do that.\n- Backgrounds: use Blender (EEVEE, run from the command line) to make ONE still picture per place, a little bigger than the video so there is room to move. Use the same place again in later scenes. If the light changes, make a second picture of the same place with different light and fade between them. If Blender is not installed, tell me, and offer to paint the backgrounds in code instead.\n- Make Blender scripts fast: create each shape once with bmesh and share its mesh between copies. Do not call bpy.ops for hundreds of objects.\n- Object: make each layer of the object once as a picture with a clear background in Blender, all from the same camera angle. Slide the layers apart in 2D, zoom in to the part that matters, and draw the moving lights and arrows in code.\n- Movement: put everything together in Remotion (it needs Node.js). Give each background a slow zoom or slide, and slide a few near objects faster in front of it so the picture feels deep. Add small moving things such as blinking lights, smoke, rain or dust.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Hold an important moment for at least half a second.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: clean 3D cutaway explainer\nShow the real object from my topic, whole at first. Then it opens into separate floating layers so the parts inside are visible, and the camera flies between them to the one part that matters. Build the inside with believable detail: many small parts, wires, screws, chips or pipes, not just a few boxes. Realistic metal, glass and plastic, a dark blue background with a thin glowing floor grid, and orange used only for the part that is working. Small lights or arrows travel along the path to show how it works. Explain it in order: the surprise, how it works step by step, then the result. No faces or characters are needed. If there are different kinds of the object, choose the simplest one. Every step shown must be technically true.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new layer, a new part or a clear change. End with the answer, back at the whole object. Someone with the sound off must understand it. Every step shown must be technically true.\n\nHOW TO MAKE IT (BEST LOOKING)\nUse Blender from the command line with a Python script and the EEVEE renderer, then ffmpeg to join the frames into an MP4. If Blender or ffmpeg is missing, stop and tell me how to install it.\n- Round every edge with bevels and use smooth shading. Plain cubes and spheres with no detail are not finished.\n- Light it with one warm main light, one cooler fill light and one light from behind. Fill the background, so nothing floats in empty space.\n- Keep the main character or object large and in the upper two thirds of the picture.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Hold an important moment for at least half a second.\n- Move the camera smoothly between the layers and go close for the most important part.\n\nCHECK YOUR WORK\n1. Render 2 small test frames per scene and look at them. Fix anything hidden, cut off, too dark, floating or passing through something else.\n2. Render the whole video small and fast, then look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Only then render at full size, in the background. This can take 30 minutes for a short video and hours for a long one, so tell me how long you expect before you start.\n4. Look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "@1hidden_by_design storm-drain video: 11.1M plays; two others above 5M.",
     "url": "https://www.tiktok.com/@1hidden_by_design/video/7700738191388658974",
     "date": "posted 2026-10-25, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "@architecturetimmy: 5.2M in four days for a 25 December post; five other posts since November between 2.5M and 6.8M.",
     "url": "https://www.tiktok.com/@architecturetimmy/video/7723371155578490142",
     "date": "posted 2026-12-25, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Exploded Works \"How AI Actually Works (3D Animation)\": 1.8M views in two weeks (28-minute video).",
     "url": "https://www.youtube.com/watch?v=OkzLRwFWHAQ",
     "date": "posted 2026-12-15, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Tagalog tutorial for 3D explainers with Claude + Blender: 28K views in a week, so the method is reaching Southeast Asia.",
     "url": "https://www.youtube.com/watch?v=dkYHQD5Lpho",
     "date": "2026-12-22",
     "quality": "measured"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/Z4nK6nRi31E",
     "videoId": "Z4nK6nRi31E",
     "title": "How Power Travels From Engine to Wheels! ⚙️ | Complete Drivetrain 3D Animation",
     "author": "The School of Engineering 3D 🛠️",
     "views": "29K views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/Z4nK6nRi31E.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/watch?v=OkzLRwFWHAQ",
     "videoId": "OkzLRwFWHAQ",
     "title": "How AI Actually Works (3D Animation)",
     "author": "Exploded Works",
     "views": "1.8M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/OkzLRwFWHAQ.jpg"
    },
    {
     "platform": "TikTok",
     "url": "https://www.tiktok.com/@1hidden_by_design/video/7700738191388658974",
     "videoId": "7700738191388658974",
     "title": "Where Does the Water Go When Your Street Floods? 🌧️",
     "author": "@1hidden_by_design",
     "views": "11.1M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/7700738191388658974.jpg"
    },
    {
     "platform": "TikTok",
     "url": "https://www.tiktok.com/@architecturetimmy/video/7723371155578490142",
     "videoId": "7723371155578490142",
     "title": "How the Tencent Helix was designed",
     "author": "@architecturetimmy",
     "views": "5.3M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/7723371155578490142.jpg"
    }
   ],
   "samples": {
    "heavy": {
     "src": "cutaway",
     "note": "Best looking version, real test: “how a rice cooker knows when the rice is done”. Made by Claude Code (Opus 5.6) with Blender."
    }
   },
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js and Blender (both free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Blender and ffmpeg (both free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Vertical 9:16 clean 3D cutaway render. A smartphone floats upright over a dark blue grid, split into separate layers: glass, battery, circuit board and chip. Soft studio lighting, matte materials, precise edges, orange accent on the glowing chip only, educational infographic look. No text, no logos."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "Start on the whole phone. It splits apart smoothly into floating layers, front to back. The camera flies between the layers and dives into the glowing chip, where small light pulses travel along streets like cars in a night city. One continuous camera move, constant speed, no cuts, 8 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write a 45-second \"what happens inside\" explainer for a 3D cutaway animation. Start with the whole object, then go one layer deeper in every shot, 6 layers in total, and end back at the start with the answer. For each shot give one spoken sentence, which part is highlighted, what moves, and the camera path. Check every technical fact and list the sources. Topic: [your topic]."
    }
   ]
  },
  {
   "id": "ps2-cutscene",
   "name": "PS1 / PS2 low-poly",
   "nav": "PS1 / PS2",
   "look": "Early-2000s game characters with blurry painted textures, stiff faces and mitten hands, in 4:3 with yellow subtitles.",
   "whyItWorks": "Nostalgia plus deadpan acting: the stiffness that would look like an AI mistake becomes the joke.",
   "formats": [
    "Deadpan skit with one calm character",
    "\"Jobless uncle\" POV",
    "Nostalgic memory of 2003",
    "Country stereotype comedy"
   ],
   "tools": [
    "Seedream / Nano Banana for the character still",
    "Seedance 2.5 or Kling for talking shots",
    "Claude + Blender or three.js for the code route",
    "Remotion for 4:3 frame, subtitles and grain"
   ],
   "difficulty": "Medium",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: early-2000s console game cutscene\nOriginal low-poly people with stiff faces and mitten-like hands. Very few polygons, blurry low-resolution painted textures, thick fog, simple lighting and a soft glow on lamps. Show a 4:3 picture in the middle with black bars above and below, made at 480p and scaled up, at 15 frames per second. Stiff movement, long awkward pauses and a completely serious mood.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nThe slow part of animation is drawing a whole 3D world again for every frame. Do not do that.\n- Backgrounds: use Blender (EEVEE, run from the command line) to make ONE still picture per place, a little bigger than the video so there is room to move. Use the same place again in later scenes. If the light changes, make a second picture of the same place with different light and fade between them. If Blender is not installed, tell me, and offer to paint the backgrounds in code instead.\n- Make Blender scripts fast: create each shape once with bmesh and share its mesh between copies. Do not call bpy.ops for hundreds of objects.\n- Characters: make the body parts once as pictures with a clear background in Blender (body, head, arms, legs, and 3 or 4 different faces), then move them like paper puppets in 2D by turning, sliding and swapping them. Use stiff, simple poses at 15 frames per second. That is correct for this style.\n- Movement: put everything together in Remotion (it needs Node.js). Give each background a slow zoom or slide, and slide a few near objects faster in front of it so the picture feels deep. Add small moving things such as blinking lights, smoke, rain or dust.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: early-2000s console game cutscene\nOriginal low-poly people with stiff faces and mitten-like hands. Very few polygons, blurry low-resolution painted textures, thick fog, simple lighting and a soft glow on lamps. Show a 4:3 picture in the middle with black bars above and below, made at 480p and scaled up, at 15 frames per second. Stiff movement, long awkward pauses and a completely serious mood.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (BEST LOOKING)\nUse Blender from the command line with a Python script and the EEVEE renderer, then ffmpeg to join the frames into an MP4. If Blender or ffmpeg is missing, stop and tell me how to install it.\n- Round every edge with bevels and use smooth shading. Plain cubes and spheres with no detail are not finished.\n- Light it with one warm main light, one cooler fill light and one light from behind. Fill the background, so nothing floats in empty space.\n- Keep the main character or object large and in the upper two thirds of the picture, with faces towards the camera.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n- Change the camera distance or angle between scenes.\n\nCHECK YOUR WORK\n1. Render 2 small test frames per scene and look at them. Fix anything hidden, cut off, too dark, floating or passing through something else.\n2. Render the whole video small and fast, then look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Only then render at full size, in the background. This can take 30 minutes for a short video and hours for a long one, so tell me how long you expect before you start.\n4. Look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "@3ddamien: \"Good deal.\" 4.6M plays, two more at 1.5M and 1.2M, all posted on one day.",
     "url": "https://www.tiktok.com/@3ddamien/video/7716331063080930593",
     "date": "posted 2026-12-06, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Dan Kieft course built around a \"viral PS1 style video\": 224K views in eight days.",
     "url": "https://www.youtube.com/watch?v=FIBjaWuGSI8",
     "date": "2026-12-21",
     "quality": "measured"
    },
    {
     "claim": "At least eight separate PS2/PS1 how-to videos were published in November and December 2026; one says the look is \"blowing up on Instagram and TikTok right now\".",
     "url": "https://www.youtube.com/watch?v=-wavzkR6JWw",
     "date": "2026-12-22",
     "quality": "tutorial creators (self-interested)"
    },
    {
     "claim": "Hashtags are still small: #ps1graphics 34.4M views, #ps2aesthetic 17.9M, #ps2animation 33 videos. Many posts carry no style tag.",
     "url": "https://www.tiktok.com/tag/ps1graphics",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "The original PS2 photo filter peaked in March 2024; the talking-cutscene version is a newer wave.",
     "url": "https://knowyourmeme.com/memes/ai-ps2-filter",
     "date": "2024",
     "quality": "reference (read through search summary)"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/GvPs8R_koR8",
     "videoId": "GvPs8R_koR8",
     "title": "I waited two years for that!",
     "author": "3dDamien",
     "views": "941 views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/GvPs8R_koR8.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/YEGiOsZnJTo",
     "videoId": "YEGiOsZnJTo",
     "title": "The friend who takes all the pictures | PS2-style short film",
     "author": "No Autosave",
     "views": "1,419 views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/YEGiOsZnJTo.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/4DuzRfnCtBw",
     "videoId": "4DuzRfnCtBw",
     "title": "Four controllers, one couch, every Friday | PS2-style short film",
     "author": "No Autosave",
     "views": "13K views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/4DuzRfnCtBw.jpg"
    },
    {
     "platform": "TikTok",
     "url": "https://www.tiktok.com/@3ddamien/video/7716331063080930593",
     "videoId": "7716331063080930593",
     "title": "Good deal.",
     "author": "@3ddamien",
     "views": "4.6M views",
     "note": "Probably AI-made",
     "thumb": "thumbs/7716331063080930593.jpg"
    }
   ],
   "samples": {},
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js and Blender (both free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Blender and ffmpeg (both free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Early-2000s console game cutscene still, 4:3 frame centred in a vertical 9:16 image with black bars. An original low-poly young man with blurry painted skin texture, mitten-like hands and a stiff face sits in a dim internet cafe lit by old monitors. Baked lighting, low-resolution 256-pixel textures, visible polygon edges, thick distance fog, bloom on every lamp, 480p softness. No HUD, no logos, no text."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "Old video game cutscene acting. The character sits still for one second, turns the head stiffly to the camera and raises one eyebrow. The mouth moves in simple open and closed shapes, the hands do not bend. Slight texture wobble, slow robotic camera pan, 15 frames per second. Deadpan mood, 6 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write a 25-second skit as a cutscene from a 2003 console game. One very calm character reacts to one absurd modern problem. 5 shots, short deadpan subtitle lines, long awkward pauses, and an ending that looks like a mission has started. For each shot give the camera angle and one stiff animation. Topic: [your topic]."
    }
   ]
  },
  {
   "id": "paper-cutout",
   "name": "Paper cutout stories",
   "nav": "Paper cutout",
   "look": "Flat characters on textured paper with scissor-cut edges, jointed like puppets, and captions on torn paper strips; a cousin style shows hands pulling printed story strips.",
   "whyItWorks": "Handmade texture stands out from glossy AI video, and the simple puppet motion keeps attention on the story.",
   "formats": [
    "Folk tale with a twist",
    "Emotional school or family story in parts",
    "Pull-the-strip photo story",
    "Collage-style news explainer"
   ],
   "tools": [
    "Claude or Gemini writing SVG / canvas puppets",
    "Remotion",
    "Image model for paper textures and character parts"
   ],
   "difficulty": "Easy",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: paper cutout puppet show\nEverything is cut from textured paper: people with round heads and jointed arms, hills, houses, clouds and a paper moon. White scissor-cut edges, visible paper grain and a small soft shadow under every layer. Warm lamp light from one side. Movement is slightly jerky, as if moved by hand.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nMake everything in Remotion (it needs Node.js) with SVG, canvas and simple shapes. No 3D program is needed.\n- Draw each place once as 3 to 5 layers, and use the same places again in later scenes. Move the layers at different speeds so the picture feels deep.\n- Characters: make jointed paper puppets. Parts only turn at the joints, and the pose changes 12 times per second.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n- Avoid big blurs and heavy filters on every frame, because they make the export slow.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: paper cutout puppet show\nEverything is cut from textured paper: people with round heads and jointed arms, hills, houses, clouds and a paper moon. White scissor-cut edges, visible paper grain and a small soft shadow under every layer. Warm lamp light from one side. Movement is slightly jerky, as if moved by hand.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (BEST LOOKING)\nMake everything in Remotion (it needs Node.js) with SVG, canvas and code-made textures.\n- Draw every scene new, with at least 6 layers, rich small details, real-looking texture and shadows between the layers.\n- Give every character its own full set of poses and faces, with smooth in-between drawings where the style allows it.\n- Light, weather and shadows change with the story. Something must move in every second. Characters blink. Hold an important moment for at least half a second.\n- Change the camera distance or angle between scenes.\n\nCHECK YOUR WORK\n1. Look at 3 still frames per scene and compare them with the style above. Redraw anything that looks plain, hidden or cut off.\n2. Export the whole video small and look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Export at full size, then look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "NamanRenders: 150.8M channel views, 60 videos; December Shorts at 13M, 9.1M, 8.9M and 6.8M. The biggest ones borrow TV cartoon characters.",
     "url": "https://www.youtube.com/@iamnamang/about",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Its folk-tale Short (King Vikram and Betaal) reached 1.38M in six days.",
     "url": "https://www.youtube.com/watch?v=190a128DeZI",
     "date": "posted 2026-12-23, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "People Story paper-strip Short: 2.44M in four days, with a YouTube AI disclosure.",
     "url": "https://www.youtube.com/watch?v=GeDfNg2c82s",
     "date": "posted 2026-12-25, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Tutorials copying it: 64.7K views in seven days for one, 22.5K in two days for another.",
     "url": "https://www.youtube.com/watch?v=RFoFg4lYmvc",
     "date": "2026-12",
     "quality": "measured"
    },
    {
     "claim": "#paperanimation: 550M views, 9.1K videos, all-time and mostly not AI.",
     "url": "https://www.tiktok.com/tag/paperanimation",
     "date": "2026-12-29",
     "quality": "measured"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/190a128DeZI",
     "videoId": "190a128DeZI",
     "title": "Chaubees kahaniyan, aur har baar wahi ped 🌙Bachpan mein lagta tha Betaal bhaag jaata hai.",
     "author": "NamanRenders",
     "views": "1.4M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/190a128DeZI.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/2F6oEy0idr0",
     "videoId": "2F6oEy0idr0",
     "title": "Poori raat barf jaise paani mein, sirf ek diye ke sahare 🪔",
     "author": "NamanRenders",
     "views": "297K views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/2F6oEy0idr0.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/_zULAjg1dgU",
     "videoId": "_zULAjg1dgU",
     "title": "❤️‍🩹💔🖤",
     "author": "People Story",
     "views": "887K views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/_zULAjg1dgU.jpg"
    }
   ],
   "samples": {},
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js (free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Node.js (free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Vertical 9:16 paper cutout scene. An original boy with a round paper head, jointed paper arms and visible white scissor-cut edges stands on layered textured paper hills under a paper moon, holding a paper laptop. Each layer casts a small real shadow, watercolour paper grain, warm lamp light from the left. No text."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "Paper puppet animation at 12 frames per second. The boy opens the paper laptop and a flock of tiny paper birds flies out and circles the moon. Arms and legs rotate only at the joints, the hills slide slowly at different speeds, shadows move with each layer. Slight jerky handmade movement, 6 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write a 40-second paper puppet story: a folk tale with a modern twist. 7 shots, one narrated sentence each, simple enough for flat characters that only move at the joints. For each shot list the paper layers from back to front, what slides or rotates, and the few words that go on a torn-paper caption strip. Topic: [your topic]."
    }
   ]
  },
  {
   "id": "comic-ink",
   "name": "Comic-book true stories",
   "nav": "Comic book",
   "look": "Heavy black ink lines, flat vintage colours and big faces, with 3D camera moves through a drawn world.",
   "whyItWorks": "Every frame looks like a graphic-novel page, and the stories are true events with a clear turn.",
   "formats": [
    "True crime or survival",
    "Forgotten history",
    "Folk tale with a revenge twist",
    "Biology told as a war film"
   ],
   "tools": [
    "Image model repainting simple 3D frames",
    "Image-to-video (Kling, MAGI-2)",
    "Claude + three.js for camera blocking"
   ],
   "difficulty": "Hard",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: 1970s comic book\nThick, uneven black ink lines, flat teal, salmon and mustard colours, halftone dots and strong black shadows across faces. Dramatic camera angles, like panels of a graphic novel. Use flashes, smoke and jumping shadows for tension. No speech bubbles.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nMake everything in Remotion (it needs Node.js) with SVG, canvas and simple shapes. No 3D program is needed.\n- Draw each place once as 3 to 5 layers, and use the same places again in later scenes. Move the layers at different speeds so the picture feels deep.\n- Characters: draw a few strong poses for each scene and switch between them 12 times per second or less. Use camera moves, flashes and shadows for drama.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n- Avoid big blurs and heavy filters on every frame, because they make the export slow.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: 1970s comic book\nThick, uneven black ink lines, flat teal, salmon and mustard colours, halftone dots and strong black shadows across faces. Dramatic camera angles, like panels of a graphic novel. Use flashes, smoke and jumping shadows for tension. No speech bubbles.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (BEST LOOKING)\nMake everything in Remotion (it needs Node.js) with SVG, canvas and code-made textures.\n- Draw every scene new, with at least 6 layers, rich small details, real-looking texture and shadows between the layers.\n- Give every character its own full set of poses and faces, with smooth in-between drawings where the style allows it.\n- Light, weather and shadows change with the story. Something must move in every second. Characters blink. Hold an important moment for at least half a second.\n- Change the camera distance or angle between scenes.\n\nCHECK YOUR WORK\n1. Look at 3 still frames per scene and compare them with the style above. Redraw anything that looks plain, hidden or cut off.\n2. Export the whole video small and look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Export at full size, then look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "Zelva Studio: 54.5K subscribers and 17.9M views from only 23 videos.",
     "url": "https://www.youtube.com/@ZelvaStudio/about",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "\"How a Chinese Spy Destroyed An Empire\" 2.68M; \"He Paid To Feed His Killers\" 2.61M; best video found 3.97M. Late-December uploads are lower, 44K to 221K.",
     "url": "https://www.youtube.com/watch?v=IigjG_pH2vM",
     "date": "posted 2026-11-28, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Tutorial naming Zelva and Rick Clips as the styles to copy: 1.39M views in three weeks.",
     "url": "https://www.youtube.com/watch?v=JmR5zS42Bt8",
     "date": "2026-12",
     "quality": "measured"
    },
    {
     "claim": "Wars Too Small to See, a related ink look: 3.7M views since 2026-11-14.",
     "url": "https://www.youtube.com/@warstoosmalltosee/about",
     "date": "2026-12-29",
     "quality": "measured"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/IigjG_pH2vM",
     "videoId": "IigjG_pH2vM",
     "title": "How a Chinese Spy Destroyed An Empire 💋",
     "author": "Zelva",
     "views": "2.7M views",
     "note": "Partly AI-made",
     "thumb": "thumbs/IigjG_pH2vM.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/J7AQB3W_VWY",
     "videoId": "J7AQB3W_VWY",
     "title": "He Paid To Feed His Killers 🤔",
     "author": "Zelva",
     "views": "2.6M views",
     "note": "Partly AI-made",
     "thumb": "thumbs/J7AQB3W_VWY.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/4dQZZ1sYVwY",
     "videoId": "4dQZZ1sYVwY",
     "title": "How He Won the Impossible Medal Twice 🎖️",
     "author": "Zelva",
     "views": "1.3M views",
     "note": "Partly AI-made",
     "thumb": "thumbs/4dQZZ1sYVwY.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/QFZbo47WDSU",
     "videoId": "QFZbo47WDSU",
     "title": "It's only a paper cut 🎁",
     "author": "Wars Too Small to See",
     "views": "478K views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/QFZbo47WDSU.jpg"
    }
   ],
   "samples": {},
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js (free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Node.js (free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Vertical 9:16 graphic-novel panel. An original middle-aged inventor drawn with heavy, uneven black ink lines leans over a sparking machine at night. Flat muted teal, salmon and mustard colours, halftone shading, 1970s printed-comic texture, strong shadows across the face. No text, no speech bubbles."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "The camera pushes past hanging wires toward the inventor's face with 2.5D parallax. The eyes widen, sparks flash and throw hard black shadows, smoke drifts. Limited animation, drawn on twos, and the ink lines stay thick and steady. 5 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write a 50-second true story told like a graphic novel. Open on the most tense moment, go back to explain how it began, then show the turn and the result. 8 panels, one narrated sentence each. For each panel give the camera distance, the expression, the main shadow shape and what moves. Use only documented facts and list the sources. Topic: [your topic]."
    }
   ]
  },
  {
   "id": "pixel-8bit",
   "name": "8-bit pixel art",
   "nav": "Pixel art",
   "look": "Chunky square pixels, limited colours and old arcade lettering, animated as tiny looping scenes or machine diagrams.",
   "whyItWorks": "Very short, satisfying loops with a small question to answer, and sound that matches each movement.",
   "formats": [
    "15-second wordless mini story",
    "How an engine works",
    "What happens inside your body",
    "Puzzle or odd-one-out"
   ],
   "tools": [
    "Claude writing canvas / SVG pixels",
    "Remotion",
    "Aseprite for clean-up"
   ],
   "difficulty": "Easy",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: 16-bit pixel art\nChunky pixels from a small 135x240 picture, at most 24 colours in the whole video, clear outlines and simple round characters. Rich little places with stars, windows, plants and glowing screens. Everything lines up with the pixel grid and nothing is blurred.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nMake everything in Remotion (it needs Node.js) with SVG, canvas and simple shapes. No 3D program is needed.\n- Draw each place once as 3 to 5 layers, and use the same places again in later scenes. Move the layers at different speeds so the picture feels deep.\n- Characters: draw small sprites with 2 to 4 poses each. Work on a 135x240 canvas, move by whole pixels at 12 frames per second, then scale up 8 times with no smoothing.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n- Avoid big blurs and heavy filters on every frame, because they make the export slow.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: 16-bit pixel art\nChunky pixels from a small 135x240 picture, at most 24 colours in the whole video, clear outlines and simple round characters. Rich little places with stars, windows, plants and glowing screens. Everything lines up with the pixel grid and nothing is blurred.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (BEST LOOKING)\nMake everything in Remotion (it needs Node.js) with SVG, canvas and code-made textures.\n- Draw every scene new, with at least 6 layers, rich small details, real-looking texture and shadows between the layers.\n- Give every character its own full set of poses and faces, with smooth in-between drawings where the style allows it.\n- Light, weather and shadows change with the story. Something must move in every second. Characters blink. Hold an important moment for at least half a second.\n- Change the camera distance or angle between scenes.\n\nCHECK YOUR WORK\n1. Look at 3 still frames per scene and compare them with the style above. Redraw anything that looks plain, hidden or cut off.\n2. Export the whole video small and look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Export at full size, then look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "\"The Purple Crayon That Only Draws Spirals\" (The Sound Of Data): 9.8M views in two days; sister videos 2M to 4.4M.",
     "url": "https://www.youtube.com/watch?v=_HSZVBVQnB4",
     "date": "posted 2026-12-27, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Wonky Bits, same format on another channel: 2.2M in two days.",
     "url": "https://www.youtube.com/watch?v=tDAwppfAo6s",
     "date": "posted 2026-12-27, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "8BitEngineering: 16.0M channel views; Wankel engine Short 3.8M.",
     "url": "https://www.youtube.com/watch?v=IP7Ks7PzOvk",
     "date": "posted 2026-11-05, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "Several free \"8-bit\" AI skills and tutorials appeared in December 2026, most with under 30K views.",
     "url": "https://www.youtube.com/watch?v=BFmkmi3Q1U8",
     "date": "2026-12-07",
     "quality": "tutorial creators (self-interested)"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/_HSZVBVQnB4",
     "videoId": "_HSZVBVQnB4",
     "title": "The Purple Crayon That Only Draws Spirals 🐌 | Pixel Art",
     "author": "The Sound Of Data",
     "views": "9.8M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/_HSZVBVQnB4.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/tDAwppfAo6s",
     "videoId": "tDAwppfAo6s",
     "title": "The Pencil That Only Writes 8s | Pixel Art",
     "author": "Wonky Bits",
     "views": "2.2M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/tDAwppfAo6s.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/IP7Ks7PzOvk",
     "videoId": "IP7Ks7PzOvk",
     "title": "How A Wankel Rotary Engine Works⚙️",
     "author": "8BitEngineering",
     "views": "3.8M views",
     "note": "Creator does not say if AI was used",
     "thumb": "thumbs/IP7Ks7PzOvk.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/czLUbjyyoBY",
     "videoId": "czLUbjyyoBY",
     "title": "Claude turns one line into a pixel-art \"inside your body\" reel",
     "author": "Nikhil",
     "views": "2,701 views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/czLUbjyyoBY.jpg"
    }
   ],
   "samples": {},
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js (free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Node.js (free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Vertical 9:16 pixel art, 16-bit console look, crisp square pixels, 24-colour palette. A tiny robot with big blinking eyes sits at a desk under a starry window beside a glowing computer and a stack of paper. Chunky dithering in the shadows, cosy purple and orange light, flat side view. No text, no blur, no smooth gradients."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "Looping pixel animation at 12 frames per second. The robot feeds a sheet of paper into the computer, the screen flashes, and the sheet comes out as a small star that floats up to the window. The robot blinks and starts again. Locked camera, whole-pixel movement only, last frame matches the first, 5 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write a 15-second wordless pixel-art loop about one object with one strange power. Shot 1 shows the power, shots 2 and 3 use it in a bigger way each time, shot 4 is a surprise that leads back to shot 1. For each shot give the action, the 4 main colours and an 8-bit sound effect. Topic: [your topic]."
    }
   ]
  },
  {
   "id": "cozy-anime-village",
   "name": "Cosy anime village",
   "nav": "Cosy anime",
   "look": "Soft painted backgrounds, moonlit fields, rain and home cooking in a warm classic-anime look.",
   "whyItWorks": "Nostalgia and calm sound: people watch as if it were a childhood memory.",
   "formats": [
    "Summer night in the village",
    "Slow cooking with natural sound",
    "Building a small hut",
    "Before-and-now childhood memory"
   ],
   "tools": [
    "Image model for the painted still",
    "Image-to-video with small motion",
    "Rain, cricket and cooking sounds"
   ],
   "difficulty": "Easy",
   "agent": {
    "light": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: calm hand-painted anime\nSoft painted backgrounds with a light paper texture, big evening clouds, warm windows and lots of nature. Gentle colours and slow movement: drifting clouds, swaying leaves, fireflies and reflections in water. The mood matters more than the action, so the surprises are small and kind.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (LIGHTWEIGHT)\nMake everything in Remotion (it needs Node.js) with SVG, canvas and simple shapes. No 3D program is needed.\n- Draw each place once as 3 to 5 layers, and use the same places again in later scenes. Move the layers at different speeds so the picture feels deep.\n- Characters: keep them small and calm, with 2 or 3 gentle movements such as breathing, blinking or hair in the wind.\n- Something must move in every second. Give movements a small wind-up and a soft stop. Characters blink. Hold an important moment for at least half a second.\n- Avoid big blurs and heavy filters on every frame, because they make the export slow.\n\nCHECK YOUR WORK\n1. Before exporting, look at 2 still frames per scene. Fix anything hidden, cut off, too dark or floating.\n2. Export a small, fast version and look at 2 frames per second. Fix movement mistakes and jokes that go by too quickly.\n3. Export the full-size video once, then check one frame from every scene.\nDo not spend time on tiny details. Good and finished is better than perfect.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models.",
    "heavy": "My topic: [your topic]\nLength: {LENGTH}\n\nMake a vertical animated video about my topic. Size 1080x1920, 30 frames per second, {SOUND}. Work in two steps, and do not start step 2 until I say yes.\n\nSTEP 1: SHOW ME PICTURES FIRST\nPlan the story as about {SCENES} scenes. Then make {PREVIEW} finished still pictures from different parts of the story, always including the first moment and the ending, using the same characters, places and colours the video will have. Put them together in one image called preview.png, open it or show it to me, and list all the scenes with one short sentence each.{SCRIPT} Then STOP and ask me: \"Do you like this? Say yes to make the full video, or tell me what to change.\" If I ask for changes, make them, show me again and ask again.\n\nSTEP 2: MAKE THE FULL VIDEO, ONLY AFTER I SAY YES\nKeep the look of the pictures I approved. Follow the instructions below and save the result as final.mp4.\n\nSTYLE: calm hand-painted anime\nSoft painted backgrounds with a light paper texture, big evening clouds, warm windows and lots of nature. Gentle colours and slow movement: drifting clouds, swaying leaves, fireflies and reflections in water. The mood matters more than the action, so the surprises are small and kind.\n\nSTORY\nStart with the most surprising moment in the first 2 seconds. After that, something new must happen every 4 to 6 seconds: a new problem, a new place or a joke that gets bigger. End with a funny or clear twist. Someone with the sound off must understand it.\n\nHOW TO MAKE IT (BEST LOOKING)\nMake everything in Remotion (it needs Node.js) with SVG, canvas and code-made textures.\n- Draw every scene new, with at least 6 layers, rich small details, real-looking texture and shadows between the layers.\n- Give every character its own full set of poses and faces, with smooth in-between drawings where the style allows it.\n- Light, weather and shadows change with the story. Something must move in every second. Characters blink. Hold an important moment for at least half a second.\n- Change the camera distance or angle between scenes.\n\nCHECK YOUR WORK\n1. Look at 3 still frames per scene and compare them with the style above. Redraw anything that looks plain, hidden or cut off.\n2. Export the whole video small and look at every third frame. Fix movement mistakes and jokes that go by too quickly.\n3. Export at full size, then look at one frame per second of the finished MP4.\n\n{VOICE}Use original characters only. No logos and no written words in the picture. Simple symbols, such as a coin, a battery or a Wi-Fi sign, are fine. Leave the bottom quarter calm, because captions go there. Build everything yourself with code, with no paid tools and no downloaded pictures or 3D models."
   },
   "evidence": [
    {
     "claim": "\"90s Indian Village Summer Nights\": 13.7M views.",
     "url": "https://www.youtube.com/watch?v=jnDI6TuLAgs",
     "date": "posted 2026-11-04, read 2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "GHIBLI STYLE STUDIO: 124.8M channel views since 2026-05-17; one 9-minute video has 57.2M.",
     "url": "https://www.youtube.com/@GHIBLISTYLESTUDIO/about",
     "date": "2026-12-29",
     "quality": "measured"
    },
    {
     "claim": "#ghiblistyle: 932M views, 51K videos, all-time (the photo trend was 2025).",
     "url": "https://www.tiktok.com/tag/ghiblistyle",
     "date": "2026-12-29",
     "quality": "measured"
    }
   ],
   "examples": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/jnDI6TuLAgs",
     "videoId": "jnDI6TuLAgs",
     "title": "90s Indian Village Summer Nights 🌙 Sleeping Under Moonlight Ghibli ASMR",
     "author": "The Dreamy Days",
     "views": "13.7M views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/jnDI6TuLAgs.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/ceZmRDfMkvI",
     "videoId": "ceZmRDfMkvI",
     "title": "Building a Tree Hut to Protect the Peanut Farm 🥜🌳 | Ghibli Village Life | AI ASMR",
     "author": "Ghibly Village Kitchen",
     "views": "4.7M views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/ceZmRDfMkvI.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/shorts/qOSh_2VWCvM",
     "videoId": "qOSh_2VWCvM",
     "title": "🌿 90s Village Life in Ghibli Style ✨",
     "author": "MADHUR AI GHIBLI",
     "views": "104K views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/qOSh_2VWCvM.jpg"
    },
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/watch?v=rjCs46RuxWw",
     "videoId": "rjCs46RuxWw",
     "title": "Building a Tree House to Protect Watermelons | Ghibli Village Life",
     "author": "GHIBLI STYLE STUDIO",
     "views": "57.2M views",
     "note": "Says it is AI-made",
     "thumb": "thumbs/rjCs46RuxWw.jpg"
    }
   ],
   "samples": {},
   "needs": {
    "light": "For agents that can run programs, such as Claude Code or Codex. You need Node.js (free).",
    "heavy": "For agents that can run programs, such as Claude Code or Codex. You need Node.js (free)."
   },
   "prompts": [
    {
     "label": "1. Make the picture (image AI)",
     "text": "Vertical 9:16 hand-painted anime background. A Cambodian stilt house beside a flooded rice field at dusk, a girl sitting on the steps, sugar palms against big evening clouds, fireflies over the water, warm light in the window. Soft gouache texture, gentle colours, calm nostalgic mood. Original characters. No text."
    },
    {
     "label": "2. Make it move (video AI)",
     "text": "Very small, calm movement. Clouds roll slowly, palm leaves sway, fireflies drift and reflect in the water, and the girl lights a paper lantern and looks up. Slow camera drift to the right, no cuts, hand-painted look stays steady. Sound of crickets and light wind, 8 seconds."
    },
    {
     "label": "3. Write the story (Claude or ChatGPT)",
     "text": "Write a 30-second slow village memory with almost no narration. 5 shots from late afternoon to night: weather, food, family, a small surprise, sleep. For each shot give the painted background, one small movement and the natural sounds. End on one line that makes people want to share it with their family. Topic: [your topic]."
    }
   ]
  }
 ],
 "top5": [
  {
   "id": "blocky-town",
   "rank": 1,
   "reason": "Largest measured numbers of any style here: one post at 121.7M, 8.92B hashtag views across 728K videos, plus several YouTube channels in the hundreds of millions.",
   "confidence": "high that it was the biggest in Nov-Dec 2026; low that it is still growing (recent posts by its leaders are far lower and one tracker calls it late)",
   "hook": "\"In this town, nobody is allowed to think. Everyone must ask the AI first... except me.\" Blocky crowd freezes, one character turns around.",
   "risk": "Roblox trademark: its June 2022 creator FAQ allows avatar videos and ad revenue on social media, but not logos or merchandise. Use original blocky characters and avoid the name and logo. Copying the same \"In this town\" script risks YouTube's generic/template rule. Label it as AI-generated when posting if a video model made the picture; TikTok's current wording for cartoon-style AI could not be read, so labelling is the safe choice.",
   "short": "One TikTok reached 121.7M plays and #inthistown has 8.9B views. It peaked in November, so it may be cooling."
  },
  {
   "id": "stick-3d-explainer",
   "rank": 2,
   "reason": "One channel has 525.6M views, single Shorts reach 37.7M, and its look drives tutorials near 2M views and an 8K-star GitHub project.",
   "confidence": "high on popularity; medium on how much of the original is AI-made",
   "hook": "A stick character pulls one cable in a giant server room and every light dies: \"This one cable can switch off your AI.\"",
   "risk": "Low trademark risk with your own character. Do not copy Ricks Clips scripts or character designs; many near-identical copies exist, which is what YouTube's template rule targets.",
   "short": "Ricks Clips has 525.6M channel views with this look, and its top Short has 37.7M."
  },
  {
   "id": "fruit-drama",
   "rank": 3,
   "reason": "Biggest hashtag footprint of the clearly AI-made styles (38.3B on #fruitstory) and still producing multi-million posts in November and December.",
   "confidence": "high on scale; medium on current momentum, since press coverage peaked in spring 2026",
   "hook": "A mango in a suit reads a phone at dinner: \"You asked the AI about me?\" Freeze, then your topic.",
   "risk": "Closest to the \"AI slop\" label. YouTube's July 2026 policy excludes template-based and distress-bait content from monetisation. Avoid humiliation, violence and sexual plots. Label it as AI-generated when posting if a video model made the picture; TikTok's current wording for cartoon-style AI could not be read, so labelling is the safe choice.",
   "short": "The biggest hashtag of the clearly AI-made styles: #fruitstory has 38.3B views."
  },
  {
   "id": "clay-village",
   "rank": 4,
   "reason": "Two Shorts near 28M views each in mid-December and two channels with 251M and 365M views, most of them carrying an AI disclosure.",
   "confidence": "medium-high; the biggest examples found are South Asian channels, so reach in Cambodia is untested",
   "hook": "A clay grandmother cooks; a tiny clay robot steals her spoon and says, \"I can cook better than you.\"",
   "risk": "Animal-in-danger plots can fall under YouTube's \"off-putting\" category. Say it is AI rather than implying real handmade clay. Label it as AI-generated when posting if a video model made the picture; TikTok's current wording for cartoon-style AI could not be read, so labelling is the safe choice.",
   "short": "Two Shorts from mid-December have 29.0M and 27.6M views, both labelled as AI."
  },
  {
   "id": "cutaway-3d",
   "rank": 5,
   "reason": "Separate TikTok accounts repeatedly pass 2M to 11M, including 5.2M in four days on a 25 December post, and the topic suits AI/tech best.",
   "confidence": "medium; strong recent views, but whether the leading accounts use AI is not stated",
   "hook": "A phone splits open in mid-air and the camera dives into the chip: \"Your question travels this far in one second.\"",
   "risk": "Factual errors are the main risk: check every claim shown. Avoid brand logos on devices. Lowest policy risk of the five if the script is original.",
   "short": "Separate TikTok accounts pass 2M to 11M views with it, and it suits AI and tech topics best."
  }
 ],
 "caveats": [
  "Views were read on 29 December 2026 and change every day. Hashtag totals are all-time and include videos made without AI.",
  "The top 5 is a judgement from these numbers. No platform publishes a ranking of AI animation styles.",
  "Popularity in Cambodia was not measured, and Instagram was not checked directly.",
  "PS1 / PS2 low-poly is just outside the top 5 because its measured views are smaller, but it is new and growing among creators.",
  "The five “Best looking” sample videos are real results from 29 December 2026. A fresh Claude Code agent (Opus 5.6) got an earlier version of each prompt with the topic shown under the video. Each one took about 40 to 60 minutes for 9 to 10 seconds, with five running together on one graphics card (RTX 5060 Ti).",
  "The lightweight stick figure sample is one real test from 30 December 2026. On the same computer, making the background pictures and exporting the finished 10 seconds took under a minute. Planning, writing the code and fixing mistakes took longer than that, and will be different for every agent.",
  "The lightweight prompts for the other nine styles, the “Best looking” prompts for PS1 / PS2, paper cutout, comic book, pixel art and cosy anime, the show-me-pictures-first step, and videos longer than 10 seconds have not been tested yet.",
  "The free AI voice uses edge-tts, an unofficial tool for the online voices in Microsoft Edge. On 30 December 2026 we checked that it makes Khmer and English speech. It could stop working one day, and we have not checked its rules for ads or paid work. The sample videos have no voice, and the voice steps have not been tested in a full video yet.",
  "Your result will be different every time, and other AI agents or smaller models may do worse. The step-by-step picture and video prompts have not been tested either.",
  "TikTok sometimes refuses to play its videos on other sites. If that happens, use the link on the clip to open it on TikTok.",
  "The example clips belong to their creators. Use them as reference, not inside your own video."
 ]
};
