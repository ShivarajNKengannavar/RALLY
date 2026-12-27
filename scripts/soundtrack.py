import math, random, wave, array
random.seed(9)
rate=44100
n=27*rate
samples=array.array('h')
cues=[(.65,820),(1.6,820),(2.45,820),(4.15,460),(6.8,170),(9,460),(11.5,460),(12.5,460),(13.5,460),(14.5,460),(15.5,460),(16.5,460),(17.5,100),(21,460)]
brown=0
for i in range(n):
 t=i/rate
 brown=.97*brown+.03*random.uniform(-1,1)
 crowd=.07+.22*math.exp(-((t-18)/1.6)**2)
 env=min(1,t/2,(27-t)/2)
 x=env*(brown*crowd+.018*math.sin(2*math.pi*53*t)+.012*math.sin(2*math.pi*79.5*t))
 for at,f in cues:
  d=t-at
  if 0<=d<.18:
   x+=.19*math.exp(-d*32)*math.sin(2*math.pi*(f*d-600*d*d))
 samples.append(int(max(-1,min(1,x))*32767))
with wave.open('film.wav','wb') as w:
 w.setparams((1,2,rate,n,'NONE','not compressed'))
 w.writeframes(samples.tobytes())
