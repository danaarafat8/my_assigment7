// نموذج الحجز
const bookingForm = document.querySelector("#bookingModal form");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("تم إرسال طلب الحجز بنجاح");

    bookingForm.reset();

    const modal = bootstrap.Modal.getInstance(
        document.getElementById("bookingModal")
    );

    modal.hide();

});