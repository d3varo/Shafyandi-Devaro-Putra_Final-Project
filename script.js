
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".media-img");

  images.forEach((img) => {
    if (img.complete) {
      img.classList.add("is-loaded");
    } else {
      img.addEventListener("load", () => {
        img.classList.add("is-loaded");
      });
      img.addEventListener("error", () => {
        img.classList.add("is-loaded");
      });
    }
  });

  const modal = document.getElementById("preview-modal");

  // Hentikan bagian modal jika halaman saat ini tidak memiliki elemen modal (misal profile.html)
  if (!modal) return;

  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalLink = document.getElementById("modal-link");
  const triggers = document.querySelectorAll(".preview-trigger");

  // Fungsi untuk membuka modal dan mengisi konten secara dinamis via DOM
  function openModal(trigger) {
    // Ambil sumber gambar dari atribut data-img atau src jika pemicunya adalah <img>
    const imgSrc = trigger.dataset.img || trigger.getAttribute("src");
    const title = trigger.dataset.title || "";
    const desc = trigger.dataset.desc || "";
    const link = trigger.dataset.link || "";

    modalImg.src = imgSrc;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;

    // Tampilkan tombol tautan eksternal hanya jika atribut data-link tersedia
    if (modalLink) {
      if (link) {
        modalLink.href = link;
        modalLink.style.display = "inline-flex";
      } else {
        modalLink.style.display = "none";
      }
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  // Fungsi untuk menutup modal
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modalImg.src = "";
  }

  // Pasang event listener klik ke setiap gambar/tombol pemicu
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openModal(trigger));
  });
  
  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
});