import Swordsman from '../js/Swordsman.js';

test("Swordsman 1", () => {
    const ch = new Swordsman("Villian");
    expect(ch).toEqual({name: "Villian", type: "Swordsman", health: 100, level: 1, attack: 40, defence: 10});
});
