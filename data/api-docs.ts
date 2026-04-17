export interface DocProp {
  name: string;
  type: string;
  default?: string;
  desc: string;
}

export interface ApiDoc {
  options?: DocProp[];
  returns?: DocProp[];
}

export const API_DOCS: Record<string, ApiDoc> = {
  useFetch: {
    options: [
      { name: 'method', type: "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'", default: "'GET'", desc: 'HTTP method to use for the request.' },
      { name: 'headers', type: 'Record<string, string>', desc: 'Custom headers for the request.' },
      { name: 'params', type: 'Record<string, any>', desc: 'Query parameters to append to the URL.' },
      { name: 'body', type: 'any', desc: 'Request body for POST/PUT/PATCH requests.' },
      { name: 'enabled', type: 'boolean', default: 'true', desc: 'If false, the fetch will not trigger automatically on mount.' },
      { name: 'cache', type: 'boolean', default: 'true', desc: 'Whether to cache the successful response in memory.' },
      { name: 'cacheTime', type: 'number', default: '300000', desc: 'Time in milliseconds to keep the response in cache (default 5 min).' },
      { name: 'retry', type: 'number', default: '0', desc: 'Number of times to retry on failure.' },
      { name: 'retryDelay', type: 'number', default: '1000', desc: 'Delay between retries in milliseconds.' },
      { name: 'onSuccess', type: '(data: T) => void', desc: 'Callback triggered when fetch succeeds.' },
      { name: 'onError', type: '(error: FetchError) => void', desc: 'Callback triggered when fetch fails.' },
      { name: 'transform', type: '(data: any) => T', desc: 'Function to transform raw response data.' },
    ],
    returns: [
      { name: 'data', type: 'T | null', desc: 'The fetched data.' },
      { name: 'loading', type: 'boolean', desc: 'True while the request is in progress.' },
      { name: 'error', type: 'FetchError | null', desc: 'Error object if the request failed.' },
      { name: 'status', type: "'idle' | 'loading' | 'success' | 'error'", desc: 'Current lifecycle status of the fetch.' },
      { name: 'refetch', type: '() => Promise<void>', desc: 'Function to manually trigger a fresh fetch.' },
      { name: 'abort', type: '() => void', desc: 'Function to cancel the ongoing request.' },
    ],
  },
  useMutation: {
    options: [
      { name: 'method', type: "'POST' | 'PUT' | 'PATCH' | 'DELETE'", default: "'POST'", desc: 'HTTP method for the mutation.' },
      { name: 'toast', type: '{ success?, error?, loading? }', desc: 'Auto-trigger customizable toast notifications for mutation states.' },
      { name: 'invalidates', type: 'string[]', desc: 'Array of URLs to remove from cache after successful mutation.' },
      { name: 'onSuccess', type: '(data, vars) => void', desc: 'Callback on success.' },
    ],
    returns: [
      { name: 'mutate', type: '(variables) => Promise', desc: 'Function to execute the mutation.' },
      { name: 'loading', type: 'boolean', desc: 'True during mutation execution.' },
      { name: 'data', type: 'T | null', desc: 'Response data from the mutation.' },
    ],
  },
  useRealtime: {
    options: [
      { name: 'every', type: 'number', default: '5000', desc: 'Polling interval in milliseconds.' },
      { name: 'paused', type: 'boolean', default: 'false', desc: 'Initial polling state.' },
    ],
    returns: [
      { name: 'data', type: 'T | null', desc: 'Latest polled data.' },
      { name: 'isPolling', type: 'boolean', desc: 'Mutation state of the timer.' },
      { name: 'stop', type: '() => void', desc: 'Pauses the polling.' },
      { name: 'resume', type: '() => void', desc: 'Resumes the polling.' },
    ],
  },
  useDebouncedFetch: {
    options: [
      { name: 'delay', type: 'number', default: '500', desc: 'Debounce delay in milliseconds.' },
      { name: 'minLength', type: 'number', default: '0', desc: 'Minimum length of search term to trigger fetch.' },
      { name: 'enabled', type: 'boolean', default: 'true', desc: 'Global toggle for the fetcher.' },
    ],
    returns: [
      { name: 'data', type: 'T | null', desc: 'Fetched data.' },
      { name: 'isDebouncing', type: 'boolean', desc: 'True while waiting for the timer to finish.' },
      { name: 'loading', type: 'boolean', desc: 'True during active request.' },
    ],
  },
  usePaginatedFetch: {
    options: [
      { name: 'pageSize', type: 'number', default: '10', desc: 'Number of items per page.' },
      { name: 'pageParam', type: 'string', default: "'page'", desc: 'The query parameter name for current page.' },
      { name: 'limitParam', type: 'string', default: "'limit'", desc: 'The query parameter name for page size.' },
    ],
    returns: [
      { name: 'page', type: 'number', desc: 'Current page number.' },
      { name: 'totalPages', type: 'number', desc: 'Calculated total pages.' },
      { name: 'nextPage', type: '() => void', desc: 'Go to next page.' },
      { name: 'prevPage', type: '() => void', desc: 'Go to previous page.' },
      { name: 'goToPage', type: '(n: number) => void', desc: 'Jump to specific page.' },
    ],
  },
  useInfiniteFetch: {
    options: [
      { name: 'pageSize', type: 'number', default: '10', desc: 'Items per batch.' },
      { name: 'dataKey', type: 'string', desc: 'Path to array in response (e.g. "posts").' },
    ],
    returns: [
      { name: 'data', type: 'T[]', desc: 'Flattened array of all loaded items.' },
      { name: 'loadMore', type: '() => void', desc: 'Fetch the next batch.' },
      { name: 'hasMore', type: 'boolean', desc: 'True if more pages are available.' },
      { name: 'isFetchingMore', type: 'boolean', desc: 'True during batch loading.' },
    ],
  },
  useTabFetch: {
    options: [
      { name: 'tabs', type: 'TabConfig[]', desc: 'Array of { key, url, label } configurations.' },
      { name: 'defaultTab', type: 'string', desc: 'Key of the tab to load first.' },
      { name: 'cacheEachTab', type: 'boolean', default: 'true', desc: 'Enable individual caching for each tab.' },
    ],
    returns: [
      { name: 'activeTab', type: 'string', desc: 'The key of the current tab.' },
      { name: 'setTab', type: '(key: string) => void', desc: 'Switch to a different tab.' },
      { name: 'data', type: 'T | null', desc: 'Data for the active tab.' },
    ],
  },
  Loader: {
    options: [
      { name: 'variant', type: "'spinner' | 'dots' | 'pulse' | 'ring'", default: "'spinner'", desc: 'Visual style of the loader.' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'", desc: 'Standard size presets.' },
      { name: 'color', type: 'string', default: 'currentColor', desc: 'Any valid CSS color.' },
    ],
  },
  Skeleton: {
    options: [
      { name: 'variant', type: "'text' | 'circle' | 'rect' | 'card'", default: "'text'", desc: 'Shape of the skeleton block.' },
      { name: 'count', type: 'number', default: '1', desc: 'Repeat the skeleton multiple times.' },
      { name: 'width/height', type: 'string', desc: 'Custom dimensions (px, %, etc).' },
      { name: 'color', type: 'string', desc: 'Base background color.' },
      { name: 'highlightColor', type: 'string', desc: 'Shimmer effect color.' },
    ],
  },
  EmptyState: {
    options: [
      { name: 'icon', type: 'ReactNode', desc: 'Custom icon or SVG.' },
      { name: 'title', type: 'string', desc: 'Main heading text.' },
      { name: 'description', type: 'string', desc: 'Subtext explaining the state.' },
      { name: 'action', type: 'ReactNode', desc: 'Call to action button or link.' },
    ],
  },
};
