export default class Character {
    constructor(name, type) {
        if (name.length < 2 || name.length > 10) {
            throw new Error("Name has to be from 2 to 10 symbols");
        }
        if (!["Bowman", "Swordsman", "Magician", "Daemon", "Undead", "Zombie"].includes(type)) {
            throw new Error("Unexpected type");
        }
        this.name = name;
        this.type = type;
        this.health = 100;
        this.level = 1;
        this.attack = 0;
        this.defence = 0;
    }

    levelUp() {
        if(this.health <= 0) {
            throw new Error("Unable to level up a dead one");
        }
        this.level++;
        this.attack += Math.ceil(this.attack * 0.2);
        this.defence += Math.ceil(this.defence * 0.2);
        this.health = 100;
    }

    damage(points) {
        this.health -= Math.ceil(points * (1 - this.defence / 100));
        if (this.health <= 0) {
            this.health = 0;
        }
    }
}