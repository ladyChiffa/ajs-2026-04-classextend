import Magician from '../js/Magician.js';

test("Magician 1", () => {
    const ch = new Magician("Villian");
    expect(ch).toEqual({name: "Villian", type: "Magician", health: 100, level: 1, attack: 10, defence: 40});
});
