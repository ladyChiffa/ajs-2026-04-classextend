import './Bowman';
import './Swordsman';
import './Magician';
import './Daemon';
import './Undead';
import './Zombie';
import Swordsman from './Swordsman';
import Bowman from './Bowman';
import Magician from './Magician';
import Daemon from './Daemon';
import Undead from './Undead';
import Zombie from './Zombie';

const fighter1 = new Bowman("Angry");
const fighter2 = new Swordsman("Lesley");
const fighter3 = new Magician("Novak");
const fighter4 = new Daemon("Sole");
const fighter5 = new Undead("Prince");
const fighter6 = new Zombie("Matt");

console.log(fighter1);
console.log(fighter2);
console.log(fighter3);
console.log(fighter4);
console.log(fighter5);
console.log(fighter6);
