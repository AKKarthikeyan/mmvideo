import json,re,collections
BLOC={'INDIA':['Dravida Munnetra Kazhagam','Indian National Congress','Communist Party of India (Marxist)','Communist Party of India',
               'Viduthalai Chiruthaigal Katchi','Marumalarchi Dravida Munnetra Kazhagam','Indian Union Muslim League','Kongunadu Makkal Desia Katchi'],
      'ADMK+':['All India Anna Dravida Munnetra Kazhagam','Desiya Murpokku Dravida Kazhagam','Social Democratic Party of India','Puthiya Tamilagam'],
      'NDA':['Bharatiya Janata Party','Pattali Makkal Katchi','Tamil Maanila Congress (Moopanar)','Amma Makkal Munnettra Kazagam'],
      'NTK':['Naam Tamilar Katchi']}
low={x.lower():b for b,xs in BLOC.items() for x in xs}
def bloc(p): return low.get(p.strip().lower(),'OTHER')
el=json.load(open('electors.json'))[:-1]
byv=collections.defaultdict(list)
for e in el: byv[e['evm']].append(e)
out={}; unmatched=[]; pcwin={}
for p in range(1,40):
    d=json.load(open(f'p2/json/PC{p:02d}.json'))
    parties=[c['party_f7a'] for c in d['candidates_f7a']]
    bl=[bloc(x) for x in parties]
    if p==35:  # Ramanathapuram: O. Panneerselvam (BJP-backed independent)
        i=[k for k,c in enumerate(d['candidates_f7a']) if 'OTTAKARATHEVAR' in c['name_f20'].upper()][0]; bl[i]='NDA'
    tot=collections.Counter()
    for v,b in zip(d['evm_total']['votes'],bl): tot[b]+=v
    pcwin[p]=(d['pc_name'],max(tot,key=tot.get))
    for r in d['rows']:
        s=collections.Counter()
        for v,b in zip(r['votes'],bl): s[b]+=v
        m=byv.get(r['total_valid'],[])
        if len(m)!=1: unmatched.append((p,r['ac_no'],r['ac_name'],r['total_valid'],len(m)))
        out[str(r['ac_no'])]={'pc':p,'name':r['ac_name'],'electors':m[0]['electors'] if len(m)==1 else None,'blocs':dict(s),'total_valid':r['total_valid']}
json.dump(out,open('ac_blocs.json','w'))
print(len(out),'ACs; unmatched',unmatched)
print(collections.Counter(w for _,w in pcwin.values()))
