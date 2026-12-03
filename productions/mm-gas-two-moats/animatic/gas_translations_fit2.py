#!/usr/bin/python3
"""Pass 2 (after voicing, 27 Nov 2026): beats that still needed atempo > 1.12 after the pause fix (FITONLY report of
gas_regional_mix.py). Facts kept; each change appended to shorten_log.<lang>.md. Run after gas_translations.py and
gas_translations_fit.py (same folder), from /Volumes/DarwinSSD/MMVideo; then re-voice the listed keys with gas_regional_maya.py."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gas_translations as G
# key: (new text, what changed, facts check, measured need before)
TA = {
"s01b": ("அந்த கேஸால் ஒரு கம்பெனிக்குச் சாதனை இரண்டாம் காலாண்டு என்கிறது பெட்ரோநெட்.", "dropped 'கிடைத்தது' (got)", "record Q2 kept; 'Petronet says' kept", 1.15),
"s02a": ("இந்தியாவின் சொந்த கேஸ் போதாது, அதனால் நிறைய இறக்குமதி செய்கிறது.", "'இந்தியா போதுமான கேஸ் தானே தயாரிப்பதில்லை'->'இந்தியாவின் சொந்த கேஸ் போதாது'", "same meaning", 1.222),
"s02c": ("ஆனால் கப்பலில் உள்ள திரவத்தில் பஸ் ஓடாது. அதை இறக்கி, சேமித்து, சூடாக்கி கேஸாக்க வேண்டும்.", "dropped 'யாராவது' (someone) and 'மீண்டும்' (back)", "unload, store, warm into gas kept", 1.176),
"s03a": ("வாசல் பெட்ரோநெட்டுடையது. அதன் சொந்தக் கணக்கில், இந்தியாவின் இறக்குமதித் திறனில் சுமார் பாதி அதன் டெர்மினல்கள்.", "'வாசலை நடத்துவது'->'வாசல் ... உடையது'; dropped 'மொத்த' (all) and 'தான்'", "'on Petronet's own count' and 'about half' kept", 1.168),
"s03d": ("இதோ ஆச்சரியம். கடந்த ஆண்டு மறுவிற்பனைப் பாதையை விட டோல் பாதையில் அதிக கேஸ், ஆனால் வருவாயில் 7% தான். இது எங்கள் கணக்கு.", "dropped the verbs 'கையாண்டது' (handled) and 'கொண்டுவந்தது' (brought in)", "more gas, only 7% of revenue, last year, 'our arithmetic' kept", 1.174),
"s07a": ("அதே புயல் IGL-ஐயும் தாக்கியது. நீண்ட கால இறக்குமதி கேஸும் குறைந்தது என்கிறது IGL; ராஜுவின் பம்ப் ஓட, அன்றைய விலையில் ஸ்பாட் மார்க்கெட்டில் வாங்கியது.", "dropped 'லைனின் மறுமுனையில்' (down the line) and 'அதன்'", "same storm, long-term imports cut, spot at the day's price, 'IGL says' kept", 1.208),
"s09a": ("IGL-ஐ டெல்லியின் கேஸ் மோனோபொலி என்பார்கள். ரெகுலேட்டர் ஆவணங்கள் காட்டுவது இதைவிடக் குறுகிய ஒன்று: மற்ற விற்பனையாளர்களுடன் பைப்பைப் பகிர வேண்டாத குறுகிய கால பாதுகாப்பு, 2012-இல் முடிந்தது.", "dropped 'மக்கள்' (people) and 'அது' (it); 'குறுகிய ஒன்று'->'இதைவிடக் குறுகிய ஒன்று' (narrower, after the back-translation check); 'என்கிறார்கள்'->'என்பார்கள்'; joined the last sentence", "narrower than a monopoly, short protection from sharing pipes, ended 2012 kept", 1.22),
"s10c": ("ஒவ்வொரு புது வாடிக்கையாளரும், ராஜு போன்ற புது ஆட்டோவும், அதிக விலை கேஸில் ஓடுகிறது என்கிறது IGL: வரம்பைவிட நன்றாக மேலே புதிய இந்திய கேஸ், அதையும்விட வெகு மேலே ஸ்பாட் சரக்கு.", "dropped the opening 'அதனால்' (so); 'வரம்புக்கு நன்றாக மேல் விலையில்'->'வரம்பைவிட நன்றாக மேலே', 'அதற்கும் மிக மேல்'->'அதையும்விட வெகு மேலே' (back-translation check: idiomatic, far above stronger than well above); 'சரக்குகள்'->'சரக்கு'", "well above the cap, spot far above, 'IGL says' kept", 1.154),
"s11c": ("அடுத்த முறை ராஜு 86.98-க்கு நிரப்பும்போது, அதை நிர்ணயித்தது IGL. எவ்வளவு உயரலாம் என்பதை பெட்ரோல் தீர்மானித்தது. செலவை உலகம் தீர்மானித்தது.", "'அந்த எண்ணை'->'அதை'; 'அதன் செலவை'->'செலவை'", "86.98 kept", 1.162),
}
TE = {
"s02c": ("కానీ ఓడలోని ద్రవంతో బస్సు నడవదు. దాన్ని దించి, నిల్వ చేసి, వేడి చేసి గ్యాస్‌గా మార్చాలి.", "'నడపలేం'->'నడవదు'; dropped 'ఎవరో' (someone) and 'మళ్లీ' (back)", "unload, store, warm into gas kept", 1.244),
"s03a": ("గేటు పెట్రోనెట్‌ది. దాని సొంత లెక్క ప్రకారం, భారత దిగుమతి సామర్థ్యంలో దాదాపు సగం దాని టెర్మినల్సే.", "'గేటును నడిపేది'->'గేటు ...ది'; 'పెట్రోనెట్ సొంత'->'దాని సొంత'; dropped 'మొత్తం' (all)", "'on Petronet's own count' and 'about half' kept", 1.156),
"s09c": ("పంపులు కూడా ఎక్కువగా దానివి కావు. చాలావరకు ఆయిల్ కంపెనీలవే అని IGL సొంత గణాంకాలే చూపిస్తున్నాయి.", "dropped 'వాటిలో' (of them)", "mostly not its own, oil companies own most, IGL's own figures kept", 1.146),
"s10c": ("ప్రతి కొత్త కస్టమర్, రాజు లాంటి కొత్త ఆటో, ఖరీదైన గ్యాస్‌తో నడుస్తుందని IGL చెబుతోంది: పరిమితి కంటే చాలా ఎక్కువ ధరకు కొత్త దేశీ గ్యాస్, దానికంటే ఎంతో ఎక్కువకు స్పాట్ కార్గోలు.", "dropped the opening 'అందుకే' (so) and the second 'ప్రతి' (every); 'భారతీయ'->'దేశీ' (Indian/domestic); second step now 'ఎంతో ఎక్కువకు' so 'far above' is stronger than 'well above' (back-translation check)", "well above the cap, spot far above, 'IGL says' kept", 1.164),
}
if __name__ == "__main__":
    O = "out/productions/mm-gas-two-moats/final/regional/"
    for lang, fix in (("ta", TA), ("te", TE)):
        if not fix: continue
        p = f"public/voxplus/gastwomoats/regional/gas.{lang}.json"; d = json.load(open(p)); log = []
        for k, (t, what, facts, need) in fix.items():
            text = t
            for a, b in sorted(G.ACR[lang].items(), key=lambda x: -len(x[0])): t = re.sub(r"\b" + a + r"\b", b, t)
            tts = t
            for dg_sp in G.FIG[lang]:
                sp, dg = dg_sp; tts = tts.replace(dg, sp)
            assert not re.search(r"[A-Za-z0-9]", tts), (lang, k, tts)
            text = tts
            for sp, dg in G.FIG[lang]: text = text.replace(sp, dg)
            log.append(f"{k} (pass 2) | {len(d[k]['tts'])} → {len(tts)} | {what} (needed atempo {need} after the pause fix) | {facts}")
            d[k]["tts"] = tts; d[k]["text"] = text
        json.dump(d, open(p, "w"), ensure_ascii=False, indent=1)
        L = O + f"shorten_log.{lang}.md"; s = open(L).read()
        s = s.split("\n\n## Pass 2")[0].rstrip("\n")
        open(L, "w").write(s + "\n\n## Pass 2 (after voicing; beats that still needed atempo > 1.12 after the pause fix)\n\nbeat | chars | change | facts\n---|---|---|---\n" + "\n".join(log) + "\n")
        print(lang, len(log), "beats shortened (pass 2):", " ".join(fix))
