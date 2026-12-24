/** Example records for the independent portfolio demonstration. */
export const pets = [
  { id: 'mira', name: 'Мира', species: 'dog', age: '3 года', sex: 'девочка', size: 'Средний', summary: 'Любит прогулки и спокойное общение.', story: 'Пример анкеты собаки: знакомство, характер и условия будущего дома.' },
  { id: 'rik', name: 'Рик', species: 'dog', age: '2 года', sex: 'мальчик', size: 'Крупный', summary: 'Активный и любознательный друг.', story: 'Пример анкеты собаки, которая с интересом исследует мир.' },
  { id: 'luna', name: 'Луна', species: 'cat', age: '1 год', sex: 'девочка', size: 'Маленький', summary: 'Ласковая кошка, ценит уют и тишину.', story: 'Пример анкеты кошки для демонстрации каталога.' },
  { id: 'tisha', name: 'Тиша', species: 'cat', age: '4 года', sex: 'мальчик', size: 'Маленький', summary: 'Спокойный и внимательный компаньон.', story: 'Пример карточки с описанием характера и ухода.' },
];

export function filterPets({ species = 'all', query = '', size = 'all' } = {}) {
  const needle = query.trim().toLocaleLowerCase('ru');
  return pets.filter(pet => (species === 'all' || pet.species === species)
    && (size === 'all' || pet.size === size)
    && [pet.name, pet.summary].some(value => value.toLocaleLowerCase('ru').includes(needle)));
}
