function toggleTheme() {
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  document.querySelectorAll(".theme-icon").forEach((icon) => {
    icon.textContent = isDark ? "light_mode" : "dark_mode";
  });
}

async function handleContactForm(event) {
  event.preventDefault();
  const form = document.getElementById("contactForm");
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (!name || !email || !message) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: new FormData(form),
    });

    if (!response.ok) {
      throw new Error("No se pudo enviar el mensaje.");
    }

    form.innerHTML = `
      <div class="flex flex-col items-center justify-center py-12 text-center gap-4 animate-fade-in">
        <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
          <span class="material-symbols-outlined text-primary text-4xl">check_circle</span>
        </div>
        <h3 class="font-headline-md text-headline-md text-on-surface dark:text-inverse-on-surface">¡Mensaje enviado con éxito!</h3>
        <p class="font-body-md text-body-md text-on-surface-variant dark:text-surface-variant">
          Gracias por contactarme, ${name}. Te responderé a la brevedad posible.
        </p>
        <button class="text-primary font-label-md hover:underline mt-4" onclick="location.reload()">Enviar otro mensaje</button>
      </div>
    `;
  } catch (error) {
    alert("Ocurrió un error al enviar el mensaje. Inténtalo de nuevo en unos minutos.");
  }
}
