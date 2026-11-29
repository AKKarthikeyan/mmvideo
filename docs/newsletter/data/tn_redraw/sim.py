"""Redraw test: group TN's 234 assembly segments (2024 Lok Sabha votes) into 39 contiguous
seats within +/-TOL of mean electors, using ReCom moves. Reports the seat range for a bloc."""
import json, random, sys, csv, math
import networkx as nx
random.seed(int(sys.argv[2]) if len(sys.argv)>2 else 1)
D=json.load(open('ac_blocs.json'))          # {ac: {"electors":..,"blocs":{bloc:votes}}}
adj=json.load(open('adj.json'))
G=nx.Graph()
for a in D: G.add_node(int(a))
for a,ns in adj.items():
    for b in ns: G.add_edge(int(a),b)
E={int(a):D[a]['electors'] for a in D}; V={int(a):dict(D[a]['blocs']) for a in D}
import os
if os.environ.get('MERGE'):
    for a in V:
        V[a]['NDA+ADMK']=V[a].pop('NDA',0)+V[a].pop('ADMK+',0)
K=39
if os.environ.get('COUNT'): E={a:1 for a in E}
TOT=sum(E.values()); MEAN=TOT/K
BLOCS=sorted({b for a in V for b in V[a]})
def winner(nodes):
    s={b:0 for b in BLOCS}
    for n in nodes:
        for b,v in V[n].items(): s[b]+=v
    return max(s,key=s.get)
def seats(plan):
    c={b:0 for b in BLOCS}
    for nodes in plan.values(): c[winner(nodes)]+=1
    return c
def pop(nodes): return sum(E[n] for n in nodes)
def recom(plan, tol):
    # pick two adjacent districts, merge, random spanning tree, split into two balanced parts
    a=random.choice(list(plan)); nb=set()
    for n in plan[a]:
        for m in G[n]:
            d=assign[m]
            if d!=a: nb.add(d)
    if not nb: return False
    b=random.choice(sorted(nb)); nodes=plan[a]|plan[b]
    H=G.subgraph(nodes).copy()
    for u,v in H.edges: H[u][v]['w']=random.random()
    T=nx.minimum_spanning_tree(H,weight='w')
    lo,hi=MEAN*(1-tol),MEAN*(1+tol)
    # try cutting each edge; collect balanced cuts
    root=next(iter(nodes)); 
    par={root:None}; order=[root]
    for u in order:
        for w in T[u]:
            if w not in par: par[w]=u; order.append(w)
    sub={u:E[u] for u in nodes}
    for u in reversed(order):
        if par[u] is not None: sub[par[u]]+=sub[u]
    tot=sub[root]; cands=[u for u in nodes if par[u] is not None and lo<=sub[u]<=hi and lo<=tot-sub[u]<=hi]
    if not cands: return False
    u=random.choice(cands)
    # nodes in subtree of u
    child={x:[] for x in nodes}
    for x in nodes:
        if par[x] is not None: child[par[x]].append(x)
    st=[u]; A=set()
    while st:
        x=st.pop(); A.add(x); st+=child[x]
    plan[a]=A; plan[b]=nodes-A
    for x in A: assign[x]=a
    for x in nodes-A: assign[x]=b
    return True
def maxdev(plan): return max(abs(pop(v)/MEAN-1) for v in plan.values())
mode=sys.argv[1] if len(sys.argv)>1 else 'ensemble'
target=sys.argv[3] if len(sys.argv)>3 else 'NDA'
TOL=float(os.environ.get('TOL','0.10'))
# start from the actual 2024 map
plan={}
for a in D: plan.setdefault(D[a]['pc'],set()).add(int(a))
assign={n:d for d,ns in plan.items() for n in ns}
actual=seats(plan); start_dev=maxdev(plan)
# bring every seat within TOL using ReCom moves (each move leaves both new seats within TOL)
tries=0
while maxdev(plan)>TOL+1e-9 and tries<200000:
    recom(plan,TOL); tries+=1
assert maxdev(plan)<=TOL+1e-9, 'could not balance'
res={'actual_2024_map':actual,'actual_map_max_dev':round(start_dev,3)}
if mode=='ensemble':
    from collections import Counter
    cnt={b:Counter() for b in BLOCS}; N=int(sys.argv[4]) if len(sys.argv)>4 else 20000
    k=0
    while k<N:
        if recom(plan,TOL):
            k+=1
            if k%10==0:
                s=seats(plan)
                for b in BLOCS: cnt[b][s[b]]+=1
    res['ensemble']={b:dict(sorted(cnt[b].items())) for b in BLOCS}
else:  # 'optimize': short bursts, keep best for target bloc
    best=seats(plan)[target]; bestplan={k:set(v) for k,v in plan.items()}
    for burst in range(int(sys.argv[4]) if len(sys.argv)>4 else 3000):
        plan={k:set(v) for k,v in bestplan.items()}; assign={n:d for d,ns in plan.items() for n in ns}
        for _ in range(10):
            if recom(plan,TOL):
                s=seats(plan)[target]
                if s>=best:
                    if s>best: print('burst',burst,'->',s,flush=True)
                    best=s; bestplan={k:set(v) for k,v in plan.items()}
    res['max_'+target]=best; res['best_plan_seats']=seats(bestplan)
    res['best_plan']={str(k):sorted(v) for k,v in bestplan.items()}
json.dump(res,open(f"out_{mode}_{target}_{os.environ.get('MERGE','')}{'count' if os.environ.get('COUNT') else 'tol'+os.environ.get('TOL','0.10')}_{sys.argv[2] if len(sys.argv)>2 else 1}.json",'w'))
print({k:v for k,v in res.items() if k!='best_plan'})
