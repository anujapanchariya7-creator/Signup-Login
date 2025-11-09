function login(userName, password) {
  let users = ["Anuja", "Rajesh", "Pooja", "Rahul"];
  let correctPassword = "Emp@123";

  if (!users.includes(userName)) {
    return "User Not Found, Please Signup";
  } else if (password !== correctPassword) {
    return "Wrong Password....";
  } else {
    return "Login Successful...";
  }
}

// Example Tests
console.log(login("Anuja", "Emp@123")); // Login Successful...
console.log(login("Sneha", "Emp@123")); // User Not Found, Please Signup
console.log(login("Pooja", "12345"));   // Wrong Password....
