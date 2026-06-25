// src/composables/usePlugins.js
import { onMounted, onBeforeUnmount } from "vue";
import $ from "jquery";

export function usePlugins() {
  // Function to apply background images
  const applyBackgroundImages = () => {
    $("[data-bg]").each(function () {
      const bg = $(this).data("bg");
      if (bg) {
        $(this).css("background-image", `url(${bg})`);
      }
    });
  };

  // Initialize LightGallery
  const initializeLightGallery = async () => {
    const galleryElements = document.querySelectorAll(".lightgallery");
    if (galleryElements.length > 0) {
      const { default: lightGallery } = await import("lightgallery");
      galleryElements.forEach((el) => {
        lightGallery(el);
      });
    }
  };

  // Initialize Isotope for grid layouts
  const initializeIsotope = async () => {
    const grid = document.querySelector(".grid");
    if (grid) {
      const { default: Isotope } = await import("isotope-layout");
      new Isotope(grid, {
        itemSelector: ".grid-item",
        layoutMode: "masonry",
      });
    }
  };

  // Mobile Navigation
  const mobiNav = () => {
    const navButton = $(".nav-button-wrap");
    const mainMenu = $(".main-menu");

    if (navButton.length > 0) {
      navButton.on("click", function () {
        mainMenu.toggleClass("vismobmenu");
      });
    }
  };

  // Cleanup function for event listeners
  const cleanupPlugins = () => {
    $(".nav-button-wrap").off("click");
  };

  // Function to initialize all plugins
  const initializePlugins = () => {
    applyBackgroundImages();
    initializeLightGallery();
    initializeIsotope();
    mobiNav();
  };

  // Vue lifecycle hooks
  onMounted(() => {
    initializePlugins();
  });

  onBeforeUnmount(() => {
    cleanupPlugins();
  });

  // Return functions if needed elsewhere
  return {
    initializeLightGallery,
    initializeIsotope,
    mobiNav,
    initializePlugins,
    cleanupPlugins,
  };
}
