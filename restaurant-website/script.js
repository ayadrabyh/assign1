
// ===============================
// MILANO - BOOKING SYSTEM
// ===============================

// Get booking form and date input
const bookingForm = document.getElementById("bookingForm");
const bookingDate = document.getElementById("bookingDate");

// Set minimum booking date to today
if (bookingDate) {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const formattedDate = `${year}-${month}-${day}`;

    bookingDate.min = formattedDate;
    bookingDate.value = formattedDate;
}

// Handle booking form submission
if (bookingForm) {
    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get customer information
        const customerName = document.getElementById("customerName").value.trim();
        const customerEmail = document.getElementById("customerEmail").value.trim();
        const selectedDate = bookingDate.value;
        const guests = document.getElementById("guests").value;

        // Validate form
        if (!customerName || !customerEmail || !selectedDate || !guests) {
            alert("يرجى تعبئة جميع الحقول المطلوبة.");
            return;
        }

        // Display confirmation message
        alert(
            `شكراً ${customerName}!\n\n` +
            "تم استلام طلب الحجز التجريبي في مطعم MILANO.\n" +
            `تاريخ الحجز: ${selectedDate}\n` +
            `عدد الأشخاص: ${guests}\n\n` +
            "نتمنى لكم تجربة رائعة!"
        );

        // Reset form
        bookingForm.reset();

        // Reset minimum booking date
        if (bookingDate) {
            bookingDate.min = formattedToday();
        }

        // Close Bootstrap modal
        const modalElement = document.getElementById("bookingModal");

        if (modalElement) {
            const modalInstance = bootstrap.Modal.getInstance(modalElement);

            if (modalInstance) {
                modalInstance.hide();
            }
        }

    });
}

// Get today's date in YYYY-MM-DD format
function formattedToday() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}
