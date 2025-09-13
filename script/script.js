const formCard = document.getElementById("form-card");
const fNameInput = document.getElementById("first-name");
const lNameInput = document.getElementById("last-name");
const emailInput = document.getElementById("email");
// const enquiryInput = document.getElementById("enquiry");
const messageInput = document.getElementById("message");
const consentInput = document.getElementById("consent");
// const msgCard = document.querySelector('.card__success_message');
// const input = document.querySelectorAll('input');
// const textarea = document.querySelector('textarea');


let data;

const handleSubmit = (e) => {
    e.preventDefault(e);
    
    const formData = new FormData(e.target);
    data = Object.fromEntries(formData);
    
    console.log(data);

    if (
        /^[a-zA-Z\s]+$/.test(data.first_name) &&
        /^[a-zA-Z\s]+$/.test(data.last_name) &&
        /^\S+@\S+\.\S+$/.test(data.email) &&
        data.enquiry === 'on' &&
        data.message.trim() !== '' &&
        data.consent === 'on'
    ) {
        document.querySelector('.card__success_message').classList.toggle('card__success_message-toggled');

        document.querySelector('.card__success_message p').textContent = '';
        document.querySelector('.card__success_message p').textContent = `Thanks for completing the form. We'll be in touch soon!`;
    }


    if (!/^[a-zA-Z\s]+$/.test(data.first_name)) {
        fNameInput.setAttribute('aria-invalid', 'true');
        document.querySelector('#first-name-error').classList.add('error-active');
        fNameInput.classList.add('error-active');

        // document.querySelector('.error-message1').textContent = '';
        // setTimeout(() => { 
        //     document.querySelector('.error-message1').textContent = `This field is required`;
        // }, 500);
    } else {
        fNameInput.toggleAttribute("aria-invalid", false);
        document.querySelector('#first-name-error').classList.remove('error-active');
        fNameInput.classList.remove('error-active');
    }


    if (!/^[a-zA-Z\s]+$/.test(data.last_name)) {
        lNameInput.setAttribute('aria-invalid', 'true');
        document.querySelector('#last-name-error').classList.add('error-active');
        lNameInput.classList.add('error-active');

        // document.querySelector('.error-message2').textContent = '';
        // setTimeout(() => { 
        //     document.querySelector('.error-message2').textContent = `This field is required`;
        // }, 500);
    } else {
        lNameInput.toggleAttribute("aria-invalid", false);
        document.querySelector('#last-name-error').classList.remove('error-active');
        lNameInput.classList.remove('error-active');
    }


    if (!/^\S+@\S+\.\S+$/.test(data.email)) {
        emailInput.setAttribute('aria-invalid', 'true');
        document.querySelector('#email-error').classList.add('error-active');
        emailInput.classList.add('error-active');

        // document.querySelector('.error-message3').textContent = '';
        // setTimeout(() => { 
        //     document.querySelector('.error-message3').textContent = `Please enter a valid email address`;
        // }, 500);
    } else {
        emailInput.toggleAttribute("aria-invalid", false);
        document.querySelector('#email-error').classList.remove('error-active');
        emailInput.classList.remove('error-active');
    }


    if (data.enquiry !== 'on') {
        document.querySelector('fieldset').setAttribute('aria-invalid', 'true');
        document.querySelector('#enquiry-error').classList.add('error-active');

        // document.querySelector('.error-message4').textContent = '';
        // setTimeout(() => { 
        //     document.querySelector('.error-message4').textContent = `Please select a query type`;
        // }, 500);
    } else {
        document.querySelector('fieldset').toggleAttribute("aria-invalid", false);
        document.querySelector('#enquiry-error').classList.remove('error-active');
    }


    if (data.message.trim() === '') {
        messageInput.setAttribute('aria-invalid', 'true');
        document.querySelector('#message-error').classList.add('error-active');
        messageInput.classList.add('error-active');

        // document.querySelector('.error-message5').textContent = '';
        // setTimeout(() => { 
        //     document.querySelector('.error-message5').textContent = `This field is required`;
        // }, 500);
    } else {
        messageInput.toggleAttribute("aria-invalid", false);
        document.querySelector('#message-error').classList.remove('error-active');
        messageInput.classList.remove('error-active');
    }


    if (data.consent !== 'on') {
        consentInput.setAttribute('aria-invalid', 'true');
        document.querySelector('#consent-error').classList.add('error-active');

        // document.querySelector('.error-message6').textContent = '';
        // setTimeout(() => { 
        //     document.querySelector('.error-message6').textContent = `To submit this form, please consent to being contacted`;
        // }, 500);
    } else {
        consentInput.toggleAttribute("aria-invalid", false);
        document.querySelector('#consent-error').classList.remove('error-active');
    }

};



const toggleError = function () {
    console.log(this.dataset.error);
    const dataError = this.dataset.error

    this.toggleAttribute("aria-invalid", false);
    this.classList.remove('error-active');

    document.getElementById(dataError).classList.remove('error-active');
}

const keepGreenBg = function () {
    if (document.querySelector('#general-enquiry:checked')) {
        document.querySelector('.card__general_enquiry').style.border = '1px solid hsl(169, 82%, 27%)';
        document.querySelector('.card__general_enquiry').style.boxShadow = 'inset 0 0 0 0.2px var(--green-600)';
        document.querySelector('.card__general_enquiry').style.backgroundColor = 'hsl(148, 38%, 91%)';
    } else {
        document.querySelector('.card__general_enquiry').style.border = '';
        document.querySelector('.card__general_enquiry').style.boxShadow = '';
        document.querySelector('.card__general_enquiry').style.backgroundColor = '';
    }

    if (document.querySelector('#support-request:checked')) {
        document.querySelector('.card__support_request').style.border = '1px solid hsl(169, 82%, 27%)';
        document.querySelector('.card__support_request').style.boxShadow = 'inset 0 0 0 0.2px var(--green-600)';
        document.querySelector('.card__support_request').style.backgroundColor = 'hsl(148, 38%, 91%)';
    } else {
        document.querySelector('.card__support_request').style.border = '';
        document.querySelector('.card__support_request').style.boxShadow = '';
        document.querySelector('.card__support_request').style.backgroundColor = '';
    }
}

keepGreenBg();

document.querySelectorAll('input[name="enquiry"]').forEach((input) => {
    input.addEventListener('change', keepGreenBg);
});



formCard.addEventListener("submit", handleSubmit);

document.querySelectorAll('input, textarea').forEach((item) => {
    item.addEventListener('input', toggleError);
});



