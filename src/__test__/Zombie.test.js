import Zombie from '../js/Zombie.js';

test("Zombie 1", () => {
    const ch = new Zombie("Villian");
    expect(ch).toEqual({name: "Villian", type: "Zombie", health: 100, level: 1, attack: 10, defence: 40});
});
