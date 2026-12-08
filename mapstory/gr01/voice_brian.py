"""GW01 voice: ElevenLabs Brian on eleven_v3 (AK OK 8 Dec), voiced line by line, joined with set gaps.
Writes vo.mp3 and spans.json for timing.py. Run in a login shell so ELEVENLABS_API_KEY is set."""
import json, os, subprocess, urllib.request
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "voice_brian"); os.makedirs(OUT, exist_ok=True)
VOICE, MODEL, SR = "nPczCjzI2devNBz1zQrb", "eleven_v3", 44100
# (tag, spoken text, caption text, gap after in s)
LINES = [
    # FIG 01 hook
    ("[storytelling]", "In nineteen fifty-nine, India printed a new set of rupee notes.", "In 1959, India printed a new set of rupee notes.", 0.4),
    ("[storytelling]", "Same design as the old ones. Only the colour was different.", "Same design as the old ones. Only the colour was different.", 0.4),
    ("[serious]", "And by law, you could not spend them in India.", "And by law, you could not spend them in India.", 0.5),
    ("[curious]", "So who were they for?", "So who were they for?", 1.0),
    # FIG 02
    ("[storytelling]", "Across the sea, the Indian rupee had long been everyday money.", "Across the sea, the Indian rupee had long been everyday money.", 0.35),
    ("[storytelling]", "In Kuwait, Bahrain, Qatar, the Trucial States, and parts of Muscat.", "In Kuwait, Bahrain, Qatar, the Trucial States, and parts of Muscat.", 0.45),
    ("[storytelling]", "And banks there had a useful deal with the Reserve Bank of India.", "And banks there had a useful deal with the Reserve Bank of India.", 0.35),
    ("[storytelling]", "They could send rupee notes back to India, and get British pounds for them.", "They could send rupee notes back to India, and get British pounds for them.", 0.4),
    ("[amused]", "Rupees in. Pounds out.", "Rupees in. Pounds out.", 1.0),
    # FIG 03
    ("[serious]", "By the late nineteen-fifties, that deal had a leak.", "By the late 1950s, that deal had a leak.", 0.4),
    ("[serious]", "Gold was being smuggled into India.", "Gold was being smuggled into India.", 0.35),
    ("[serious]", "It was paid for in rupee notes, carried out of India the other way.", "It was paid for in rupee notes, carried out of India the other way.", 0.4),
    ("[storytelling]", "Those notes reached Gulf banks... and the banks sent them to the Reserve Bank for pounds.", "Those notes reached Gulf banks, and the banks sent them to the Reserve Bank for pounds.", 0.4),
    ("[serious]", "So smuggling was quietly draining India's reserves of foreign money.", "So smuggling was quietly draining India's reserves of foreign money.", 0.45),
    ("[serious]", "The Reserve Bank's own report put it plainly: there was no way to tell a smuggled note from an honest one.", "The Reserve Bank's own report put it plainly: there was no way to tell a smuggled note from an honest one.", 0.45),
    ("[serious]", "Same notes. Same banks. No way to sort them.", "Same notes. Same banks. No way to sort them.", 1.0),
    # FIG 04
    ("[storytelling]", "So in April nineteen fifty-nine, India decided to print new notes, just for the Gulf.", "So in April 1959, India decided to print new notes, just for the Gulf.", 0.4),
    ("[storytelling]", "Parliament passed the law by the end of the month.", "Parliament passed the law by the end of the month.", 0.4),
    ("[storytelling]", "Fives, tens and hundreds, plus a one-rupee note.", "Fives, tens and hundreds, plus a one-rupee note.", 0.4),
    ("[storytelling]", "Each one payable only at the Reserve Bank's office in Bombay.", "Each one payable only at the Reserve Bank's office in Bombay.", 0.5),
    ("[warmly]", "That's our riddle solved. Rupees made for the Gulf, not for India.", "That's our riddle solved. Rupees made for the Gulf, not for India.", 0.6),
    ("[storytelling]", "The Gulf got six weeks to swap its old notes, from the eleventh of May to the twenty-first of June.", "The Gulf got six weeks to swap its old notes, from the 11th of May to the 21st of June.", 0.4),
    ("[serious]", "After that, ordinary rupee notes from the Gulf could no longer be turned into pounds.", "After that, ordinary rupee notes from the Gulf could no longer be turned into pounds.", 0.5),
    ("[storytelling]", "Even Haj pilgrims going to Saudi Arabia got their own notes, with the word Haj printed on them.", "Even Haj pilgrims going to Saudi Arabia got their own notes, with the word \"Haj\" printed on them.", 0.5),
    ("[storytelling]", "A year later, the Reserve Bank reported much less smuggled gold coming in, and named the Gulf notes as one reason.", "A year later, the Reserve Bank reported much less smuggled gold coming in, and named the Gulf notes as one reason.", 1.0),
    # FIG 05
    ("[storytelling]", "But the Gulf would not use India's money for much longer.", "But the Gulf would not use India's money for much longer.", 0.45),
    ("[storytelling]", "Kuwait went first. On the first of April, nineteen sixty-one, it put its own dinar into circulation.", "Kuwait went first. On the 1st of April 1961, it put its own dinar into circulation.", 0.4),
    ("[storytelling]", "From that day, Kuwait could no longer send its Gulf notes back to the Reserve Bank.", "From that day, Kuwait could no longer send its Gulf notes back to the Reserve Bank.", 0.5),
    ("[storytelling]", "In July nineteen sixty-five, nine Gulf rulers met in Dubai.", "In July 1965, nine Gulf rulers met in Dubai.", 0.4),
    ("[storytelling]", "They agreed on a new currency, to replace what a British record called the Indian External Rupee.", "They agreed on a new currency, to replace what a British record called the \"Indian External Rupee\".", 0.4),
    ("[storytelling]", "Bahrain issued its first dinar that same year.", "Bahrain issued its first dinar that same year.", 0.7),
    ("[serious]", "Then, on the sixth of June, nineteen sixty-six, India changed the value of the rupee.", "Then, on the 6th of June 1966, India changed the value of the rupee.", 0.55),
    ("[serious]", "The day before, a US dollar cost about four rupees seventy-six.", "The day before, a US dollar cost about 4 rupees 76.", 0.35),
    ("[emphatic]", "Now it cost seven and a half.", "Now it cost seven and a half.", 0.5),
    ("[serious]", "Every rupee note, Gulf notes included, lost over a third of its value in dollars.", "Every rupee note, Gulf notes included, lost over a third of its value in dollars.", 0.6),
    ("[storytelling]", "Within months, Qatar and Dubai had a riyal of their own, according to Qatar's National Museum.", "Within months, Qatar and Dubai had a riyal of their own, according to Qatar's National Museum.", 0.4),
    ("[storytelling]", "In Oman, its central bank says, the Gulf Rupee circulated until nineteen seventy.", "In Oman, its central bank says, the Gulf Rupee circulated until 1970.", 1.0),
    # FIG 06
    ("[warmly]", "Eleven years of rupees, printed in India for the Gulf... and never meant to be spent at home.", "Eleven years of rupees, printed in India for the Gulf, and never meant to be spent at home.", 0.0),
]

