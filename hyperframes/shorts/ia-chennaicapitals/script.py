# Indica Atlas Week 5, W5-05 Chennai capitals: four foreign capitals are closer to Chennai than Delhi is. Sequel to
# ia-capitals (same 1,756 km). Research: docs/geo/research/W5-05-chennaicapitals (lite gate CLEARED 10 Dec 2026; G6 was a
# re-check by the researcher, not a separate verifier). Script approved by AK on 10 Dec 2026 ("Approved, build it", as
# written). First Week 5 Short in the 3D paper look (AK 10 Dec: "Try Paper Cut out 3D for Indica Atlas", W5-05 picked).
# Claims: C001 Chennai-Delhi 1,756 km (OSM; NE 1,754); C002 Sri Lanka's capital (Kotte, Colombo commercial) under 700 km;
# C003 Male about 1,240; C004 Dhaka about 1,590; C005 Kathmandu inside by 45 (NE) / 48 (OSM) km; C006 exactly four
# (scan of every Natural Earth national capital within 2,000 km); C007 quiz: Naypyidaw about 1,845, Thimphu about 1,870
# (pinned comment only). Straight-line distances, city point to city point. Not sensitive; India's full official outline,
# neighbours from Natural Earth's India-view edition; Pakistan and China not drawn. AK 7 Dec: no source lines on screen,
# minimal text. AK 9 Dec: map scenes and cutaways in turn. "Thimpu" is spelt for the voice only.
S["ia-chennaicapitals"] = dict(
    channel="Indica Atlas", lang="en-IN", series="Not Where You Think", pause=0.2,
    title="4 foreign capitals are closer to Chennai than Delhi",
    send="From Chennai, Dhaka and Kathmandu are nearer than India's capital.",
    beats=[
        # C006
        ("b1", [("Four foreign capitals are closer to Chennai than Delhi is.", "*Four* foreign capitals are closer to *Chennai* than *Delhi* is."),
                ("Can you name them?", "Can you *name them?*")],
         {"four": "Four foreign", "name": "Can you"}),
        # C001
        ("b2", [("Draw a circle around Chennai, as wide as the trip to Delhi:", "Draw a *circle* around Chennai, as wide as the trip to *Delhi:*"),
                ("seventeen hundred and fifty-six kilometres, as the crow flies.", "*1,756 km,* as the crow flies.")],
         {"circle": "Draw a circle", "wide": "as wide", "km": "seventeen hundred", "crow": "as the crow"}),
        # C002, C003, C004
        ("b3", [("The easy one: Sri Lanka's capital, under seven hundred.", "The easy one: *Sri Lanka's* capital, under *700.*"),
                ("Then Malé, in the Maldives.", "Then *Malé,* in the Maldives."),
                ("Then Dhaka, in Bangladesh.", "Then *Dhaka,* in Bangladesh.")],
         {"lk": "The easy one", "lk2": "Sri Lanka's", "mv": "Then Malé", "bd": "Then Dhaka"}),
        # C005
        ("b4", [("And a photo finish: Kathmandu.", "And a *photo finish:* Kathmandu."),
                ("It beats Delhi by about forty-five kilometres.", "It beats Delhi by about *45 km.*")],
         {"photo": "And a photo", "ktm": "Kathmandu", "beat": "It beats", "km45": "forty-five"}),
        # C006
        ("b5", [("Four foreign capitals, closer to Chennai than India's own.", "*Four* foreign capitals, closer to Chennai than *India's own.*")],
         {"four2": "Four foreign", "own": "India's own"}),
        # loop -> b1; end quiz C007 (Naypyidaw), pinned only
        ("b6", [("So, guess: which is closer to Chennai, Naypyidaw or Thimpu?", "So, guess: which is closer to Chennai, *Naypyidaw or Thimphu?*")],
         {"end": "So, guess", "q": "Naypyidaw"}),
    ])
