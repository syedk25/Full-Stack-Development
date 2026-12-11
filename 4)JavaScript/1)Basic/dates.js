const days = new Date();
console.log(days); // 2026-12-11T01:12:06.737Z

// dates and time method
console.log(days.getFullYear()); // 2026
console.log(days.getMonth()); // 11
console.log(days.getDate()); // 11
console.log(days.getDay()); //5
console.log(days.getHours()); //6
console.log(days.getMinutes()); //42
console.log(days.getSeconds()); //6
console.log(days.getMilliseconds()); //737

// string method
console.log(days.toDateString()); //Fri Dec 11 2026
console.log(days.toTimeString()); //06:42:06 GMT+0530 (India Standard Time)
console.log(days.toLocaleString()); //12/11/2026, 6:42:06 AM

const now = new Date();

/* // live time
let h, m, s;
setInterval(() => {
  h = now.getHours();
  m = now.getMinutes();
  s = now.getSeconds();
  console.clear();
  print(h, m, s);
}, 1000);
function print(h, m, s) {
  console.log(h, ":", m, ":", s);
} */

// timestamps

const dayss = new Date();
const past = new Date("July 1 2022 11:30:28");
// console.log(days.getTime(), past.getTime());
const differ = dayss.getTime() - past.getTime();
console.log(differ);

const mins = Math.round(differ / 1000 / 60);
const hours = Math.round(mins / 60);
const day = Math.round(hours / 24);

console.log(mins);
console.log(hours);
console.log(`this video is published ${day} ago`);

console.log(now.toLocaleDateString()) // 12/11/2026
console.log(now.toDateString())  // Fri Dec 11 2026
console.log(now.toLocaleTimeString()) // 11:22:20 PM
console.log(now.toLocaleString()) // 12/11/2026, 11:22:20 PM



