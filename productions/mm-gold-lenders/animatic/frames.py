import re,json,sys
s=open("src/voxplus/GoldTiming2.ts").read()
def obj(name):
    m=re.search(r"export const %s[^=]*= (\{.*?\});"%name,s,re.S); return json.loads(m.group(1))
B,D,S=obj("BEAT"),obj("DUR"),obj("SAY")
def at(k,ph=""):
    if not ph: return round(B[k]*24)
    i=S[k].index(ph); return round((B[k]+D[k]*i/len(S[k]))*24)
for a in sys.argv[1:]:
    k,ph,off=a.split("|"); print(at(k,ph)+int(off))
