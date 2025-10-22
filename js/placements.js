// 1. Data Structure: Map years directly to the image file paths.
// Use the file names you uploaded. Adjust the path (e.g., 'images/')
// to match your file structure.
const placementImagePaths = {
  // Assuming these files are in an 'images' folder or similar accessible location
  2024: "../images/banner/imgi_129_PowerPoint-Presentation-scaled.jpg",
  2023: "../images/banner/imgi_104_Picture-1-4.png",
  2022: "images/Screenshot 2025-10-04 115808.png",

  // Use placeholders for years where you don't have a specific image yet
  2021: "images/placeholder_2021.jpg",
  2020: "images/placeholder_2020.jpg",
  2019: "images/placeholder_2019.jpg",
  2018: "images/placeholder_2018.jpg",
  "2017-or-before": "images/placeholder_2017_or_before.jpg",
};

// 2. The main click handler function
function handleYearChange(event) {
  const clickedButton = event.target;
  const button = clickedButton.closest(".year-button");
  if (!button) return;

  const selectedYear = button.getAttribute("data-year");
  const placementImage = document.getElementById("placement-image");
  const batchYearSpan = document.getElementById("batch-year");

  const imagePath = placementImagePaths[selectedYear];

  // A. Update Button Styles (Deactivate all, Activate clicked)
  document.querySelectorAll(".year-button").forEach((btn) => {
    btn.classList.remove(
      "active-year",
      "bg-blue-600",
      "text-white",
      "shadow-md",
      "hover:bg-blue-700"
    );
    btn.classList.add("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
  });

  button.classList.remove("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
  button.classList.add(
    "active-year",
    "bg-blue-600",
    "text-white",
    "shadow-md",
    "hover:bg-blue-700"
  );

  // B. Update Section Title
  if (batchYearSpan) {
    batchYearSpan.textContent =
      selectedYear === "2017-or-before" ? "2017 or Before" : selectedYear;
  }

  // C. Update Image Source
  if (placementImage && imagePath) {
    placementImage.src = imagePath;
    placementImage.alt = `TCS Placement Records for ${selectedYear}`;
  } else if (placementImage) {
    // Show a message if image path is not defined
    placementImage.src = "";
    placementImage.alt = "No placement record image available for this year.";
    // You may want to hide the image if src is empty: placementImage.style.display = 'none';
  }
}

// 3. Attach the event listener and initialize
document.addEventListener("DOMContentLoaded", () => {
  const yearButtonsContainer = document.getElementById("year-buttons");
  if (yearButtonsContainer) {
    yearButtonsContainer.addEventListener("click", handleYearChange);
  }

  // Trigger the initial load for 2024
  const defaultButton = document.querySelector(
    '.year-button[data-year="2024"]'
  );
  if (defaultButton) {
    defaultButton.click();
  }
});
