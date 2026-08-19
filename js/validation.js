/**
 * Contact Form Client Validation
 */
function initContactValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    let isValid = true;

    // Reset errors
    form.querySelectorAll('.error-message').forEach(el => el.textContent = '');

    const name = form.querySelector('#name');
    const phone = form.querySelector('#phone');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    if (!name.value.trim()) {
      showError(name, 'الاسم مطلوب');
      isValid = false;
    }

    if (!phone.value.trim()) {
      showError(phone, 'رقم الهاتف مطلوب');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      showError(email, 'صيغة البريد الإلكتروني غير صحيحة');
      isValid = false;
    }

    if (!message.value.trim()) {
      showError(message, 'نص الرسالة مطلوب');
      isValid = false;
    }

    if (isValid) {
      showToast('تم إرسال رسالتك بنجاح');
      form.reset();
    }
  });
}

function showError(inputElement, msg) {
  const errorEl = inputElement.parentElement.querySelector('.error-message');
  if (errorEl) errorEl.textContent = msg;
}

// Form
// 1. تهيئة الخدمة باستخدام الـ Public Key
(function() {
    emailjs.init("QfaNvZn3OppHZGyu2"); // ضع هنا الـ Public Key الخاص بك
})();

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
      event.preventDefault();

      // تغيير حالة الزر أثناء الإرسال
      submitBtn.disabled = true;
      submitBtn.innerText = "جاري الإرسال...";
      formStatus.innerText = "";

      const serviceID = "service_vz5cmqy";   // ضع هنا الـ Service ID
      const templateID = "template_st94uw1"; // ضع هنا الـ Template ID

      emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
          submitBtn.disabled = false;
          submitBtn.innerText = "إرسال";
          formStatus.style.color = "green";
          formStatus.innerText = "تم إرسال رسالتك بنجاح! سنقوم بالرد عليك قريباً.";
          contactForm.reset();
        }, (error) => {
          submitBtn.disabled = false;
          submitBtn.innerText = "إرسال";
          formStatus.style.color = "red";
          formStatus.innerText = "حدث خطأ أثناء الإرسال، يرجى المحاولة لاحقاً.";
          console.error("EmailJS Error:", error);
        });
    });
  }
});