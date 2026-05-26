import { faker } from '@faker-js/faker';

export function randomEmail() {
  return faker.internet.email();
}

export function randomName() {
  return faker.person.fullName();
}
