
const users = [
  { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
  { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
  { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
  { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];

// Задание 1
function getActiveUsers(users) {
  return users.filter(user => user.isActive === true);
}

// Задание 2
const getUserNames = (users) => users.map(user => user.name);

// Задание 3
function findUserById(users, id) {
  const foundUser = users.find(user => user.id === id);
  return foundUser || null;
}

// Задание 4
function getUsersStatistics(users) {
  const active = users.filter(user => user.isActive === true).length;
  const inactive = users.filter(user => user.isActive === false).length;
  
  return {
    total: users.length,
    active: active,
    inactive: inactive
  };
}

// Задание 5
function getAverageAge(users) {
  const totalAge = users.reduce((sum, user) => sum + user.age, 0);
  return totalAge / users.length;
}

// Задание 6
function groupUsersByCity(users) {
  return users.reduce((grouped, user) => {
    if (!grouped[user.city]) {
      grouped[user.city] = [];
    }
    grouped[user.city].push(user);
    return grouped;
  }, {});
}
console.log('1. Активные пользователи:', getActiveUsers(users));
console.log('2. Имена пользователей:', getUserNames(users));
console.log('3. Поиск пользователя с id=3:', findUserById(users, 3));
console.log('3. Поиск пользователя с id=5:', findUserById(users, 5));
console.log('4. Статистика:', getUsersStatistics(users));
console.log('5. Средний возраст:', getAverageAge(users));
console.log('6. Группировка по городам:', groupUsersByCity(users));
