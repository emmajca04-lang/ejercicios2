const book = {
    title: "Starside",
    author: "Alex Aster",
    yearOfPublication: 2025,
    genre: "Romance",
    sinopsis: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",}

const aco = {
    ...book
    title: 'Aco',
    author: 'idk',
}

aco.title = 'Andorino'

console.log('El objecto book', book)
console.log('El objeto aco', aco)
   

const bookShelf = {
    genre: "Romance",
    books: [
        {
            title: "Starside",
            format: "Tapa dura",
            author: "Alex Aster"
        },
        {
            title: "Pride and Prejudice",
            format: "Tapa dura",
            author: "idk"
        },
        {
            title: "The Notebook",
            format: "Tapa blanda",
            author: "idk"
        }
    ]}

console.log(bookShelf.books[1].title)




const order = {
  id: 'A-1023',
  customer: { name: 'Gutufacio', address: 'Calle Falsa 123' },
  items: ['Pizza barbacoa', 'Refresco'],
  status: 'Preparando',
  total: 18.5,
}


/* Muestra el nombre del cliente, el número de productos y el segundo producto.
Cambia el estado a 'Enviado'.
Añade la propiedad deliveryMinutes con valor 30.
Añade 'Helado' a los productos y suma 3,5 € al total.
Muestra el objeto final. */


// 1

console.log(order.customer.name);
console.log(order.items.length);
console.log(order.items[1]);

// 2

order.status = 'Enviado';

// 3

order.deliveryMinutes = 30;

// 4 

order.items.push('Helado');
order.total = order.total + 3.5;

// 5

console.log(order);


/**Ejercicio 1 (básico) · La ficha del coche
Godofredo vende su coche y quiere tener sus datos en un objeto.
1. Crea un objeto car con estas propiedades: marca 'Seat' , modelo 'Ibiza' , año 2019, color
'rojo' , 45000 kilómetros y que no es eléctrico. Usa los nombres de propiedad que aparecen en
la salida esperada.
2. Muestra Seat Ibiza (2019) · 45000 km usando las propiedades del objeto.
3. Godofredo hace un último viaje de 320 km: actualiza los kilómetros sin escribir el resultado a
mano.
4. Añade la propiedad owner con valor 'Godofredo' .
5. Muestra car.price y explica en un comentario por qué sale ese valor.
6. Muestra el objeto final.
Salida esperada al final:
{
brand: 'Seat',
model: 'Ibiza',
year: 2019,
color: 'rojo',
kilometers: 45320,
isElectric: false,
owner: 'Godofredo'
} */

const car = {
    brand: 'Seat',
    model: 'Ibiza',
    year: 2019,
    color: 'rojo',
    kilometers: 45000,
    isElectric: false
}