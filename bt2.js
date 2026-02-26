let player = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchesPlayed: 35
  };
  
  addPerformanceScore(player);
  function addPerformanceScore(player) {
    let performance = (player.goals + player.assists) / player.matchesPlayed;
    performance = Number(performance.toFixed(2));
    player.performancePerMatch = performance;
    player.isKeyPlayer = performance >= 1.0;
    console.log(player);
  }