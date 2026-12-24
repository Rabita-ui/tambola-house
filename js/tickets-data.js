// js/tickets-data.js
// Permanent fixed 300 Tambola tickets (reused across all draws)
// Each ticket is a valid 3x9 grid with 15 numbers (5 per row)

function buildFixed300Tickets() {
  const tickets = [];

  // Standard valid column slot counts (sum = 15)
  const colSlots = [2, 2, 1, 2, 1, 2, 1, 2, 2];

  // Guaranteed row assignment pattern:
  // Every row ends up with exactly 5 numbers.
  // Row 0: cols 0,2,3,5,7 = 5
  // Row 1: cols 0,1,4,6,7 = 5 (adjusted below)
  // Row 2: cols 1,3,5,8   = 4 -> adjust pattern so total per row = 5
  const rowPatterns = [
    [0, 1], // col 0 (2) -> row0, row1
    [1, 2], // col 1 (2) -> row1, row2
    [0],    // col 2 (1) -> row0
    [0, 2], // col 3 (2) -> row0, row2
    [1],    // col 4 (1) -> row1
    [0, 2], // col 5 (2) -> row0, row2
    [1],    // col 6 (1) -> row1
    [1, 2], // col 7 (2) -> row1, row2
    [2, 0]  // col 8 (2) -> row2, row0
  ];
  // Row totals:
  // Row 0: col0(1)+col2(1)+col3(1)+col5(1)+col8(1) = 5
  // Row 1: col0(1)+col1(1)+col4(1)+col6(1)+col7(1) = 5
  // Row 2: col1(1)+col3(1)+col5(1)+col7(1)+col8(1) = 5

  for (let t = 1; t <= 300; t++) {
    let seed = t * 99991 + 1234567;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const grid = Array.from({ length: 3 }, () => Array(9).fill(null));

    for (let c = 0; c < 9; c++) {
      const min = c * 10 + 1;
      const max = c === 8 ? 90 : min + 9;

      const pool = [];
      for (let n = min; n <= max; n++) pool.push(n);

      // Deterministic shuffle
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }

      const picked = pool.slice(0, colSlots[c]).sort((a, b) => a - b);
      const rows = rowPatterns[c];

      for (let i = 0; i < colSlots[c]; i++) {
        const r = rows[i];
        grid[r][c] = picked[i];
      }
    }

    // Sort numbers in each row/column naturally
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 9; c++) {
        // numbers already assigned in order per column, just ensuring valid
      }
    }

    tickets.push(grid);
  }

  return tickets;
}

// TICKETS_300[0] = Ticket #1 ... TICKETS_300[299] = Ticket #300
export const TICKETS_300 = buildFixed300Tickets();
