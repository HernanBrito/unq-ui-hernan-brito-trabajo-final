Guia para recorrer todas las funcionalidades del juego y poder ejecutarlo.
 
1) clonar el repo de github: git clone https://github.com/HernanBrito/unq-ui-hernan-brito-trabajo-final.git
2) Una vez dentro de la carpeta raiz del proyecto ejecutamos `npm install`
3) Una vez instaladas las dependencias, creamos nuestro archivo `.env` a partir del ejemplo que viene en el repo:
```
cp .env.example .env

```
 
(en Windows: `copy .env.example .env`). El archivo `.env` debe estar en la raíz del proyecto y define dos variables, **ambas obligatorias**:
 
```
PORT=5173 (o el que quieras)
VITE_API_URL=https://word-api-pied.vercel.app

```
 
- `PORT`: puerto en el que va a correr la aplicación. Podés cambiarlo por el que quieras (por ejemplo `PORT=3000`).
- `VITE_API_URL`: URL de la API que nos brinda la cátedra.
Si falta alguna de las dos, la aplicación no levanta y muestra un mensaje indicando cuál falta. Si el puerto elegido ya está ocupado, también falla en lugar de usar otro.
 
4) Una vez creado el archivo `.env` ejecutamos `npm run dev`, el cual nos va a levantar la web en `http://localhost:<PORT>` (con el valor por defecto: `http://localhost:5173`).

## Caso de prueba
### 1. Cadena y puntaje
 
Ingresar estas palabras, una por vez:
 
| Paso | Palabra | Resultado esperado | Puntaje |
|------|---------|--------------------|---------|
| 1 | `casa` | Se agrega a la cadena. **Arranca el contador** (15 s). Indica que la próxima palabra empieza con **A**. | 4 |
| 2 | `árbol` | Se agrega (la "a" final de `casa` coincide con la "á" inicial, se ignoran las tildes). El contador **vuelve a 15 s**. | 9 |
| 3 | `luna` | Se agrega. Indica que la próxima palabra empieza con **A**. | 13 |
 
### 2. Palabras inválidas
 
Sin dejar que se agote el tiempo, ingresar a continuación de `luna`:
 
| Palabra | Mensaje esperado |
|---------|------------------|
| `asdfgh` | La palabra no existe. |
| `casa` | La palabra ya fue utilizada. |
| `sol` | La palabra no respeta la regla de encadenamiento. |
| `hola mundo` | Ingresá una sola palabra, solo con letras. |
| *(vacío)* | Escribí una palabra. |
 
En todos los casos la palabra **no se agrega** a la cadena, el puntaje **no cambia** y el contador **no se reinicia**.
 
### 3. Fin de partida y leaderboard
 
1. Dejar pasar los 15 segundos sin ingresar ninguna palabra.
2. Aparece **¡FIN DE LA PARTIDA!** con **Palabras encadenadas: 3** y **Puntaje final: 13**, y el formulario se deshabilita.
3. La partida queda registrada en **Mejores puntajes** (se guarda en `localStorage`, por lo que persiste al recargar la página).
4. Presionar **Jugar otra vez**: se vacía la cadena, el puntaje vuelve a 0 y el contador queda en 15 s hasta la primera palabra.

### 4. Easter egg (grilla del abecedario)


En un principio se pensó que al completar todo el abcedario aparezca el easterEgg, pero al diccionario ser tan estricto resulta imposible poder recorrer todas las letras, asi que decidí que se habilité con la mitad del mismo.

Debajo del formulario hay una grilla con las letras del abecedario. Cada letra se enciende cuando una palabra de la cadena **empieza** con ella.
La **Ñ** está en dorado desde el inicio (ninguna palabra termina en "ñ", por lo que no se puede encadenar a menos que se inicie con alguna palabra con ñ) y no cuenta.
 
Al completar **13 letras distintas** (la mitad de las 26 jugables) se activa un efecto especial.
Para verlo, ingresar esta cadena de 13 palabras (iniciales distintas):
 

Ademas al completar el easter egg se te pone una estrella dorada en el leaderboard y hay unos efectos con sonidos.
```
cruz → zumo → orden → navidad → dulce → esquí → isla → álbum → muy → yogur → reloj → jamás → sol
```
 
| Paso | Palabra | Puntaje acumulado | Letras completadas |
|------|---------|-------------------|--------------------|
| 1 | `cruz` | 4 | 1 |
| 2 | `zumo` | 8 | 2 |
| 3 | `orden` | 13 | 3 |
| 4 | `navidad` | 20 | 4 |
| 5 | `dulce` | 25 | 5 |
| 6 | `esquí` | 30 | 6 |
| 7 | `isla` | 34 | 7 |
| 8 | `álbum` | 39 | 8 |
| 9 | `muy` | 42 | 9 |
| 10 | `yogur` | 47 | 10 |
| 11 | `reloj` | 52 | 11 |
| 12 | `jamás` | 57 | 12 |
| 13 | `sol` | 60 | **13** → aparece **¡EL EASTER EGG!** |
 
> Cada palabra debe ingresarse antes de que se agoten los 15 segundos del turno.