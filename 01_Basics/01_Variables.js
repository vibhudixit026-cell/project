const accountId = 188730
let accountEmail = "vibhu@ajaf.com"
accountCity = "Dehradun"
let accountState;
// accountId = 2 // not allowed

accountEmail = "vioawo@daajd.com"
accountPassword = "21223213"
accountCity = "noida"

/* 
prefer not to use var
because of issiues in block scope and functional scope
*/

console.log(accountId);
console.table([accountEmail, accountId, accountPassword, accountCity, accountState])