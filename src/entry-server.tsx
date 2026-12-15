import { renderToString } from 'react-dom/server';
import OneColumn from './features/one-column/OneColumn';

export function render() {
  return renderToString(<OneColumn />);
}
