const { faker } = require('@faker-js/faker');

function generateUserData() {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email(),
    mobile: faker.phone.number('##########'),
    password: faker.internet.password({ length: 8 }) + '1@&$' // Ensure strong password
  };
}

module.exports = { generateUserData };