# separa João, pato e borboleta da pintura da capa e refaz o fundo atrás deles → img/capa_pecas.webp
import cv2,numpy as np
from PIL import Image
I=cv2.imread('capa.png');H,W=I.shape[:2];Z=np.load('anim/m.npz');J,D=Z['J'],Z['D']
el=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*n+1,)*2)
poly=[(1480,95),(1545,160),(1592,330),(1592,515),(1700,380),(1868,268),(1882,290),(1800,425),(1655,590),(1760,740),(1802,850),(1700,822),(1580,725),(1560,650),(1500,675),(1430,790),(1376,772),(1420,680),(1250,668),(1158,590),(1158,490),(1230,447),(1330,447),(1338,350),(1420,180)]
B=np.zeros((H,W),np.uint8);cv2.fillPoly(B,[np.array([[int(((x-1056)/11+80)*16),int((y/11+785)*16)] for x,y in poly])],255,cv2.LINE_AA,4)
J=cv2.dilate(J,el(5));J[:, :404]=0;D=cv2.dilate(D,el(5));Bi=cv2.dilate((B>20).astype(np.uint8)*255,el(2))
# aves
S=np.zeros((H,W),np.uint8);sub=I[345:405,500:592];S[345:405,500:592]=(sub[...,2]<200).astype(np.uint8)*255;S=cv2.dilate(S,el(2))
def fundo(m,r):  # preenche com a textura ao redor, sem usar os vizinhos da borda
    return cv2.inpaint(I,m,r,cv2.INPAINT_TELEA)
M=J|D|Bi|S;F=fundo(M,5)
alfa=lambda m,d,f:cv2.GaussianBlur(cv2.dilate(m,el(d)),(0,0),f)
aM=cv2.GaussianBlur(cv2.dilate(M,el(1)),(0,0),.8);aM[M>0]=255
AT=np.zeros((400,1270,4),np.uint8)
def poe(img,a,x,y,w,h,ax,ay):AT[ay:ay+h,ax:ax+w,:3]=img[y:y+h,x:x+w];AT[ay:ay+h,ax:ax+w,3]=a[y:y+h,x:x+w]
aJ=alfa(J,4,1);aD=alfa(D,3,1)
# só na encosta dos dois: cada um cobre o seu
aJ[:, 611:]=0;aD[:, :606]=0
p=(80,540,760,370,0,0);poe(F,aM,*p)
poe(I,aJ,400,548,215,355,765,0);poe(I,aD,600,635,220,270,985,0);poe(I,cv2.GaussianBlur(B,(0,0),.5),80,785,80,83,985,275);poe(F,aM,500,340,100,65,1070,275)
AT[AT[...,3]==0]=0
Image.fromarray(cv2.cvtColor(AT,cv2.COLOR_BGRA2RGBA)).save('dev_v05/img/capa_pecas.webp',quality=92,method=6)
cv2.imwrite('anim/F.png',np.hstack([F[540:920,60:830]]));chk=AT[...,:3]*(AT[...,3:]/255)+90*(1-AT[...,3:]/255);cv2.imwrite('anim/AT.png',chk)
