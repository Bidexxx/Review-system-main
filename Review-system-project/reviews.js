document.addEventListener('DOMContentLoaded', function () {
    const stars = document.querySelectorAll('.star');
    const feedback = document.getElementById('feedback');
    const submitBtn = document.getElementById('submit-review');
    const thankyouMsg = document.getElementById('thankyou-message');
    let selectedRating = 0;

    // Star hover/select logic
    stars.forEach((star, idx) => {
        star.addEventListener('mouseover', () => {
            highlightStars(idx + 1);
        });
        star.addEventListener('focus', () => {
            highlightStars(idx + 1);
        });
        star.addEventListener('mouseout', () => {
            highlightStars(selectedRating);
        });
        star.addEventListener('blur', () => {
            highlightStars(selectedRating);
        });
        star.addEventListener('click', () => {
            selectedRating = idx + 1;
            highlightStars(selectedRating);
        });
        star.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                selectedRating = idx + 1;
                highlightStars(selectedRating);
            }
        });
    });

    function highlightStars(rating) {
        stars.forEach((star, i) => {
            if (i < rating) {
                star.classList.add('selected');
            } else {
                star.classList.remove('selected');
            }
        });
    }

    submitBtn.addEventListener('click', function () {
        if (selectedRating === 0) {
            alert('Please select a star rating.');
            return;
        }
        // Optionally, send data to server here
        document.querySelector('.stars').classList.add('hidden');
        feedback.classList.add('hidden');
        submitBtn.classList.add('hidden');
        thankyouMsg.classList.remove('hidden');
    });
});
