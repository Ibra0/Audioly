const password = document.getElementById("password");

const passwordEyeSvg = document.getElementById("passwordEyeSvg");

const eyeSvg = `
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="black" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/>
  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
</svg>`;

const eyeOffSvg = `
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"/>
</svg>`;

let isEyeVisible = true;

function toggleEyeIcon() {
  passwordEyeSvg.innerHTML = isEyeVisible ? eyeOffSvg : eyeSvg;
  password.type = isEyeVisible ? "text" : "password";
  isEyeVisible = !isEyeVisible;
}

const forgotPassword = document.getElementById("forgotPassword");
forgotPassword.addEventListener("click", function () {
  window.location.href = "/forgotPassword";
});

const showAlert = (type, msg) => {
  const markup = `<div class="alert alert--${type}">${msg}</div>`;
  document.querySelector("body").insertAdjacentHTML("afterbegin", markup);
};

const hideAlert = () => {
  const el = document.querySelector(".alert");
  if (el) el.parentElement.removeChild(el);
}


const login = async (email, password) => {
  try {
    const res = await axios({
      method: "post",
      url: "http://127.0.0.1:8000/api/users/login",
      data: {
        email: email,
        password: password,
      },
    });
    //console.log(res);
    //if (res.data.status === "success") {
    //  location.assign("/studio");
    //}

    if(res.data.status === "success"){
      showAlert("success", "Logged in successfully!");
      window.setTimeout(() => {
        hideAlert();
        location.assign("/studio");
      }, 1500);
    }
  } catch (err) {
    //alert(err.response.data.message);
    showAlert("error", err.response.data.message);
    window.setTimeout(hideAlert, 1500);

  }
};

document.getElementById("submitForm").addEventListener("click", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  login(email, password);
  
});
