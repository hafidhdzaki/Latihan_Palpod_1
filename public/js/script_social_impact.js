document.addEventListener("DOMContentLoaded", () => {
  // Data lokal langsung disimpan di dalam variabel (pengganti respons backend)
  const localData = {
    infoCards: [
      {
        icon: "..",
        title: "Community Growth",
        desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      },
      {
        icon: ".,",
        title: "Sustainable Partnership",
        desc: "Donec laoreet ligula eu tempor sagittis lorem ipsum.",
      },
    ],
    testimonials: [
      {
        title: "Transformative Experience",
        text: "Working with Xenon Bank was a transformative experience for my business. The tailored solutions and friendly staff exceeded my expectations. I highly recommend them.",
        author: "Cody Fisher",
        role: "Small business owner",
        score: "5.0",
        image: "https://i.pravatar.cc/150?img=11",
      },
      {
        title: "Expert Support",
        text: "The expert support I received from Xenon Bank was unmatched. They went above and beyond to help me reach my financial goals for my business.",
        author: "Jenny Wilson",
        role: "Entrepreneur",
        score: "5.0",
        image: "https://i.pravatar.cc/150?img=5",
      },
    ],
  };

  const infoContainer = document.getElementById("info-cards-container");
  infoContainer.innerHTML = "";
  localData.infoCards.forEach((cardData) => {
    const infoCard = document.createElement("div");
    infoCard.className = "info-card";
    infoCard.innerHTML = `
            <div class="info-icon">${cardData.icon}</div>
            <div class="info-content">
                <h5>${cardData.title}</h5>
                <p>${cardData.desc}</p>
            </div>
        `;
    infoContainer.appendChild(infoCard);
  });

  const testimonialContainer = document.getElementById("testimonial-container");
  testimonialContainer.innerHTML = "";
  localData.testimonials.forEach((item) => {
    const card = document.createElement("div");
    card.className = "testimonial-card";
    card.innerHTML = `
            <div class="quote-box">“</div>
            <h4>${item.title}</h4>
            <p>${item.text}</p>
            <div class="author-wrapper">
                <div class="author-info">
                    <img src="${item.image}" alt="${item.author}">
                    <div class="author-text">
                        <h5>${item.author}</h5>
                        <span>${item.role}</span>
                    </div>
                </div>
                <div class="author-rating">
                    <span>★</span> ${item.score}
                </div>
            </div>
        `;
    testimonialContainer.appendChild(card);
  });
});
