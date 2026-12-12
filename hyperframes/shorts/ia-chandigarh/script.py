# Indica Atlas Week 5, W5-06 Chandigarh: the capital of two states, and of neither (Day 3 PM, India, flagged sensitive).
# Research: docs/geo/research/W5-06-chandigarh (lite gate CLEARED 10 Dec 2026; G6 was a re-check by the researcher, not a
# separate verifier). Script approved by AK on 10 Dec 2026 ("Approved, build it", as written). 3D paper look (the SEE
# column AK approved; AK 10 Dec: "Try Paper Cut out 3D for Indica Atlas").
# Claims: C001 capital of both Punjab and Haryana (Chandigarh district History page); C002 a Union Territory from
# 1 Nov 1966, its land ceased to form part of Punjab (Act s. 4, as quoted by the Punjab and Haryana High Court, CWP 1304/1969);
# C003 under the direct control of the Central Government; C004 planned as East Punjab's capital, foundation stone 1952;
# C005 about 115 sq km, touching Punjab and Haryana, inside neither (two outline sets); C007 quiz: Himachal Pradesh about
# 12 km away (11.6 / 12.1 km; pinned comment only). Sensitive: the voice states the map and the law and takes no side on
# either state's claim. "Punjab was split to make Haryana" is a short form (hill areas also went to Himachal; not said, to
# keep the quiz). AK 7 Dec: no source lines on screen, minimal text. AK 9 Dec: map scenes and cutaways in turn.
S["ia-chandigarh"] = dict(
    channel="Indica Atlas", lang="en-IN", series="Not Where You Think", pause=0.2,
    title="Punjab's capital isn't in Punjab",
    send="Two states share a capital that sits in neither of them.",
    beats=[
        # C001, C002
        ("b1", [("Punjab's capital isn't in Punjab.", "*Punjab's* capital isn't in *Punjab.*"),
                ("Haryana's capital isn't in Haryana.", "*Haryana's* capital isn't in *Haryana.*"),
                ("And it's the same city. How?", "And it's the *same city.* *How?*")],
         {"pb": "Punjab's capital", "hr": "Haryana's capital", "same": "And it's", "how": "How"}),
        # C005
        ("b2", [("This is Chandigarh.", "This is *Chandigarh.*"),
                ("A small patch of land, wedged between the two states,", "A small patch of land, *wedged between* the two states,"),
                ("and part of neither.", "and part of *neither.*")],
         {"this": "This is", "patch": "A small patch", "neither": "and part"}),
        # C004
        ("b3", [("It was built after Partition as East Punjab's new capital.", "It was built after *Partition* as *East Punjab's* new capital."),
                ("First stone: nineteen fifty-two.", "First stone: *1952.*")],
         {"built": "It was built", "stone": "First stone"}),
        # C002
        ("b4", [("Then in nineteen sixty-six, Punjab was split to make Haryana.", "Then in *1966,* Punjab was split to make *Haryana.*"),
                ("And Chandigarh went to neither.", "And Chandigarh went to *neither.*"),
                ("It became a Union Territory.", "It became a *Union Territory.*")],
         {"y66": "Then in", "split": "Punjab was split", "neither2": "And Chandigarh", "ut": "It became"}),
        # C003, C001
        ("b5", [("So today, two state governments work from one city,", "So today, *two state governments* work from *one city,*"),
                ("run by the Centre.", "run by *the Centre.*")],
         {"two": "So today", "centre": "run by"}),
        # loop -> b1; end quiz C007 (Himachal Pradesh), pinned only
        ("b6", [("Quick one: a third state is just twelve kilometres away.", "Quick one: a *third state* is just *12 km* away."),
                ("Which one?", "*Which one?*")],
         {"q": "Quick one", "km": "twelve", "which": "Which one"}),
    ])
