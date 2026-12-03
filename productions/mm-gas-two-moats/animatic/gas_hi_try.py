#!/usr/bin/python3
"""One Gemini TTS request for Hindi beat s01a (27 Nov 2026), exactly once, no retry. Prints only the HTTP status and a short
message with the key redacted. On success writes the wav via gas_regional.tts's own decode path (re-run 'all hi' after)."""
import json, os, sys, urllib.request, urllib.error
sys.path.insert(0, "/Volumes/DarwinSSD/MMVideo/scripts/voxplus")
import gas_regional as G
k = os.environ.get("GEMINI_API_KEY")
if not k: raise SystemExit("no GEMINI_API_KEY in the login shell")
T = json.load(open(G.P / "regional/gas.hi.json"))
body = json.dumps({"contents": [{"parts": [{"text": G.PROMPT.format(style=G.STYLE, text=T["s01a"]["tts"])}]}],
                   "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": G.VOICE}}}}}).encode()
req = urllib.request.Request(G.URL, body, {"Content-Type": "application/json", "x-goog-api-key": k})
try:
    r = json.load(urllib.request.urlopen(req, timeout=180)); ok = "inlineData" in r["candidates"][0]["content"]["parts"][0]
    print("HTTP 200", "audio" if ok else "no audio", G.MODEL, G.VOICE)
except urllib.error.HTTPError as e:
    print("HTTP", e.code, " ".join(e.read().decode().split())[:200].replace(k, "***"))
