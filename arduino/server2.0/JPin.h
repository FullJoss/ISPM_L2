#pragma once

#define btnPin 15
#define btnPin2 12

#define ledExt 4

#define filPuit 18

#define trigPin1 32
#define echoPin1 34

#define buzzerPin 14

#define trigPin2 25
#define echoPin2 33

#define moteurPin 13
#define ledBleu 2
#define ledPin 2

void Init_PIN() {
  
  pinMode(echoPin1, INPUT);
  pinMode(echoPin2, INPUT);
  pinMode(btnPin, INPUT);
  pinMode(btnPin2, INPUT);

  pinMode(trigPin1, OUTPUT);
  pinMode(trigPin2, OUTPUT);

  pinMode(moteurPin, OUTPUT);

  pinMode(ledBleu, OUTPUT);
  pinMode(ledExt, OUTPUT);

  pinMode(filPuit, INPUT);
  pinMode(buzzerPin, OUTPUT);

  // Moteur a OFF
  digitalWrite(moteurPin, LOW);
}