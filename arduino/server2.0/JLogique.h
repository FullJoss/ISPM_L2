#pragma once

#define minWater1 18.0
#define maxWater1 12.0
#define Purge 20.0

bool isRun = false;
bool isWaterOK = false;

float distance = 0;
float distance2 = 0;

float vitesse = 0;
float vitesse2 = 0;

float videR = 25.0;
float pleinR = 12.0;

float soloMes(int trig, int echo) {
  digitalWrite(trig, LOW);
  delayMicroseconds(2);
  digitalWrite(trig, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig, LOW);
  float duration = pulseIn(echo, HIGH);

  return duration * 0.01715;
}

void Mesure_distance() {
  float d = soloMes(trigPin1, echoPin1);
  vitesse = d - distance;
  
  distance = d;

  isWaterOK = digitalRead(filPuit) == LOW;
}

// Volume
float rayon = 0.3;
float hauteur = 1;
float volume = pi * rayon * rayon * hauteur * 1000;

// modeb auto
void Engine() {

  if (distance > videR && isWaterOK)
    isRun = true;

  if (isRun) {
    // condition d'arret
    if (distance < pleinR) {
      isRun = false;
      digitalWrite(moteurPin, LOW);
    } else {
      // condition d'activation
      isRun = isWaterOK;
      digitalWrite(moteurPin, isRun ? HIGH : LOW);
    }
  }

}
