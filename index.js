// Cria o herói com nome e experiência.
const hero = {
  name: "Spider-Man",
  experience: 5001
}
// Defini o nível do herói de acordo com o valor de sua experiência.
const xp = hero['experience']
if(xp < 1000){
  hero['level'] = "Ferro";
} else if (xp >= 1000 && xp <= 2000) {
  hero['level'] = "Bronze";
} else if (xp > 2000 && xp <= 5000){
  hero['level'] = "Prata";
} else if (xp > 5000 && xp <= 7000){
  hero['level'] = "Ouro";
} else if (xp > 7000 && xp <= 8000){
  hero['level'] = "Platina";
} else if (xp > 8000 && xp <= 9000){
  hero['level'] = "Ascendente";
} else if (xp > 9000 && xp <= 10000){
  hero['level'] = "Imortal";
} else if (xp > 10000){
  hero['level'] = "Radiante";
}
// Imprime o nome e o nível do herói.
console.log(`O herói de nome ${hero['name']} está no nível de ${hero['level']}`)