import re,json,sys
ts=open("src/voxplus/GoldTiming2.ts").read()
g=lambda n: json.loads(re.search(rf"export const {n}[^=]*= (.*);\n", ts).group(1))
B,D,S=g("BEAT"),g("DUR"),g("SAY")
src=open(sys.argv[1]).read()
def t(k,ph): return B[k]+(D[k]*S[k].index(ph)/len(S[k]) if ph else 0)
ALIAS={"amma_walk":"amma2","amma_door":"amma3"}
EXEMPT={"amma_c","amma"}   # Amma is the character: her portrait returns by design
seen={}; bad=0; ev=[]
rw=re.search(r'const seq = \[([^\]]*)\]',src.split("const Rewind")[1]).group(1)
for chunk in re.split(r'\[(?="c\d\d\w", ")', src.split("const P: Pic[] = [")[1].split("const W: Word[]")[0])[1:]:
    m=re.match(r'"(c\d\d\w)", "([^"]*)", "([^"]+)"',chunk); k,ph,pic=m.group(1),m.group(2),m.group(3)
    names=[pic] if not (pic.startswith(("doc:","logo","chart")) or pic in("ltv","stairs","logos3","rewind")) else []
    if pic=="rewind": names=re.findall(r'"(\w+)"',rw)
    co=re.search(r"co: \[([^\]]*)\]",chunk); names+=re.findall(r'"(\w+)"',co.group(1)) if co else []
    tt=t(k,ph); ev.append((tt,k,pic))
    for n in set(names)-EXEMPT:
        n=ALIAS.get(n,n)
        if n in seen and tt-seen[n][0]<90 and not (seen[n][1]==k): bad+=1; print(f"REPEAT {n}: {seen[n][1]} {seen[n][0]:.0f}s -> {k} {tt:.0f}s")
        seen[n]=(tt,k)
print("repeats",bad)
if len(sys.argv)>2:
    for tt,k,p in ev: print(f"{int(tt//60)}:{tt%60:04.1f} {k} {p}")
