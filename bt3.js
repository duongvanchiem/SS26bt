let players = [
    { name: "Messi", goals: 25 },
    { name: "Ronaldo", goals: 30 },
    { name: "Neymar", goals: 18 },
    { name: "Mbappe", goals: 13 },
    { name: "De Bruyne", goals: 0 }
  ];
  function getFilteredTotalGoals(minGoals, teamPlayers) {
    let filteredPlayers = teamPlayers.filter(player => player.goals >= minGoals);
    let totalGoals = filteredPlayers.reduce((sum, player) => sum + player.goals, 0);
    return totalGoals;
  }