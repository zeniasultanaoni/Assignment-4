Markdown

# 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

## getElementByID('id')-

#### Select a single element by id.

#### Returns one element.

## getElementsByClassName('class')-

#### Select all elements by class.

#### Returns an HTMLCollection.

## querySeletor('selector')-

#### Selects first matching CSS selector.

## querySelectorAll('selector')-

#### Selects all matching CSS selector.

# 2. How do you create and insert a new element into the DOM?

### Create a new element using document.createElement().

### Add content or attributes if needed.

### Insert it into the DOM using appendChild() or insertBefore().

# 3. What is Event Bubbling? And how does it work?

### Event Bubbling is when an event starts at the innermost element (the one that was clicked) and then bubbles up to its parent elements.

## How it works:

#### If you click a button inside a div, the event first triggers on the button, then the div, then higher ancestors like body or html.

# 4. What is Event Delegation in JavaScript? Why is it useful?

### Event Delegation in JavaScript is a technique where you attach a single event listener to a parent element to handle events on its child elements, instead of adding listeners to each child individually.

## Why it is useful:

#### Fewer event listeners → improves performance.

#### Works with dynamic elements → new child elements added later will also be handled.

# 5. What is the difference between preventDefault() and stopPropagation() methods?

## preventDefault()-

#### Stop the default browser action.

## stopPropagation()-

#### Stops the event from bubbling up.
