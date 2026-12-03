const fruits = ['Manzana', 'Pera', 'Sandia', 'Kiwi'];

// Muestra cuántas frutas hay
console.log(fruits.length);

// Muestra la primera fruta
console.log(fruits[0]);

// Muestra la última fruta usando length
console.log(fruits[fruits.length - 1]);

// Cambia Pera por Melón
fruits[1] = 'Melón';

// Añade Plátano al final
fruits.push('Plátano');

// Añade Fresa al principio
fruits.unshift('Fresa');

// Comprueba si el array incluye Kiwi
console.log(fruits.includes('Kiwi'));

// Muestra en qué posición está Sandía
console.log(fruits.indexOf('Sandía'));

// Elimina Sandía con splice
fruits.splice(3, 1);

// Haz una copia y añade Uva solo a la copia
const fruitsCopy = [...fruits];
fruitsCopy.push('Uva');

console.log(fruits);
console.log(fruitsCopy);



/* Muestra Hay 4 invitados usando length.
Muestra el penúltimo invitado usando length.
Intercambia el primer invitado y el último.
Añade 'Xindasvinto' al final solo si no está ya en la lista.
Repite el paso anterior con 'Rutofisio' y comprueba que no se duplica.
Quita a 'Rodofasio' buscando antes su posición.
Cuela a 'Ruperta' en la segunda posición con splice.
Muestra La lista está llena si hay 5 invitados o más, y Queda sitio si no.
Muestra en mayúsculas el nombre del primer invitado.
Haz una copia, quítale los dos primeros invitados y muestra la original y la copia. */

const guests = ['Godofredo', 'Rutofisio', 'Rodofasio', 'Gumersinda'];

// Muestra Hay 4 invitados usando length.
console.log('Hay ' + guests.length + ' invitados');


// Muestra el penúltimo invitado usando length.
console.log(guests[guests.length - 2]);


// Intercambia el primer invitado y el último.
const aux = guests[0];
guests.splice(0, 1, guests[guests.length - 1]);
guests.splice(guests.length - 1, 1, aux);

// Añade 'Xindasvinto' al final solo si no está ya en la lista.
if (guests.includes('Xindasvinto') === false) { // o guests.indexOf('Xindasvinto') === -1
  guests.push('Xindasvinto'); 
}

console.log(guests);

// Repite el paso anterior con 'Rutofisio' y comprueba que no se duplica.
if (guests.includes('Rutofisio') === false) {
  guests.push('Rutofisio');
}
console.log(guests);


// Quita a 'Rodofasio' buscando antes su posición.
const position = guests.indexOf('Rodofasio');
guests.splice(position, 1);

// Otra forma de hacerlo
guests.splice(guests.indexOf('Rodofasio'), 1);



// Cuela a 'Ruperta' en la segunda posición con splice.
guests.splice(1, 0, 'Ruperta');


// Muestra La lista está llena si hay 5 invitados o más, y Queda sitio si no.
if (guests.length >= 5) {
  console.log('La lista está llena');
} else {
  console.log('Queda sitio');
}


// Muestra en mayúsculas el nombre del primer invitado.
console.log(guests[0].toUpperCase());


// Haz una copia, quítale los dos primeros invitados y muestra la original y la copia.
const guestsCopy = guests.toSpliced();

guestsCopy.splice(0, 2);

console.log(guests, guestsCopy);

/*
  1. Crea un array que contenga un listado de tareas. Las tareas tienen un texto y pueden estar completadas o pendientes. 
*/
const tasks = ['Lavar los platos: completado', 'Hacer la compra: pendiente', 'Estudiar JavaScript: pendiente'];


/*
  2. Crea un array que contenga un listado de vehículos. Usa al menos 5 propiedades en cada vehículo. 
*/

const vehicles = ['BMW', 'Mercedes', 'Audi', 'Susuki', 'Toyota'];



