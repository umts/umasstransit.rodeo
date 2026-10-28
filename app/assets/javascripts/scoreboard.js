$(function () {
  $(".scoreboard").on("click", "button.fullscreen", function () {
    const scoreboard = $(".scoreboard-content").get(0);
    if (scoreboard.requestFullscreen) {
      scoreboard.requestFullscreen();
    }
  });
});
