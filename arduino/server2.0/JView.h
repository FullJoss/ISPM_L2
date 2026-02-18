#pragma once
#include <Wire.h>
#include <Adafruit_GFX.h>
#include <Adafruit_SSD1306.h>

Adafruit_SSD1306 display(128, 64, &Wire, -1);

void init_Ecran() {
  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {
    Serial.println(F("Echec de l'allocation"));
    for (;;);
  }
}

void WriteScreen(int x, int y, const char* str, int em) {

  display.setTextSize(em);
  display.setCursor(x, y);
  display.setTextColor(SSD1306_WHITE);
  display.print(str);
}

int animation_circle = 10;
void Screen_Display_Listen() {
  if (animation_circle > 30) return;
  display.clearDisplay();
  display.fillCircle(64, 32, animation_circle, SSD1306_WHITE);
  display.fillCircle(64, 32, animation_circle / 2, SSD1306_BLACK);
  display.display();
  animation_circle += 2;
}

// Affichage en mode manuel
void Screen_Display_Manuel() {
  display.clearDisplay();
  WriteScreen(0, 4, "Mode : Manual", 1);
  WriteScreen(98, 4, "ISPM", 1);
  display.drawLine(90, 0, 90, 45, SSD1306_WHITE);
  display.drawLine(0, 16, 127, 16, SSD1306_WHITE);

  if (isRun_Manuel)
    display.fillCircle(109, 30, 8, SSD1306_WHITE);
  else
    display.drawCircle(109, 30, 8, SSD1306_WHITE);

  WriteScreen(0, 23, isWaterOK ? "Rano : Misy" : "Rano : Tsy misy", 1);
  WriteScreen(0, 33, isRun_Manuel ? "Moteur : ON" : "Moteur : OFF", 1);
  display.drawLine(0, 45, 127, 45, SSD1306_WHITE);

  WriteScreen(0, 50, "WATER PUMP", 2);
  // WriteScreen(72, 50, "100%", 2);
  // display.drawLine(60, 45, 60, 64, SSD1306_WHITE);

  display.display();
}

// Affichage en mode Automatique
int animation_x = 0;
void Screen_Display_Auto() {
  display.clearDisplay();

  WriteScreen(0, 4, "Mode : Auto", 1);
  WriteScreen(98, 4, "ISPM", 1);
  display.drawLine(90, 0, 90, 16, SSD1306_WHITE);
  display.drawLine(0, 16, 127, 16, SSD1306_WHITE);

  WriteScreen(0, 23, "Reservoir : ", 1);
  display.print(distance, 1);
  display.print("cm");
  WriteScreen(0, 33, "Rano : ", 1);
  
  if (isWaterOK)
    display.print("Misy");
  else
    display.print("Tsy misy");

  display.drawLine(0, 45, 127, 45, SSD1306_WHITE);

  // Animation bar Horizontale
  for (int i = 0; i < 12; i++) {
    int x = (animation_x + i * 10) % 120;
    display.drawLine(x, 45, x + 10, 53, SSD1306_WHITE);
  }

  display.drawLine(0, 53, 127, 53, SSD1306_WHITE);
  WriteScreen(30, 56, "Water pump",1);
  
  display.display();

  // Il y a animation si l'eau bouge
  if (fabs(vitesse) > 1)
    animation_x = abs(animation_x + (vitesse < 0 ? -2 : 2)) % 120;
}

void Screen_Simple() {
  display.clearDisplay();

  if (isManuel) {
    WriteScreen(0, 20, isRun_Manuel ? "ON" : "OFF", 6);
  } else {
    WriteScreen(0, 20, isRun ? "ON" : "OFF", 6);
  }

  display.display();
}

void Screen_transition_Anim() {
  if (digitalRead(btnPin) == HIGH && animation_circle < 20) {
    animation_circle += 2;

    if (!simpleMode) {
      if (isManuel)
        Screen_Display_Manuel();
      else
        Screen_Display_Auto();
    } else {
      Screen_Simple();
    }

  } else if (digitalRead(btnPin) == HIGH && animation_circle >= 20)
    Screen_Display_Listen();
  else if (digitalRead(btnPin) == LOW)
  {
    animation_circle = 10;
    if (!simpleMode) {
      if (isManuel)
        Screen_Display_Manuel();
      else
        Screen_Display_Auto();
    } else {
      Screen_Simple();
    }
  }
}
