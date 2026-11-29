import shapefile, json
from shapely.geometry import shape
from shapely.strtree import STRtree
r=shapefile.Reader('tn/map/India_AC',encoding='latin-1')
geo={}
for sr in r.iterShapeRecords():
    if sr.record['ST_NAME']=='TAMIL NADU':
        g=shape(sr.shape.__geo_interface__).buffer(0)
        ac=sr.record['AC_NO']
        geo[ac]=geo[ac].union(g) if ac in geo else g
acs=sorted(geo); print(len(acs))
tree=STRtree([geo[a] for a in acs])
adj={a:set() for a in acs}
for i,a in enumerate(acs):
    gb=geo[a].buffer(0.003)   # ~300 m tolerance for slivers
    for j in tree.query(gb):
        b=acs[j]
        if b!=a and gb.intersects(geo[b]):
            if gb.intersection(geo[b]).area>1e-7: adj[a].add(b); adj[b].add(a)
import networkx as nx
G=nx.Graph(); G.add_nodes_from(acs); [G.add_edge(a,b) for a in adj for b in adj[a]]
print('components',nx.number_connected_components(G), [sorted(c)[:5] for c in nx.connected_components(G) if len(c)<10])
print('deg min/max',min(d for _,d in G.degree()),max(d for _,d in G.degree()))
json.dump({str(a):sorted(adj[a]) for a in acs},open('tn/adj.json','w'))
