var users = {
    firstName: "k",
    lastName: "syed",
    skill: "Full Stack Web Development",
    isActive: true,
    age: 30,

}

for(var user in users){
    console.log(`${user} : ${users[user]}`);
}

// iterate over the keys of (object || array)