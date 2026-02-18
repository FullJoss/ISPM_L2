#pragma once
// === Définition des notes (fréquences en Hz) ===
#define NOTE_SP 469
#define NOTE_SP2 320

bool buzzerRun = false;
bool late = true;
int timerBuzzer = 0;

const int channel = 0;

void initBuzzer() {
  digitalWrite(buzzerPin, LOW);
}

void playTone(int freq, int duration_ms) {
  if (freq == 0) { // silence
    delay(duration_ms);
    return;
  } 
  
  unsigned long halfPeriod = 500000UL / freq;

  unsigned long start = millis();
  while (millis() - start < duration_ms) {
    digitalWrite(buzzerPin, HIGH);
    delayMicroseconds(halfPeriod);
    digitalWrite(buzzerPin, LOW);
    delayMicroseconds(halfPeriod);
  }
}

void buzzerCycle() {

  if (!buzzerRun) return;

  if (late) {
    late = !late;
    return;
  }

  if (timerBuzzer > 2)
  {
    timerBuzzer = 0;
    buzzerRun = false;
  } else {
    playTone(NOTE_SP2, 4);
    playTone(NOTE_SP, 2);
    playTone(NOTE_SP, 4);
    playTone(NOTE_SP2, 2);
    playTone(NOTE_SP, 4);
    timerBuzzer++;
  }

  late = !late;
}