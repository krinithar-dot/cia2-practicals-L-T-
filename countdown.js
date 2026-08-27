const EventEmitter = require("events");

const countdownEmitter = new EventEmitter();

countdownEmitter.on("timeUp", () => {

console.log("Notification: Time is up!");

});

let seconds = 5;

const timer = setInterval(() => {

console.log("Remaining:", seconds);

seconds--;

if (seconds === 0) {

clearInterval(timer);

countdownEmitter.emit("timeUp");

}

}, 1000);