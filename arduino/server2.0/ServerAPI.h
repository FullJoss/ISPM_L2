

void handleRoot() {
  server.send(200, "text/html", "OK");
}

void getStateEngine() {
  server.send(200, "text/html", isRun_Manuel ? "on" : "off");
}

void getStateMode() {
  server.send(200, "text/html", isManuel ? "auto" : "manual");
}

void setDistance() {
  if (server.hasArg("plein") && server.hasArg("vide")) {
    String pleinSTR = server.arg("plein");
    String videSTR = server.arg("vide");

    // "JCmLitre.h"
    pleinR = pleinSTR.toFloat();
    videR = videSTR.toFloat();

    server.send(200, "text/html", "OK");
  }          
}

void handleMoteurOn() 
{
  if (isManuel) {
    isRun_Manuel = true;
  }
  server.send(200, "text/html", "Moteur on");
}

void handleMoteurOff() 
{
  if (isManuel) {
    isRun_Manuel = false;
  }
  server.send(200, "text/html", "Moteur off");
}

void handleAuto() {
  digitalWrite(ledPin, HIGH); // Toggle LED

  isManuel = false;

  server.send(200, "text/plain", "Handle Auto"); 
}

void handleManual() {
  digitalWrite(ledPin, LOW); // Toggle LED

  isManuel = true;
  isRun = false;
  isRun_Manuel = false;

  server.send(200, "text/plain", "Handle Manual"); 
}

void setValue() {
  if (server.hasArg("d") && server.hasArg("h")) {
    String toD = server.arg("d");
    String toH = server.arg("h");

    // "JCmLitre.h"
    HAUTEUR_CM = toH.toFloat();
    DIAMETRE_CM = toD.toFloat();

    server.send(200, "text/plain", "Mission accompli"); 
  }
}

void getValue() {
  String engineState = isManuel ? (isRun_Manuel ? "1" : "0") : (isRun ? "1" : "0");
  float dp = pourcentageRemplissage(distance);
  float vl = volumeLitres(distance);
  String timeToRun = String((int)(millis() / 1000) / 60);
  String response = String(dp) + ":" + String(isWaterOK ? "1" : "0") + ":" + String(vl) + ":" + String(isManuel ? "1" : "0") + ":" + engineState + ":" + timeToRun;
  server.send(200, "text/plain", response);
}

void initServerAPI() {
  server.on("/", handleRoot);
  server.on("/manual", handleManual);
  server.on("/auto", handleAuto);
  server.on("/engineoff", handleMoteurOff);
  server.on("/engineon", handleMoteurOn);
  server.on("/statemode", getStateMode);
  server.on("/stateengine", getStateEngine);
  server.on("/setValue", setValue);
  server.on("/getValue", getValue);
  server.on("/setDistance", setDistance);
}