import { faker } from '@faker-js/faker';
export class RandomDataUtil
{
    static getRandomfirstname()
    {
        return faker.person.firstName();
    }

    static getRandomLastName()
    {
        return faker.person.lastName();
    }

    static getRandomfullName()
    {
        return faker.person.fullName();
    }
    static getRandomEmail()
    {
        return faker.internet.email();
    }
    static getRandomPhone()
    {
        return faker.phone.number();
    }
    static getrandomUsername()
    {
        return faker.internet.username();
    }
    static getrandompassword()
    {
        return faker.internet.password();
    }
    static getRandomCity()
    {
        return faker.location.city();
    }
    static getRandomState()
    {
        return faker.location.state();
    }
    static getRandomCountry()
    {
        return faker.location.country();
    }
    static GetrandomZipcode()
    {
        return faker.location.zipCode();
    }
    static getRandomAddress()
    {
        return faker.location.streetAddress();
    }
    static getRandomPassword(length:number=10,):string
    {
        return faker.internet.password({length});
    }
    static getRandomAlphanumeric(length:number):string
    {
        return faker.string.alphanumeric(length);
    }
    static getRandomnumeric(length:number):string
    {
        return faker.string.numeric(length);
    }
    static getRandomUUID():string
    {
        return faker.string.uuid();
    }
}