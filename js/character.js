import { d6 } from "./dices";

export const character = {
    
    name: "",
    player: "",
    class: "",
    glory: 0,
    fame: "Vagabond",

    strength: calculate_score(),
    dexterity: calculate_score(),
    constitution: calculate_score(),
    intelligence: calculate_score(),
    wisdom: calculate_score(),
    charisma: calculate_score(),

    str_mod: calculate_modifier(this.strength),
    dex_mod: calculate_modifier(this.dexterity),
    con_mod: calculate_modifier(this.constitution),
    int_mod: calculate_modifier(this.intelligence),
    wis_mod: calculate_modifier(this.wisdom),
    cha_mod: calculate_modifier(this.charisma),

    starting_gold: calculate_gold(),

}

function calculate_score() {

    return d6() + d6() + d6();
}

function calculate_gold() {

    return d6() + d6();
}

function calculate_modifier(score) {

    if (score === 18) {return 3}
    else if (score > 15) {return 2}
    else if (score > 12) {return 1}
    else if (score > 8) {return 0}
    else if (score > 5) {return (-1)}
    else {return (-2)}
}

