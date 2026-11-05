export const getRows = (input: string): string[] => {
  return input.split(/\r?\n/);
};

export const countRows = (input: string): number => {
  return getRows(input)
    .filter(row => row.trim() !== '')
    .length;
};

export const sitsOrWildcards = (input: string): string => {
  return getRows(input)
    .map(row => row.trim())
    .filter(row => row !== '')
    .join('·|');
};

export const removeSlashNumber = (input: string): string => {
    return getRows(input)
        .map(row => row.replace(/\/\d+$/, ''))
        .join('\n');
};

export const addWildcard = (input: string): string => {
  return getRows(input)
    .map(row => row.trim())
    .filter(row => row !== '')
    .map(row => `${row}/·*`)
    .join('·|');
};

export const addSemicolons = (input: string): string => {
  return getRows(input)
    .map(row => row.trim())
    .filter(row => row !== '')
    .join(';');
};

export const starAndBar = (input: string): string => {
  return getRows(input)
    .map(row => row.trim())
    .filter(row => row !== '')
    .map(row => `${row}·*`)
    .join('·|');
};

export const goldSemicolons = (input: string): string => {
  return getRows(input)
    .map(row => row.trim())
    .filter(row => row !== '')
    .join('·;');
};

export const eVisionBars = (input: string): string => {
  return getRows(input)
    .map(row => row.trim())
    .filter(row => row !== '')
    .join('^|');
};

export const sitsExclusion = (input: string): string => {
  return getRows(input)
    .map(row => row.trim())
    .filter(row => row !== '')
    .map(row => `·!${row}`)
    .join('·&');
};

export const quotedCommaList = (input: string): string => {
  return getRows(input)
    .map(row => row.trim())
    .filter(row => row !== '')
    .map(row => `'${row.replace(/'/g, "''")}'`)
    .join(',');
};

export const findDuplicates = (input: string): string => {
    const rows = getRows(input)
        .map(row => row.trim())
        .filter(row => row !== '');

        const counts = new Map<string, number>();

        rows.forEach(row => {
            counts.set(row, (counts.get(row) || 0) + 1);
        });

        return Array.from(counts.entries())
            .filter(([, count]) => count > 1)
            .map(([value]) => value)
            .join('\n');
};

export const removeDuplicates = (input: string): string => {
  const rows = getRows(input)
    .map(row => row.trim())
    .filter(row => row !== '');

  return Array.from(new Set(rows)).join('\n');
};

export const removeBlankRows = (input: string): string => {
  return getRows(input)
    .filter(row => row.trim() !== '')
    .join('\n');
};

export const removeSpaces = (input: string): string => {
  return input.replace(/ /g, '');
};