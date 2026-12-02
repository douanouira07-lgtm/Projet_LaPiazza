document.addEventListener('DOMContentLoaded', function() {
        const form = document.getElementById('reservationForm');
        const reserveTopBtn = document.querySelector('.btn-reserve');
        const dateInput = document.getElementById('date');

        // منع اختيار تاريخ قديم
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);

        // تمرير سلس للفورم
        reserveTopBtn.addEventListener('click', function() {
            document.getElementById('fullName').focus();
            form.scrollIntoView({ behavior: 'smooth' });
        });

        // التثبت وإرسال الحجز
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('fullName').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const date = dateInput.value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;

            if (name.length < 3) {
                alert("الرجاء إدخال الاسم الكامل بشكل صحيح.");
                return;
            }

            if (!email.includes('@') || !email.includes('.')) {
                alert("الرجاء إدخال بريد إلكتروني صحيح.");
                return;
            }

            if (phone.length < 8) {
                alert("الرجاء إدخال رقم هاتف صحيح.");
                return;
            }

            alert(`Grazie ${name} ! 🍕\nVotre table pour ${guests} personne(s) est réservée le ${date} à ${time}.\nConfirmation envoyée à ${email}.`);
            form.reset();
        });
    });