/*
  3. Imagina que estás en un supermercado haciendo la compra y tienes que comprar lo que está 
  en la variable shoppingList.

  Crea una función a la que le pases dos parámetros, el array de la compra, y el elemento que has comprado
  esa función debe buscar el elemento en el array y eliminarlo.

  Por ejemplo, si le paso un array ['pepino', 'tomate', 'sandía'] y el string 'tomate', debe devolver un array ['pepino', 'sandía']
*/
const shoppingList = [
  'x2 leche de coco',
  'pimiento rojo',
  'pimiento verde',
  'x6 garrafas de agua',
  'aguacates',
  'avena',
  'tomate frito',
  'pepino'
];

function removeItemFromShoppingList(list, element) { 
  list.splice(list.indexOf(element), 1);
  return list;
}

console.log(removeItemFromShoppingList(shoppingList, 'pimiento rojo'));
console.log(shoppingList);


/**
 
Repite el ejercicio anterior sin modificar el array que le pasas como parámetro a la función.
Si ya has hecho el ejercicio anterior sin modificar el array, hazlo modificándolo.*/

function removeItemFromShoppingList(list, element) { 
  list.splice(list.indexOf(element), 1);
  return list;
}

console.log(removeItemFromShoppingList(shoppingList.toSpliced(), 'pimiento rojo'));
console.log(shoppingList);



/*
  1. Dado el siguiente carrito de la compra, calcular el precio total y mostrarlo por pantalla con console.log
*/
const shoppingCart = [
	{ product: 'Red wine', price: 20, quantity: 1},
  { product: 'water', price: 1, quantity: 2 },
  { product: 'Pizza carbonara', price: 10, quantity: 3 },
  { product: 'Tiramisú', price: 5.99, quantity: 2 }
]

// shoppingCart[0].price * currentValue.price
const initialValue = 0;
const sumWithInitial = shoppingCart.reduce(
  (accumulator, currentValue) => accumulator + currentValue.price * currentValue.quantity,
  initialValue, 
);

console.log(sumWithInitial); 



/*
  2. Crea un array que contenga un listado de tareas. Las tareas tienen un texto y pueden estar completadas o pendientes. A continuación filtra el array para mostrar todas las 
  tareas que están completadas y luego todas las tareas que están pendientes.
*/

const tareas = ['Lavar los platos: completado', 'Hacer la compra: pendiente', 'Estudiar JavaScript: pendiente'];


if (tareas.includes('completado')) {
  console.log('Tareas completadas')
} else {
  console.log('Tareas pendientes')
}




/*
 3. Dado el listado de frutas que ponemos a continuación, recórrelo y crea otro array de igual longitud donde en cada elemento, aparezca el nombre de la fruta y si crece o no en un árbol.
   - Las que crecen en los árboles son las manzanas, las peras, las granadas y los plátanos.
*/

const frutas = ['manzana', 'pera', 'granada', 'platano', 'uva', 'melón', 'sandía'];


/* 
   4. Dado el carrito de la compra del ejercicio 1, transforma ese array en otro que contenga además los impuestos. Por ejemplo, el primer elemento será:
	  { product: 'Red wine', price: 20, quantity: 1, taxes: 2 }

   Asumiremos que los impuestos son el 10% del precio total del producto.

   PD: La idea es que recorras el array original y lo transformes en otro con esa propiedad.
*/


/* 
   4. Dado el carrito de la compra del ejercicio 1, transforma ese array en otro que contenga además los impuestos. Por ejemplo, el primer elemento será:
	  { product: 'Red wine', price: 20, quantity: 1, taxes: 2 }

   Asumiremos que los impuestos son el 10% del precio total del producto.

   PD: La idea es que recorras el array original y lo transformes en otro con esa propiedad.
*/


/*
   5. Dado el carrito de la compra del ejercicio 1, implementa una función que permita eliminar una unidad de producto del carrito de la compra basándose 
   en el nombre del producto. Por ejemplo, si la función se invoca con "Red wine", el array debe eliminar ese elemento de la lista porque solo hay 1, pero si se invoca con
   "Tiramisú", simplemente se restará uno a la propiedad quantity de ese elemento.
*/