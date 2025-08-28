# Key Points That I want to Higlight.

    I really enjoyed working on this task. Some of the main points I’d like to highlight are:

    If I had more time, I would focus on what senior developers usually prioritize, such as performance optimizations, reducing unnecessary re-renders, achieving 100% test coverage, and overall code optimization.

    I noticed there might be some unused code that could be removed to reduce bundle size.

    I observed multiple re-renders for the AddressBook component (around 10 times). I have added detailed comments on the component and reducers and fixed a few edge cases in the reducer to reduce the number of re-renders. With more time, I would focus further on optimizing these re-renders, as they directly impact performance and user experience.

    For this task, I kept the UI simple but made a few alignment changes and ensured responsiveness across all devices.

    I added accessibility improvements in some areas. If this were production-ready code, I would extend accessibility considerations throughout the application.

    I ran Lighthouse (Chrome DevTools) to check site metrics:

    Performance: 92

    Accessibility: 84

    Best Practices: 81

    SEO: 80

    Note: There were some issues affecting this Lighthouse run:
    “There may be stored data affecting loading performance in this location: IndexedDB. Audit this page in an incognito window to prevent those resources from affecting your scores.”
    This is also a reason for minor performance issues.

    The major items I would address if I spent more time are:

    Largest Contentful Paint (LCP) element

    Eliminate render-blocking resources

    Page prevented back/forward cache restoration

    These are the areas I would focus on to improve performance, user experience, and production readiness.

    Looking forward to discussing this with you.

    For your reference, I have attached a screenshot of the Lighthouse metrics.

       - Please find the screenshot in the root folder under lighthouseScreenShot folder

# React Dev Test Assignment ⚛️

https://drive.google.com/file/d/1qwPJQL04jhTgPuf3hfyUPfqZK2F6T604/view?usp=sharing

## Description

Try to finish as much TODO's as possible. These are found within the React app codebase. When you view the `/src` folder you will find an application for users that want to create their own addressbook (also shown in the video above). But as mentioned before there are some TODO's to be completed in order to make the application work as expected.

In order to start this assignment you need to:

- ⬇️ Clone this repository
- 👨‍💻 Open up your preferred editor (mine is VS Code)
- 🏃🏻‍♂️ Run `npm install` and then `npm start`
- 🔎 Search for all `TODO:` strings within the `/src` folder and start building!

> Note: You will find some Bonus TODO's. These are not mandatory for completing this assignment. Feel free to flex your programming skills 💪

## TODO's

Here is a list of all the TODO's to make life a bit easier:

### Styling

- [x] Add the 'Roboto' font from Google fonts and add it as a global CSS var called `--font-primary`.
- [x] Make application responsive. It is already for the most part, but it is not optimal for smaller screens.
- [x] Create separate styles for .primary and .secondary variants of the button component. Use the brand color #413ef7 for both of these buttons.

### React

- [x] Write a custom hook to set form fields in a more generic way.
- [x] Fetch addresses based on houseNumber and postCode. Do not introduce any additional 3rd party libraries to do this.
- [x] Create generic `<Form />` component to display form rows, legend and a submit button.
- [x] Create an `<ErrorMessage />` component for displaying an error message.
- [x] Add a button to clear all form fields. Button must look different from the default primary button, see design.
- [x] Add conditional classNames for `primary` and `secondary` variant in `<Button />` component\
- [x] Ensure form validations are applied in both "Find an Address" and "Add Personal Info to address" based on comments in TODO

## Typescript

- [x] Refactor the `extraProps` in `<Form />` component. Use a proper type to cover all the different form property types.
- [x] Defined a typescript type for the button type inside `src/types/button`. This type should only include all the possible types for a button.

### Redux

- [x] Prevent duplicate addresses.
- [x] Write a state update which removes an address from the addresses array.

### Bonus

- [x] Refactor the code in pages/api/getAddresses so that there is no duplication of logic for street number and postcode digit checking
