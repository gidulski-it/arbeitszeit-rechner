/**
 * Arbeitszeit Rechner Pro — Export Utilities
 *
 * Functions for exporting history data as TXT and printing.
 */

import { formatHoursMinutes } from './timeUtils';

/**
 * Export history entries as a downloadable .txt file.
 * @param {Array} entries - Array of work time entries
 */
export function exportAsTXT(entries) {
  if (!entries.length) return;

  let text = 'Arbeitszeit Historie\n';
  text += '====================\n\n';

  let totalGleit = 0;

  entries.forEach((entry) => {
    totalGleit += entry.gleit;

    text += `Datum: ${entry.date}\n`;
    text += `Start: ${entry.start} | Ende: ${entry.end}\n`;
    text += `Pause: ${entry.pause} min\n`;
    text += `Gearbeitet: ${formatHoursMinutes(entry.worked)} (${entry.worked.toFixed(2)} h)\n`;
    text += `Gleitzeit: ${formatHoursMinutes(entry.gleit)} (${entry.gleit.toFixed(2)} h)\n`;
    text += '-------------------\n\n';
  });

  text += `GESAMT Gleitzeit: ${formatHoursMinutes(totalGleit)} (${totalGleit.toFixed(2)} h)`;

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `arbeitszeit_${new Date().toISOString().slice(0, 10)}.txt`;
  link.click();

  URL.revokeObjectURL(url);
}

/**
 * Export history entries as a downloadable .csv file.
 * @param {Array} entries - Array of work time entries
 */
export function exportAsCSV(entries) {
  if (!entries.length) return;

  const header = 'Datum;Start;Ende;Pause (min);Gearbeitet (h);Gleitzeit (h)\n';
  const rows = entries.map((entry) =>
    `${entry.date};${entry.start};${entry.end};${entry.pause};${entry.worked.toFixed(2)};${entry.gleit.toFixed(2)}`
  );

  const totalGleit = entries.reduce((sum, e) => sum + e.gleit, 0);
  rows.push(`;;;;;;`);
  rows.push(`GESAMT;;;;;${totalGleit.toFixed(2)}`);

  const csv = header + rows.join('\n');
  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `arbeitszeit_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();

  URL.revokeObjectURL(url);
}

/**
 * Open a print-friendly window with history entries.
 * @param {Array} entries - Array of work time entries
 */
export function printHistory(entries) {
  if (!entries.length) return;

  let totalGleit = 0;

  const rows = entries.map((entry) => {
    totalGleit += entry.gleit;
    return `
      <tr>
        <td>${entry.date}</td>
        <td>${entry.start}</td>
        <td>${entry.end}</td>
        <td>${entry.pause} min</td>
        <td>${formatHoursMinutes(entry.worked)}</td>
        <td style="color: ${entry.gleit >= 0 ? '#10b981' : '#f43f5e'}; font-weight: 600;">
          ${formatHoursMinutes(entry.gleit)}
        </td>
      </tr>
    `;
  }).join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Arbeitszeit Historie</title>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; padding: 30px; color: #1e293b; }
        h2 { margin-bottom: 20px; color: #0f172a; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th { background: #f1f5f9; color: #475569; text-align: left; padding: 10px 12px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; }
        td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
        .total { font-size: 16px; font-weight: 700; margin-top: 10px; padding: 12px; background: #f8fafc; border-radius: 8px; }
        @media print { body { padding: 0; } }
      </style>
    </head>
    <body>
      <h2>⏱ Arbeitszeit Historie</h2>
      <table>
        <thead>
          <tr>
            <th>Datum</th>
            <th>Start</th>
            <th>Ende</th>
            <th>Pause</th>
            <th>Gearbeitet</th>
            <th>Gleitzeit</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="total">
        Gesamt Gleitzeit: <span style="color: ${totalGleit >= 0 ? '#10b981' : '#f43f5e'}">${formatHoursMinutes(totalGleit)} (${totalGleit.toFixed(2)} h)</span>
      </div>
      <script>window.print()<\/script>
    </body>
    </html>
  `;

  const printWindow = window.open('', '_blank');
  printWindow.document.write(html);
  printWindow.document.close();
}
