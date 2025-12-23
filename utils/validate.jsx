export const checkValidData = (name, email, password) => {

  const isValidName = /^[A-Za-z ]+$/.test(name);

  const isEmailVaild = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
    email
  );
  const isPasswordValid =
    /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&\-+=()])(?=\S+$).{8,20}$/.test(
      password
    );


  if (!isValidName) return "Not a valid Name";
  if (!isEmailVaild) return "Email Id is not valid";
  if (!isPasswordValid) return "Password Id is not valid";

  return null;
};
