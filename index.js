// Bus Seats Mangement System //

let availableSeats = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

let bookedSeats = [];

let userInput = prompt(
  "Welcome to the Bus Seats Management System! Please choose one of the following: \n 1.Book Seat \n 2. Cancel Seat \n 3. Show Available Seats \n",
);

let seatFound = false;

if (userInput == 1) {
  let seatNumber = prompt("Enter the seat number you want to book (1-15):");
  for (let a = 0; a < availableSeats.length; a++) {
    if (availableSeats[a] == seatNumber) {
      let seatBookedSuccess = availableSeats.splice(a, 1);
      bookedSeats.push(seatBookedSuccess);
      seatFound = true;
      alert(`Seat ` + seatNumber + ` has been booked successfully!`);
      break;
    }
  }
  if (!seatFound) {
    alert("Seat Already Booked!");
  }
  console.log("Available Seats " + availableSeats);
  console.log("Booked Seats " + bookedSeats);
} else if (userInput == 2) {
  let seatNumber = prompt("Enter the seat number you want to book (1-15):");
  for (let a = 0; a < bookedSeats.length; a++) {
    if (seatNumber == bookedSeats[a]) {
      let cancelSeat = bookedSeats.splice(a, 1);
      availableSeats.push(cancelSeat);
      seatFound = true;
      break;
    }
  }
  if (!seatFound) {
    alert("Not Cancel");
  }
  console.log("Available Seats " + availableSeats);
  console.log("Booked Seats " + bookedSeats);
} else if (userInput == 3) {
  for (let i = 0; i < availableSeats.length; i++) {
    document.write(availableSeats[i] + "<br>");
  }
} else {
  alert("Please enter a valid option: ");
}
