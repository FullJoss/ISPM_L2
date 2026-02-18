#pragma once

#define change_timer 10

bool isManuel = false;
bool isRun_Manuel = false;
bool btn_check = false;
bool btn_check2 = false;

int compteur_btn_press;

bool simpleMode = false;

void init_manuel() {
  compteur_btn_press = 0;
}

void Button_Listen() {
  if (digitalRead(btnPin) == HIGH) {
    if (!btn_check) {
      btn_check = true;
      compteur_btn_press = 0;
    } else if (compteur_btn_press <= change_timer) {
      if (compteur_btn_press >= change_timer) {
        simpleMode = !simpleMode;
      }
      compteur_btn_press++;
    }
  } else {
    if (btn_check) {
      btn_check = false;
      if (compteur_btn_press < change_timer) {  // 50 * 10
        isRun_Manuel = !isRun_Manuel;
      }
    }
  }
}


void Button_Listen2() {
  if (digitalRead(btnPin2) == HIGH) {
    if (!btn_check2) {
      btn_check2 = true;
      isManuel = !isManuel;
      buzzerRun = !buzzerRun;
      if (isManuel)
        isRun_Manuel = false;
    }
  } else {
    btn_check2 = false;
  }
}