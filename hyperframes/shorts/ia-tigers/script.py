# Indica Atlas · Not Where You Think · where India's tigers live. Paper diorama, re-made from the India Ledger sample il-tiger
# for Indica Atlas at AK's word (7 Dec 2026: "This is for Indica Atlas and prepare YT KIT, bigger paper tigers, more paper
# feel, stronger opening, less text on screen"). Same lines AK approved for il-tiger on 7 Dec 2026 ("Approved, build it").
# Fact ledger: /Volumes/DarwinSSD/MMVideo/docs/india_ledger/il-tiger/il-tiger_SCRIPT_DRAFT.md (claims 1-8, all official
# except Operation TARA: Maharashtra Forest Department via PTI). No borders in dispute are drawn as a claim; India's
# official outline only. No side taken.
# b8 reworded after approval from "arrive by truck" (no source says truck) to "are being brought in".
# People forward this because everyone knows India has the most tigers, and almost nobody knows how few forests hold them.
S["ia-tigers"] = dict(
    channel="Indica Atlas", lang="en-IN", series="Not Where You Think", pause=0.2,
    title="7 in 10 wild tigers live in India. But where?",
    send="Everyone knows India has the most tigers. Few know how few forests hold them.",
    beats=[
        # claim 1 (PIB 28 Jul 2026: nearly 70%)
        ("b1", [("Seven of every ten wild tigers on Earth", "*7 in 10* wild tigers on Earth"), ("live in India.", "live in *India.*")],
         ["Seven of", "live in India"]),
        ("b2", [("But not all over India.", "But not *all over* India.")], ["But not"]),
        # claim 3 (PIB 29 Jul 2023: MP 785, KA 563, UK 560, MH 444; 2,352 of 3,682 = 63.9%)
        ("b3", [("Nearly two in three live in just four states:", "Nearly *2 in 3:* just *4 states*"),
                ("Madhya Pradesh, Karnataka, Uttarakhand and Maharashtra.", "*MP, Karnataka, Uttarakhand, Maharashtra*")],
         ["Nearly two", "Madhya Pradesh"]),
        # claim 4 (PIB 29 Jul 2023: more than 3/4 within protected areas)
        ("b4", [("And most of them live inside protected forests.", "Most live in *protected forests*")], ["And most"]),
        # claim 5 (PIB 28 Jul 2026: 58 reserves, about 84,500 km2, 2.56%)
        ("b5", [("India has fifty eight tiger reserves.", "*58* tiger reserves"),
                ("Together, they cover less than three percent of the country.", "Under *3%* of India")],
         ["India has", "Together"]),
        # claim 6 (PIB 29 Jul 2023: Corbett 260, highest within a reserve)
        ("b6", [("The most crowded is Corbett, in Uttarakhand.", "Most crowded: *Corbett*")], ["The most crowded"]),
        # claim 7 (NTCA-WII summary report 2023: local extinction in Kawal, Satkosia, Sahyadri)
        ("b7", [("But in the last count, three reserves had no tigers left:", "*3 reserves:* no tigers"),
                ("Kawal, Satkosia and Sahyadri.", "*Kawal, Satkosia, Sahyadri*")],
         ["But in the last", "Kawal"]),
        # claim 8 (Operation TARA, Maharashtra Forest Department via PTI, Dec 2025)
        ("b8", [("Now Sahyadri's tigers are being brought in.", "Sahyadri: tigers *brought in*")], ["Now Sahyadri"]),
        # loop -> b1
        ("b9", [("So remember,", "So remember…")], ["So remember"]),
    ])
