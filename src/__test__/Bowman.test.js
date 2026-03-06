import Bowman from '../js/Bowman.js';

test("Bowman 1", () => {
    const ch = new Bowman("Villian");
    expect(ch).toEqual({name: "Villian", type: "Bowman", health: 100, level: 1, attack: 25, defence: 25});
});
