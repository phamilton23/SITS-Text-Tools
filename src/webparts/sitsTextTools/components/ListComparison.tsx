import * as React from 'react';
import { useState } from 'react';
import styles from './SitsTextTools.module.scss';

import {
  compareLists,
  IListComparisonResult
} from '../utils/transformations';

const ListComparison: React.FC = () => {
  const [list1, setList1] = useState<string>('');
  const [list2, setList2] = useState<string>('');

  const [result, setResult] =
    useState<IListComparisonResult | undefined>(undefined);

  const compare = (): void => {
    setResult(compareLists(list1, list2));
  };

  const clear = (): void => {
    setList1('');
    setList2('');
    setResult(undefined);
  };

  return (
    <div>
      <div className={styles.compareInputs}>
        <div>
          <label htmlFor="list1">
            List 1
          </label>

          <textarea
            id="list1"
            className={`${styles.textArea} ${styles.blueTextArea}`}
            value={list1}
            onChange={(event) => setList1(event.target.value)}
            rows={12}
            placeholder="Paste first list..."
          />
        </div>

        <div>
          <label htmlFor="list2">
            List 2
          </label>

          <textarea
            id="list2"
            className={`${styles.textArea} ${styles.redTextArea}`}
            value={list2}
            onChange={(event) => setList2(event.target.value)}
            rows={12}
            placeholder="Paste second list..."
          />
        </div>
      </div>

      <div className={styles.compareActions}>
        <button
          className={styles.clearButton}
          type="button"
          onClick={compare}
          disabled={!list1 || !list2}
        >
          Compare Lists
        </button>

        <button
          className={styles.clearButton}
          type="button"
          onClick={clear}
          disabled={!list1 && !list2}
        >
          Clear
        </button>
      </div>

      {result && (
        <div className={styles.compareResults}>
          <div>
            <h3>
              Unique to List 1 ({result.uniqueToList1.length})
            </h3>

            <textarea
              className={`${styles.textArea} ${styles.blueTextArea}`}
              value={result.uniqueToList1.join('\n')}
              readOnly
              rows={12}
            />
          </div>

          <div>
            <h3>
              Shared ({result.shared.length})
            </h3>

            <textarea
              className={`${styles.textArea} ${styles.greenTextArea}`}
              value={result.shared.join('\n')}
              readOnly
              rows={12}
            />
          </div>

          <div>
            <h3>
              Unique to List 2 ({result.uniqueToList2.length})
            </h3>

            <textarea
              className={`${styles.textArea} ${styles.redTextArea}`}
              value={result.uniqueToList2.join('\n')}
              readOnly
              rows={12}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ListComparison;