def tts(text, path):
    if os.path.exists(path): return
    body = {"text": text, "model_id": MODEL, "voice_settings": {"stability": .5, "similarity_boost": .75}}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE}?output_format=mp3_44100_128", json.dumps(body).encode(),
                                 {"xi-api-key": os.environ["ELEVENLABS_API_KEY"], "Content-Type": "application/json"})
    open(path, "wb").write(urllib.request.urlopen(req, timeout=180).read())


def pcm(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def trim(x, db=-42, pad=0.04):
    win = int(0.01 * SR); n = len(x) // win
    lv = 20 * np.log10(np.sqrt((x[:n * win].reshape(n, win) ** 2).mean(1)) + 1e-9)
    on = np.nonzero(lv > db)[0]
    a = max(0, on[0] * win - int(pad * SR)); b = min(len(x), (on[-1] + 1) * win + int(pad * SR))
    return x[a:b]


if __name__ == "__main__":
    parts, spans, t = [], [], 0.0
    for i, (tag, say, cap, gap) in enumerate(LINES):
        p = f"{OUT}/l{i + 1:02d}.mp3"; tts(f"{tag} {say}", p)
        x = trim(pcm(p)); d = len(x) / SR
        spans.append([round(t + 0.04, 3), round(t + d - 0.04, 3), cap]); t += d + gap
        parts += [x, np.zeros(int(gap * SR), np.float32)]
        print(f"l{i + 1:02d} {d:5.2f}s  {cap}")
    y = np.concatenate(parts); y /= max(1.0, np.abs(y).max() / 0.95)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k",
                    os.path.join(HERE, "vo.mp3")], input=y.astype(np.float32).tobytes(), check=True)
    json.dump({"spans": spans, "duration": round(len(y) / SR, 3)}, open(os.path.join(HERE, "spans.json"), "w"), indent=1)
    print(f"total {len(y) / SR:.2f}s")
