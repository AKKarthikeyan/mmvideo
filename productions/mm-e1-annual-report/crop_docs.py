# Cut real filing crops for E1 doc beats; writes assets/docs/<id>.png + docs.json (highlight boxes in crop px)
import fitz, json, sys
PID='/Volumes/DarwinSSD/DarwinCorpus/raw/moat/PIDILITIND/pdf/AR_29585_PIDILITIND_2025_2026_A_11820106_06072026174206.pdf'
VED='/Volumes/DarwinSSD/DarwinCorpus/raw/moat/VEDL/pdf/AR_32042_VEDL_2025_2026_A_10111875_16092026144013.pdf'
J=[ # id, pdf, 1-based page, phrase, up, down, source line
('p_seg_def',PID,311,'The Group operates in two operating segments',40,60,'Pidilite Annual Report 2025-26 · Note 46 · printed p. 298'),
('p_customers',PID,73,'widely used by carpenters',60,40,'Pidilite Annual Report 2025-26 · MD&A · printed p. 60'),
('p_mda',PID,77,'Input costs remained benign',70,50,'Pidilite Annual Report 2025-26 · MD&A · printed p. 64'),
('p_warn',PID,77,'risen steeply',60,40,'Pidilite Annual Report 2025-26 · MD&A · printed p. 64'),
('p_segtab',PID,311,'Segment result',110,40,'Pidilite Annual Report 2025-26 · Note 46 · printed p. 298'),
('p_cust10',PID,311,'single external customer',40,30,'Pidilite Annual Report 2025-26 · Note 46 · printed p. 298'),
('p_cash',PID,267,'Net cash flows generated from Operating Activities',150,60,'Pidilite Annual Report 2025-26 · consolidated cash flow · printed p. 254'),
('p_rpt',PID,309,'561.13',70,50,'Pidilite Annual Report 2025-26 · Note 45 · printed p. 296'),
('p_arm',PID,310,'ordinary course of the business',40,40,'Pidilite Annual Report 2025-26 · Note 45 · printed p. 297'),
('p_cont',PID,307,'Income Tax demand against the Group',30,110,'Pidilite Annual Report 2025-26 · Note 42 · printed p. 294'),
('p_audit',PID,255,'true and fair view',80,40,"Pidilite Annual Report 2025-26 · Independent auditor's report · printed p. 242"),
('v_demerger',VED,27,'demerger into five',60,40,'Vedanta Annual Report 2025-26 · printed pp. 8-9'),
('v_bridge',VED,119,'Market factors resulted in increase in EBITDA',90,50,'Vedanta Annual Report 2025-26 · MD&A · printed pp. 192-193'),
('v_segtab',VED,260,'Segment results',230,40,'Vedanta Annual Report 2025-26 · Note 5 · printed pp. 474-475'),
('v_cash',VED,245,'Net cash generated from operating activities',110,50,'Vedanta Annual Report 2025-26 · consolidated cash flow · printed pp. 444-445'),
('v_fees',VED,305,'Management and brand fees',60,50,'Vedanta Annual Report 2025-26 · Note 43 · printed pp. 564-565'),
('v_feerate',VED,306,'0.75%',40,40,'Vedanta Annual Report 2025-26 · Note 43 · printed pp. 566-567'),
('v_guar',VED,301,'Other guarantees worth',50,50,'Vedanta Annual Report 2025-26 · Note 40 · printed pp. 556-557'),
('v_eom',VED,237,'not modified in respect of these matters',130,30,"Vedanta Annual Report 2025-26 · Independent auditor's report · printed pp. 428-429"),
('v_kam',VED,238,'Accounting and disclosure of related party',40,60,"Vedanta Annual Report 2025-26 · Independent auditor's report · printed pp. 430-431"),
]
out={}; DPI=220; S=DPI/72
for jid,pdf,pn,ph,up,dn,src in J:
    d=fitz.open(pdf); pg=d[pn-1]; R=pg.rect
    hits=pg.search_for(ph)
    if not hits: print('MISS',jid,ph); continue
    h=hits[0]
    # column: for spreads use the half the hit is on; then the text block bounds
    x0,x1=R.x0+18,R.x1-18
    if R.width>R.height:  # two-page spread
        mid=(R.x0+R.x1)/2; x0,x1=(R.x0+18,mid-8) if h.x0<mid else (mid+8,R.x1-18)
    # tighten to text blocks overlapping the crop band
    y0,y1=max(R.y0,h.y0-up),min(R.y1,h.y1+dn)
    bl=[b for b in pg.get_text('blocks') if b[3]>y0 and b[1]<y1 and b[2]>x0 and b[0]<x1]
    if bl: x0=max(x0,min(b[0] for b in bl)-12); x1=min(x1,max(b[2] for b in bl)+12)
    clip=fitz.Rect(x0,y0,x1,y1)
    pix=pg.get_pixmap(dpi=DPI,clip=clip); pix.save(f'film/assets/docs/{jid}.png')
    # highlight: all rects of this phrase occurrence (wrapped lines), each widened to its line in the same text block,
    # or across the whole crop for table rows
    ROW={'p_segtab','p_cash','p_rpt','p_arm','p_cont','v_segtab','v_cash','v_fees','p_cust10'}
    occ=[r for r in hits if r.y0>=h.y0-1 and r.y0<=h.y1+30][:3]
    W=pg.get_text('words'); boxes=[]
    for r in occ:
        cy=(r.y0+r.y1)/2
        same=[w for w in W if abs((w[1]+w[3])/2-cy)<2.5 and w[0]<x1 and w[2]>x0]
        if jid not in ROW:
            blk={(w[5],w[6]) for w in same if w[0]<=r.x1 and w[2]>=r.x0}
            same=[w for w in same if (w[5],w[6]) in blk]
        lx0=min([r.x0]+[w[0] for w in same]); lx1=max([r.x1]+[w[2] for w in same])
        if jid in ROW: lx0,lx1=x0+4,x1-4
        boxes.append([round((lx0-x0)*S-6),round((r.y0-y0)*S-5),round((lx1-lx0)*S+12),round((r.y1-r.y0)*S+10)])
    out[jid]={'w':pix.width,'h':pix.height,'hl':boxes,'src':src}
    print(jid,pix.width,pix.height,'hits',len(hits))
json.dump(out,open('film/assets/docs/docs.json','w'),indent=1)
