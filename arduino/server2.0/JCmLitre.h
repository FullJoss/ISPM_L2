#pragma once
#define pi 3.1415

// FORME DU RESERVOIR : FORME_RECT ou FORME_CYLINDRE_VERT
enum FormeReservoir { FORME_RECT, FORME_CYLINDRE_VERT };
const FormeReservoir FORME_RESERVOIR = FORME_RECT;   // mettre FORME_CYLINDRE_VERT si cylindre


// Dimension SI CYLINDRE
float DIAMETRE_CM = 31.5;
float HAUTEUR_CM  = 33.0;

// Offset du capteur ( emplacement par rapport au plafond)
const float OFFSET_CAPTEUR_CM = 0.0; // car coller au plafond

// ======= FONCTIONS DE CALCUL =======
// a hauteur minimal 0, b hauteur du réservoir
float borne(float v, float a, float b) {
  return v < a ?  a : (v > b ? b : v);
}

// Hauteur d’eau en fonction de la distance mesurée (cm)
// float distance_cm : distance entre le capteur et le niveau de l'eau qui est dynamique
float hauteurEau(float distance_cm) {
  if (isnan(distance_cm)) return NAN;
  float h = HAUTEUR_CM - (distance_cm - OFFSET_CAPTEUR_CM);
  return borne(h, 0.0f, HAUTEUR_CM);
}

// Capacité totale du réservoir (par exemple : 250L)
float capaciteLitres() {
    // Cylindre vertical
    return (pi * pow((DIAMETRE_CM/2.0f), 2) * HAUTEUR_CM) / 1000.0f;
}

// Volume actuel d’eau (L)
float volumeLitres(float hauteur_cm) {
  if (isnan(hauteur_cm)) return NAN;
  return (pi * pow((DIAMETRE_CM/2.0f), 2) * hauteur_cm) / 1000.0f;
}

// Pourcentage de remplissage (%)
float pourcentageRemplissage(float hauteur_cm) {
  if (isnan(hauteur_cm)) return NAN;
  return (hauteur_cm / HAUTEUR_CM) * 100.0f;
}