import parse, { DOMNode, domToReact, Element } from "html-react-parser";
import React from "react";

export const renderRichContent = (html) => {
  return parse(html, {
    replace: (domNode) => {
      if (domNode instanceof Element) {
        const children = domToReact(domNode.children)

        if (domNode.name === 'br') {
          return <br />
        }

        if (
          domNode.name === 'span' &&
          !domNode.children.some((c) => c.type === 'tag')
        ) {
          const props = getElementProps(domNode)
          return <span {...props}>{children}</span>
        }

        return <>{children}</>
      }
    }
  })
}


/**
 *
 * @param {Element} domNode
 */
const getElementProps = (domNode) => {
  const props = {};

  if (domNode.attribs) {
    if (domNode.attribs.class) props.className = domNode.attribs.class;

    if (domNode.attribs.style) {
      props.style = domNode.attribs.style
        .split(";")
        .filter(Boolean)
        .reduce((acc, curr) => {
          const [key, value] = curr.split(":");
          if (key && value) {
            const camelKey = key
              .trim()
              .replace(/-([a-z])/g, (_, char) => char.toUpperCase());
            acc[camelKey] = value.trim();
          }
          return acc;
        }, {});
    }
  }

  return props;
};