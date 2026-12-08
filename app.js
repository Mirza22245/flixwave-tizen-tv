(function () {
  "use strict";

  var target = "https://www.flixwave.online/?category=Popular&page=1";
  var launchButton = document.getElementById("launch");
  var message = document.getElementById("message");

  function openFlixwave() {
    message.textContent = "Opening Flixwave…";
    // Top-level navigation avoids iframe restrictions such as X-Frame-Options.
    // Whether the site and its playback work depends on its own policies and the TV browser engine.
    window.location.href = target;
  }

  launchButton.addEventListener("click", openFlixwave);

  document.addEventListener("keydown", function (event) {
    var key = event.key;
    var code = event.keyCode;

    if (key === "Enter" || key === " " || code === 13 || code === 29460) {
      if (document.activeElement === launchButton) {
        event.preventDefault();
        openFlixwave();
      }
    }

    // Samsung remote Back key: return to the launcher when possible.
    if (key === "Backspace" || code === 8 || code === 10009) {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        event.preventDefault();
      }
    }
  });

  window.addEventListener("load", function () {
    launchButton.focus();
  });
}());
