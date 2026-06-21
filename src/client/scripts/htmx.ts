import _htmx from 'htmx.org';
import {initializeIslands} from './islands.tsx';

const htmx = _htmx as unknown as typeof _htmx.default; // fix ts types hack

htmx.onLoad(($content) => {
  if (!($content instanceof Element)) {
    return;
  }

  initializeIslands($content);
});

declare global {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions
  interface Event {
    detail?: {
      xhr?: XMLHttpRequest;
      shouldSwap?: boolean;
      isError?: boolean;
      target?: Element;
      swapOverride?: string;
    };
  }
}

htmx.config = {
  ...htmx.config,
  responseHandling: [{code: '.*', swap: true}],
};
