import Daemon from '../js/Daemon.js';

test("Daemon 1", () => {
    const ch = new Daemon("Villian");
    expect(ch).toEqual({name: "Villian", type: "Daemon", health: 100, level: 1, attack: 25, defence: 25});
});
