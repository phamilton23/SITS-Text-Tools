import * as React from 'react';
import { useState } from 'react';
import styles from './SitsTextTools.module.scss';
import { ISitsTextToolsProps } from './ISitsTextToolsProps';
import ListComparison from './ListComparison';

import {
  countRows,
  sitsOrWildcards,
  removeSlashNumber,
  addWildcard,
  addSemicolons,
  quotedCommaList,
  starAndBar,
  goldSemicolons,
  eVisionBars,
  sitsExclusion,
  findDuplicates,
  removeDuplicates,
  removeBlankRows,
  removeSpaces
} from '../utils/transformations';

type ToolView = 'textTools' | 'compare';

const SitsTextTools: React.FC<ISitsTextToolsProps> = () => {
  const [input, setInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');
  const [activeView, setActiveView] =
    useState<ToolView>('textTools');

  const rowCount = countRows(input);

  const clearInput = (): void => {
    setInput('');
    setOutput('');
  };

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

      <div className={styles.tabs}>
        <button
          type="button"
          className={
            activeView === 'textTools'
              ? styles.activeTab
              : styles.tab
          }
          onClick={() => setActiveView('textTools')}
        >
          Text Tools
        </button>

        <button
          type="button"
          className={
            activeView === 'compare'
              ? styles.activeTab
              : styles.tab
          }
          onClick={() => setActiveView('compare')}
        >
          Compare Lists
        </button>
      </div>

      {activeView === 'textTools' && (
        <div>
          <div className={styles.inputHeader}>
            <label htmlFor="sitsInput">
              Input
            </label>
          </div>

          <textarea
            id="sitsInput"
            className={styles.textArea}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Paste your text here..."
            rows={12}
          />

          <div className={styles.inputFooter}>
            <div className={styles.rowCount}>
              Rows: {rowCount}
            </div>

            <button
              type="button"
              className={styles.clearButton}
              onClick={clearInput}
              disabled={!input && !output}
            >
              Clear Input
            </button>
          </div>

          <div className={styles.buttonGroup}>
            <button
              type="button"
              className={styles.blueButton}
              onClick={() => setOutput(sitsOrWildcards(input))}
            >
              SITS 'or' Wildcards
            </button>

            <button
              type="button"
              className={styles.blueButton}
              onClick={() => setOutput(removeSlashNumber(input))}
            >
              Remove /1, /2...
            </button>

            <button
              type="button"
              className={styles.blueButton}
              onClick={() => setOutput(addWildcard(input))}
            >
              Add /*
            </button>

            <button
              type="button"
              className={styles.greenButton}
              onClick={() => setOutput(addSemicolons(input))}
            >
              Add Semicolons
            </button>

            <button
              type="button"
              className={styles.greenButton}
              onClick={() => setOutput(quotedCommaList(input))}
            >
              Commas with Quotes
            </button>

            <button
              type="button"
              className={styles.greenButton}
              onClick={() => setOutput(starAndBar(input))}
            >
              Star and Bar
            </button>

            <button
              type="button"
              className={styles.redButton}
              onClick={() => setOutput(goldSemicolons(input))}
            >
              Gold Semicolons
            </button>

            <button
              type="button"
              className={styles.redButton}
              onClick={() => setOutput(eVisionBars(input))}
            >
              eVision Bars
            </button>

            <button
              type="button"
              className={styles.redButton}
              onClick={() => setOutput(sitsExclusion(input))}
            >
              SITS Exclusion
            </button>

            <button
              type="button"
              className={styles.yellowButton}
              onClick={() => setOutput(removeBlankRows(input))}
            >
              Remove Blank Rows
            </button>

            <button
              type="button"
              className={styles.yellowButton}
              onClick={() => setOutput(removeSpaces(input))}
            >
              Remove Spaces
            </button>

            <button
              type="button"
              className={styles.yellowButton}
              onClick={() => setOutput(removeDuplicates(input))}
            >
              Remove Duplicates
            </button>

            <button
              type="button"
              className={styles.yellowButton}
              onClick={() => setOutput(findDuplicates(input))}
            >
              Find Duplicates
            </button>
          </div>

          <div className={styles.inputHeader}>
          <label htmlFor="sitsOutput">
            Output
          </label>

          <button
            className={styles.clearButton}
            type="button"
            onClick={() => void copyOutput()}
            disabled={!output}
          >
            Copy Output
          </button>
        </div>

        <textarea
          id="sitsOutput"
          className={styles.textArea}
          value={output}
          readOnly
          placeholder="Formatted output will appear here..."
          rows={12}
        />

        </div>
      )}

      {activeView === 'compare' && (
        <ListComparison />
      )}
    </div>
  );
};

export default SitsTextTools;