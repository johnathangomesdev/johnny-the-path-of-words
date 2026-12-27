import cv2,numpy as np
I=cv2.imread('capa.png');H,W=I.shape[:2]
def gc(rect,fg,bg=[],it=6):
    m=np.full((H,W),cv2.GC_BGD,np.uint8);x,y,x2,y2=rect;m[y:y2,x:x2]=cv2.GC_PR_BGD
    for s in fg:
        if s[0]=='e':cv2.ellipse(m,s[1],s[2],s[3] if len(s)>3 else 0,0,360,cv2.GC_FGD,-1)
        else:cv2.rectangle(m,s[1],s[2],cv2.GC_FGD,-1)
    for s in bg:cv2.fillPoly(m,[np.array(s)],cv2.GC_BGD)
    c=I[y-10:y2+10,x-10:x2+10].copy();mm=m[y-10:y2+10,x-10:x2+10].copy()
    cv2.grabCut(c,mm,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK)
    r=np.zeros((H,W),np.uint8);r[y-10:y2+10,x-10:x2+10]=((mm==1)|(mm==3))*255
    n,l,st,_=cv2.connectedComponentsWithStats(r);k=1+np.argmax(st[1:,4]);r=(l==k).astype(np.uint8)*255
    f=r.copy();cv2.floodFill(f,None,(0,0),255);return r|~f
J=gc((405,550,620,905),[('e',(508,642),(80,72)),('r',(470,725),(568,795)),('r',(470,805),(566,850)),('r',(468,862),(580,888)),('e',(592,777),(10,18)),('r',(425,752),(470,775))])
D=gc((600,635,815,905),[('e',(703,695),(40,40)),('e',(712,740),(50,40)),('e',(715,825),(45,45)),('e',(640,808),(16,12)),('r',(775,745),(795,765)),('r',(700,880),(735,892))])
B=gc((80,785,160,868),[('e',(122,825),(14,14))])
np.savez('anim/m.npz',J=J,D=D,B=B)
v=I.copy()
for m,c in ((J,(0,255,0)),(D,(255,0,255)),(B,(0,0,255))):
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);cv2.drawContours(v,cs,-1,c,1)
cv2.imwrite('anim/v.png',np.hstack([cv2.resize(v[540:920,390:830],None,fx=2.4,fy=2.4),cv2.resize(v[785:868,80:160],(880,912),interpolation=cv2.INTER_NEAREST)]))
cv2.imwrite('anim/v2.png',cv2.resize(I[340:410,490:610],None,fx=10,fy=10,interpolation=cv2.INTER_NEAREST))
