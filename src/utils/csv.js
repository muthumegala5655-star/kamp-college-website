export function exportToCsv(filename, rows) {
  if (!rows || !rows.length) return;
  const keys = Object.keys(rows[0]);
  const lines = [keys.join(',')];
  for (const row of rows) {
    const vals = keys.map(k => {
      const v = row[k] ?? '';
      if (typeof v === 'string' && (v.includes(',') || v.includes('\n') || v.includes('"'))) return `"${v.replace(/"/g,'""')}"`;
      return v;
    });
    lines.push(vals.join(','));
  }
  const csv = lines.join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseCsv(text) {
  const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
  if (!lines.length) return [];
  const headers = lines[0].split(',').map(h => h.trim());
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cells = lines[i].split(',');
    const obj = {};
    for (let j = 0; j < headers.length; j++) obj[headers[j]] = (cells[j] || '').replace(/^"|"$/g, '').replace(/""/g, '"');
    rows.push(obj);
  }
  return rows;
}

export function downloadSampleCsv(filename, headers) {
  const line = headers.join(',') + '\n';
  const blob = new Blob([line], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url);
}
