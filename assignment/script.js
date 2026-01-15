function validateForm() {
  const firstName = document.getElementById("firstName").value;
  const lastName = document.getElementById("lastName").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const terms = document.getElementById("terms").checked;

  // Letters only validation
  const namePattern = /^[A-Za-z]+$/;
  if (!namePattern.test(firstName)) {
    alert("First Name should contain letters only.");
    return false;
  }

  if (!namePattern.test(lastName)) {
    alert("Last Name should contain letters only.");
    return false;
  }

  // Phone number validation
  if (isNaN(phone)) {
    alert("Phone Number should contain numbers only.");
    return false;
  }

  // Password match validation
  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return false;
  }

  // Terms checkbox
  if (!terms) {
    alert("You must agree to the terms and conditions.");
    return false;
  }

  alert("Registration Successful!");
  return true;
}
