onload = () => {
    const c = setTimeout(() => {
      document.body.classList.remove("not-loaded");
      clearTimeout(c);
    }, 1000);

    const bgMusic = document.getElementById("bgMusic");
    if (bgMusic) {
        bgMusic.volume = 0.7;
        bgMusic.play().catch(err => {
            console.log("Autoplay prevented by browser:", err);
            // Tambahkan listener 1x klik pada body/halaman untuk menyalakan lagu jika diblokir
            document.body.addEventListener('click', () => {
                bgMusic.play();
            }, { once: true });
        });
    }
  };
  