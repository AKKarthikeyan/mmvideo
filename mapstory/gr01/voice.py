"""BM10 voice: ElevenLabs George on eleven_v3, one take with emotion cues (AK's voice rule, 3 Dec).
Usage (login shell so ELEVENLABS_API_KEY is set): python3 voice.py [out.mp3]"""
import json, os, sys, urllib.request

VOICE, MODEL = "JBFqnCBsd6RMkjVDRZzb", "eleven_v3"
TEXT = (
    "[curious] In sixteen sixty-one, Bombay was signed away in a royal marriage treaty. "
    "Portugal's princess Catherine was marrying England's Charles the Second. "
    "Article eleven ceded him the port and island of Bombay. "
    "[serious] But the Viceroy in Goa refused to let go. "
    "He warned that India would be lost the day the English settled there. "
    "England only got the island in sixteen sixty-five... without Salsette. "
    "In sixteen sixty-eight, the king handed it to the East India Company. "
    "[amused] The rent? Ten pounds a year. "
    "And the Company could never sell it. "
    "[warmly] In sixteen eighty-seven, the Company moved its seat from Surat to Bombay. "
    "That island became Mumbai. All from a royal wedding in sixteen sixty-one."
)
out = sys.argv[1] if len(sys.argv) > 1 else "vo.mp3"
body = {"text": TEXT, "model_id": MODEL, "voice_settings": {"stability": .5, "similarity_boost": .75}}
req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128",
                             json.dumps(body).encode(), {"xi-api-key": os.environ["ELEVENLABS_API_KEY"],
                                                         "Content-Type": "application/json"})
open(out, "wb").write(urllib.request.urlopen(req, timeout=180).read())
print("wrote", out)
