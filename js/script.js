  document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".dropdown-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation(); // prevent document click from closing immediately

        const dropdownId = btn.getAttribute("data-dropdown");
        const dropdownMenu = document.getElementById(dropdownId);

        // Close all other dropdowns
        document.querySelectorAll(".dropdown-menu").forEach((menu) => {
          if (menu !== dropdownMenu) menu.classList.add("hidden");
        });

        // Toggle the clicked one
        dropdownMenu.classList.toggle("hidden");
      });
    });

    // Close dropdowns if clicked outside
    document.addEventListener("click", () => {
      document.querySelectorAll(".dropdown-menu").forEach((menu) =>
        menu.classList.add("hidden")
      );
    });
  });
