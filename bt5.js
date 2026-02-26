let teamHistory = [
    {
      name: "Messi",
      position: "Forward",
      nationality: "Argentina",
      seasons: {
        "2021-2022": { matches: 30, goals: 20, assists: 10, yellowCards: 2 },
        "2022-2023": { matches: 32, goals: 19, assists: 16, yellowCards: 3 },
        "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 1 }
      }
    }
  ];
  function generatePlayerSeasonReport(playerName, teamHistory) {
    const player = teamHistory.find(p => p.name === playerName);
    if (!player) {
      return `Không tìm thấy cầu thủ ${playerName}`;
    }
};
