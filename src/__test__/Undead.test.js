import Undead from '../js/Undead.js';

test("Undead 1", () => {
    const ch = new Undead("Villian");
    expect(ch).toEqual({name: "Villian", type: "Undead", health: 100, level: 1, attack: 40, defence: 10});
});
