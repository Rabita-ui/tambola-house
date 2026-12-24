// js/tickets-data.js
// Permanent fixed 300 Tambola tickets (reused across all draws)
// Each ticket is a 3x9 grid (15 numbers total, 5 per row)

function buildFixed300Tickets() {
  const tickets = [];
  for (let t = 1; t <= 300; t++) {
    let seed = t * 99991 + 1234567;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const grid = Array.from({ length: 3 }, () => Array(9).fill(null));
    const colSlots = [2, 2, 1, 2, 1, 2, 1, 2, 2]; // sums to 15
    const rowCounts = [0, 0, 0];

    for (let c = 0; c < 9; c++) {
      const min = c * 10 + 1;
      const max = c === 8 ? 90 : min + 9;
      const pool = [];
      for (let n = min; n <= max; n++) pool.push(n);

      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }

      const picked = pool.slice(0, colSlots[c]).sort((a, b) => a - b);
      const rows = [0, 1, 2]
        .filter(r => rowCounts[r] < 5)
        .sort(() => rand() - 0.5)
        .slice(0, colSlots[c])
        .sort((a, b) => a - b);

      for (let i = 0; i < colSlots[c]; i++) {
        grid[rows[i]][c] = picked[i];
        rowCounts[rows[i]]++;
      }
    }
    tickets.push(grid);
  }
  return tickets;
}

// TICKETS_300[0] = Ticket #1, TICKETS_300[299] = Ticket #300
export const TICKETS_300 = buildFixed300Tickets();
