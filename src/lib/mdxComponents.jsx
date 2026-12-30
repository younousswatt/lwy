import { Children } from 'react';
import CodeBlock from '../components/ui/CodeBlock.jsx';
import OutputBlock from '../components/ui/OutputBlock.jsx';
import OutputImage from '../components/ui/OutputImage.jsx';
import Callout from '../components/ui/Callout.jsx';
import Exercise from '../components/modules/Exercise.jsx';
import Solution from '../components/modules/Solution.jsx';

function textFromChildren(children) {
  return Array.isArray(children)
    ? children.map(textFromChildren).join('')
    : typeof children === 'string' || typeof children === 'number'
      ? String(children)
      : '';
}

function headingId(children) {
  return textFromChildren(children)
    .toLocaleLowerCase('fr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function Table({ children }) {
  return (
    <div className="table-scroll">
      <table>{children}</table>
    </div>
  );
}

const preRenderer = ({ children }) => {
  const childArray = Children.toArray(children);
  const codeElement = childArray.find((child) => child && child.props && typeof child.props.className === 'string');
  const target = codeElement || Children.only(children);
  const className = target?.props?.className || '';
  const language = className.replace('language-', '') || 'text';
  const metastring = target?.props?.metastring || '';
  const content = target?.props?.children ?? '';

  if (language === 'output') {
    return <OutputBlock>{content}</OutputBlock>;
  }

  return (
    <CodeBlock language={language} metastring={metastring}>
      {content}
    </CodeBlock>
  );
};

export const mdxComponents = {
  h1: () => null,
  h2: ({ children, ...props }) => <h2 id={props.id || headingId(children)} {...props}>{children}</h2>,
  pre: preRenderer,
  table: Table,
  CodeBlock,
  OutputBlock,
  Output: OutputBlock,
  OutputImage,
  Callout,
  Exercise,
  Solution,
};
