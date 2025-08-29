 function toggleForms() {
      document.getElementById("signin-form").classList.toggle("hidden");
      document.getElementById("signup-form").classList.toggle("hidden");
    }

    function signIn() {
      document.getElementById("signin-message").classList.remove("hidden");
    }

    function signUp() {
      document.getElementById("signup-message").classList.remove("hidden");
    }