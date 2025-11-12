# Vánoční hra
Toto je jednoduchá vánoční hra vytvořená pomocí p5.js, v níž hráč ovládá postavu sbírající padající objekty jako vločky, kapky deště a saze.

## Použité technologie
- p5.js pro grafiku a interaktivitu
- Vanilla JavaScript pro herní logiku
- HTML/CSS pro strukturu a stylování stránky

## Struktura projektu
- `index.html` - Hlavní HTML soubor obsahující strukturu stránky a odkazy na skripty
- `sketch.js` - Hlavní p5.js skript s herní smyčkou
- `classes/` - Složka obsahující třídy pro různé padající objekty a hráče
  - `FallingObject.js` - Základní třída pro padající objekty
  - `Snowflake.js` - Třída pro sněhové vločky
  - `Raindrop.js` - Třída pro kapky deště
  - `Soot.js` - Třída pro saze
  - `Player.js` - Třída pro hráče
- `images/` - Složka s obrázky používanými ve hře
