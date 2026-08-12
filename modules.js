/* Vamos a ver cómo funcionan los módulos a modo demostrativo.

Para ello vamos a empezar creando una nueva constante en nuestro fichero */

/* const person = {
    name: "Stephen",
    surname: "Strange"
};
 */

/* Esta constante existe dentro de nuestro archivo modules.js, pero si queremos utilizarlo, por ejemplo, en main.js tendremos que exportarlo de su propio archivo.

Para realizar esta exportación le añadiremos la palabra reservada export a dicha constante: */

export const person = {
    name: "Stephen",
    surname: "Strange"
};

/* De esta manera, esta constante ya podrá “salir” de su archivo modules.js.

Ahora que tenemos lista nuestra constante, vamos a volver a el fichero main.js e importar dicha constante con destructuring (ya que gracias a estos métodos podemos manejar nuestros ficheros como si fueran objetos): */

/* Si tras este paso, y en el propio archivo main.js hacemos un console.log de la constante person importada del archivo modules.js podremos ver que efectivamente nos trae la información de nuestro objeto, por lo que en este punto tenemos de manera aislada una parte de un script que podemos utilizar al exportarlo en cualquier fichero JavaScript que tengamos en nuestra aplicación.

Vamos a probar con otro ejemplo con una función: */
export const sayHello = () => {
    console.log("hello")
};

/* Hay otro método para exportar e importar información sin destructuring llamado export default, esto lo que hace es exportar por defecto una constante.

Esto lo que hará es, por un lado, permitirnos importar sin destructuring la información que exportemos de esta forma y, por otro lado, habilitar el renombrado de esta información en el fichero donde lo importemos. 

--
export const person = {
  name: "Stephen",
  surname: "Strange",
};

export const sayHello = () => {
  console.log("Hello!");
};

const DEV_LAN = "JavaScript";

export default DEV_LAN; 
--

En nuestro module.js vamos a exportar por defecto la constante DEV_LAN , por lo que vamos a importar esta misma constante en main.js:

import './style.css'
import javascriptLogo from './javascript.svg'
import { setupCounter } from './counter.js'
import DEV_LAN, {person, sayHello} from "./modules";

console.log(person);
sayHello();
console.log(DEV_LAN)
[...] */

/* Si comprobamos el console.log de mainLanguage veremos que se trata de la misma constante que hemos exportado por defecto, pero que hemos renombrado a la hora de importarla en el fichero main.js.

Por convención, la información exportada por defecto es la información principal de nuestro fichero, siendo las exportadas sin más las “opcionales” o “utilidades” adicionales del mismo fichero.

Para empezar a trabajar con este sistema de archivos recomendamos utilizar el export normal, ya que si es el renombrado una de las características más llamativas del export default, el export normal también nos lo permite de la siguiente forma.

import DEV_LAN, {person as personObject, sayHello} from "./modules";

console.log(personObject); */

/* Como podeis comprobar, gracias a la palabra reservada as le estamos asignando un alias a nuestra constante importada, renombrando de una manera más “suave” dicha constante y pudiendo utilizar su alias en nuestro fichero.

Importante, estamos renombrando como personObject a person en el archivo main.js, pero no estamos sustituyendo su nombre original. Aunque no tenga mucho sentido, podemos ponerle un apodo diferente en cualquier fichero donde importemos esta constante.

Además de esto, tenemos que tener en cuenta que si renombramos una constante a través del import no podremos usar su nombre original en ese fichero, porque estamos importandonos, en el caso del ejemplo, person COMO personObject. */