import * as React from 'react';
import { useState } from 'react';
import styles from './SitsTextTools.module.scss';
import { ISitsTextToolsProps } from './ISitsTextToolsProps';

import {
  removeBlankRows,
  removeSpaces,
  removeDuplicates,
  quotedCommaList,
  countRows,
  removeSlashNumber,
  addWildcard,
  findDuplicates,
  sitsOrWildcards
} from '../utils/transformations';

const SitsTextTools: React.FC<ISitsTextToolsProps> = () => {
  const [input, setInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');

  const rowCount = countRows(input);

  const copyOutput = async (): Promise<void> => {
    if (!output) {
      return;
    }

    await navigator.clipboard.writeText(output);
  };

  return (
    <div className={styles.sitsTextTools}>
      <h2>SITS Text Tools</h2>

      <p className={styles.description}>
        Format lists and text for use in SITS.
        Processing takes place locally in your browser.
      </p>

      <label htmlFor="sitsInput">
        Input
      </label>

      <textarea
        id="sitsInput"
        className={styles.textArea}
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Paste your text here..."
        rows={12}
      />

      <div className={styles.rowCount}>
        Rows: {rowCount}
      </div>

      <div className={styles.buttonGroup}>
  
  <button
    type="button"
    onClick={() => setOutput(sitsOrWildcards(input))}
  >
    SITS 'or' Wildcards
  </button>

  <button
    type="button"
    onClick={() => setOutput(removeSlashNumber(input))}
  >
    Remove /1, /2...
  </button>

  <button
    type="button"
    onClick={() => setOutput(addWildcard(input))}
  >
    Add /*
  </button>

  <button
    type="button"
    onClick={() => setOutput(findDuplicates(input))}
  >
    Find Duplicates
  </button>
  
  <button
    type="button"
    onClick={() => setOutput(removeBlankRows(input))}
  >
    Remove Blank Rows
  </button>

  <button
    type="button"
    onClick={() => setOutput(removeSpaces(input))}
  >
    Trim Spaces
  </button>

  <button
    type="button"
    onClick={() => setOutput(removeDuplicates(input))}
  >
    Remove Duplicates
  </button>

  <button
    type="button"
    onClick={() => setOutput(quotedCommaList(input))}
  >
    Quoted Comma List
  </button>
</div>

      <label htmlFor="sitsOutput">
        Output
      </label>

      <textarea
        id="sitsOutput"
        className={styles.textArea}
        value={output}
        readOnly
        placeholder="Formatted output will appear here..."
        rows={12}
      />

      <div className={styles.buttonGroup}>
        <button
          type="button"
          onClick={() => void copyOutput()}
          disabled={!output}
        >
          Copy Output
        </button>
      </div>
    </div>
  );
};

export default SitsTextTools;