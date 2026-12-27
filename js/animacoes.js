// Tempo de cada animação dos bonecos 3D: [quantas poses, ms por pose]
export const TEMPO = {
  gob: {parado:[6,170],andar:[8,100],correr:[8,62],tocar:[10,95],dano:[4,70],cair:[8,80]},
  sling: {parado:[6,170],andar:[8,100],correr:[8,62],tocar:[10,95],dano:[4,70],cair:[8,80]},
  drum: {parado:[6,170],andar:[8,110],tocar:[10,95],dano:[4,70],cair:[8,80]},
  conj: {parado:[6,170],andar:[8,110],tocar:[10,95],dano:[4,70],cair:[8,80]},
  sil: {parado:[6,170],andar:[8,100],correr:[8,62],tocar:[8,80],dano:[4,70],cair:[8,80]},
  voa: {voar:[6,55],tocar:[10,95],dano:[4,70],cair:[8,80]},
  king: {parado:[6,180],andar:[8,125],tocar:[10,100],investida:[8,95],cansado:[4,170],dano:[4,75],cair:[9,95]},
  colosso: {parado:[6,65],luz:[10,100],cansado:[4,150],dano:[4,75],cair:[9,100]},
  mago: {parado:[8,140],conjurar:[10,100],sumir:[12,80],dano:[4,75],cair:[9,105]},
  mestre: {parado:[8,140],sumir:[12,80],som:[10,105],luz:[10,105],multidao:[10,105],cansado:[4,170],dano:[4,75],cair:[9,105]}
};
export const PATO = {parado:[6,170],andar:[8,95],correr:[8,62],reverencia:[6,260],voar:[12,80]};
// altura do pato em cada pose do bater de asas (1/16 de casa)
export const VOO = [0,0,3,6,8,10,9,7,3,0,0,0];
