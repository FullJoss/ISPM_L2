#include <WiFi.h>
#include <WebServer.h>
#include "Optimiseur.h"
#include "JPin.h"
#include "JCmLitre.h"
#include "JLogique.h"
#include "buzzer.h"
#include "JBtn.h"
#include "JView.h"
#include "JRun.h"
                                                
unsigned long premier_freq = 0;
unsigned long second_freq = 0;

WebServer server(80); // Port HTTP

const char* ssidServer = "WATER PUMP";
const char* pswdServer = "";

#include "ServerAPI.h"

void setup() {

  Serial.begin(115200);

  // WiFi.softAP(ssidServer, pswdServer);
  WiFi.begin(ssidServer, pswdServer);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
  }

  initServerAPI();

  init_Ecran();
  IspmRun();
  Init_PIN();
  init_manuel();
  initBuzzer();

  server.begin();
}

void loop() {
  server.handleClient();

  unsigned long temps_actuelle = millis();

  // Premier frequence
  if (temps_actuelle - premier_freq < 50) return;
  premier_freq = temps_actuelle;

  Button_Listen();
  Screen_transition_Anim();

  if (isManuel) {
    digitalWrite(moteurPin, isRun_Manuel ? HIGH : LOW);  // Mode manuel
    digitalWrite(ledBleu, isRun_Manuel ? HIGH : LOW);
  }

  Button_Listen2();

  // Second frequence
  if (temps_actuelle - second_freq < 500) return;
  second_freq = temps_actuelle;

  Mesure_distance();

  if (!isManuel)
    Engine();  // Mode auto

  digitalWrite(ledExt,!digitalRead(ledExt));

  buzzerCycle();
}