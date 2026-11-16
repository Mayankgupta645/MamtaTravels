(function () {
  var reviews = [
    {
      quote: 'I book the cab for my parent, they were very happy and well manner driver. Booking again for sure.',
      author: 'D. S.V.S Badrinath Mohit'
    },
    {
      quote: 'I had an amazing experience with this tour and travel service. From the very beginning, the booking process was smooth and hassle-free. The team was highly professional, responsive, and ensured that all my travel needs were taken care of.',
      author: 'Tauseef Ahmed'
    },
    {
      quote: 'Best service in agra.',
      author: 'Nitin yadav'
    },
    {
      quote: 'Best experience of my life.',
      author: 'Riya Pamnani'
    },
    {
      quote: 'It was a great experience with Mamta Travel. Great facilities were provided, the driver was very kind and polite, even the car was very luxurious.',
      author: 'Ajay Pal Singh'
    },
    {
      quote: 'Best tour and travel company. I traveled from Delhi airport to Jaipur with my friend.',
      author: 'Prince Upadhyay'
    },
    {
      quote: 'I traveled last month to Agra Jaipur Delhi, a Golden Triangle trip with my foreign friend. The service was very nice, comfortable and drivers had an idea with proper details.',
      author: 'Vaishali Sharma'
    }
  ];

  document.querySelectorAll('[data-review-carousel]').forEach(function (carousel) {
    var quote = carousel.querySelector('[data-review-quote]');
    var author = carousel.querySelector('[data-review-author]');
    var position = carousel.querySelector('[data-review-position]');
    var previous = carousel.querySelector('[data-review-previous]');
    var next = carousel.querySelector('[data-review-next]');
    var slide = carousel.querySelector('.review-slide');
    var index = 0;
    var timer;

    if (!quote || !author || !position || !previous || !next || !slide) {
      return;
    }

    function showReview(nextIndex, direction) {
      index = (nextIndex + reviews.length) % reviews.length;
      carousel.querySelector('.review-slider').setAttribute('data-direction', direction);
      quote.textContent = reviews[index].quote;
      author.textContent = reviews[index].author;
      position.textContent = (index + 1) + ' / ' + reviews.length;
      slide.classList.remove('is-active');
      void slide.offsetWidth;
      slide.classList.add('is-active');
    }

    function startTimer() {
      window.clearInterval(timer);
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      timer = window.setInterval(function () {
        showReview(index + 1, 'next');
      }, 7000);
    }

    previous.addEventListener('click', function () {
      showReview(index - 1, 'previous');
      startTimer();
    });

    next.addEventListener('click', function () {
      showReview(index + 1, 'next');
      startTimer();
    });

    carousel.addEventListener('mouseenter', function () {
      window.clearInterval(timer);
    });

    carousel.addEventListener('mouseleave', startTimer);
    carousel.addEventListener('focusin', function () {
      window.clearInterval(timer);
    });
    carousel.addEventListener('focusout', function (event) {
      if (!carousel.contains(event.relatedTarget)) {
        startTimer();
      }
    });

    showReview(0, 'next');
    startTimer();
  });
}());
