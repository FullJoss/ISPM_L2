#pragma once
//Afficher ISPM
void IspmRun(){
  
	display.clearDisplay();
	display.setTextSize(3);
	display.setTextColor(SSD1306_WHITE);
	display.setCursor(25,20);
	display.print("ISPM");
	display.display();
	delay(3000);
	display.clearDisplay();
	display.setTextSize(1);
	display.setCursor(0,32);
	display.print("Initialisation.....");
  display.display();
	delay(2000);

}