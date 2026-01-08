# README

This repository contains a simple project that interacts with a public API to fetch and display data.

Pagination is supported by API but intentionally not used as per assignment instructions

## Data Handling

-   Games data are fetched asynchronously from a public API on page load
-   A loading state is shown while data is being retrieved
-   API response is transformed into a UI-friendly structure
-   Filtering (name, score) is handled locally without re-fetching ( Kept Sorting on hold )
-   Clear button resets filters (All)

I have used a basic loader not a skeleton loader as it was not mentioned in the assignment.

## Technologies Used

-   React for building the user interface
-   Tailwind CSS for styling
