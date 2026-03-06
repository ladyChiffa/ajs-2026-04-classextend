import Character from '../js/Character.js';

test("Character 1", () => {
    const ch = new Character("Villian", "Swordsman");
    expect(ch).toEqual({name: "Villian", type: "Swordsman", health: 100, level: 1, attack: 0, defence: 0});
});

test("Character failed 1", () => {
    expect(() => {new Character("1", "Swordsman")} ).toThrow();
});

test("Character failed 2", () => {
    expect(() => {new Character("Zade", "Fistfighter")} ).toThrow();
});

test("Character levelUp failed", () => {
    const ch = new Character("Villian", "Swordsman"); 
    ch.health = 0;
    expect(() => {ch.levelUp()} ).toThrow();
});

test("Character levelUp", () => {
    const ch = new Character("Villian", "Swordsman"); 
    ch.health = 10;
    ch.attack = 40;
    ch.defence = 10;
    ch.levelUp();
    expect(ch).toEqual({name: "Villian", type: "Swordsman", health: 100, level: 2, attack: 48, defence: 12});
});

test("Character damage 1", () => {
    const ch = new Character("Villian", "Swordsman"); 
    ch.health = 100;
    ch.attack = 40;
    ch.defence = 10;
    ch.damage(30);
    expect(ch).toEqual({name: "Villian", type: "Swordsman", health: 73, level: 1, attack: 40, defence: 10});
});

test("Character damage 1", () => {
    const ch = new Character("Villian", "Swordsman"); 
    ch.health = 15;
    ch.attack = 40;
    ch.defence = 10;
    ch.damage(30);
    expect(ch).toEqual({name: "Villian", type: "Swordsman", health: 0, level: 1, attack: 40, defence: 10});
});
