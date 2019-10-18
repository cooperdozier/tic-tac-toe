# Interapt SEI Project 1 - Tic Tac Toe
## Cooper Dozier

- Game Home Page
https://pages.git.generalassemb.ly/cooperdozier/tic-tac-toe/index.html

## Technologies Used
The game is built with JavaScript, HTML, and CSS for use in web browsers. I used sessionStorage to pass variables from the setup page to the game page. I also used web  fonts from Google Fonts.

## Approach Taken 
I was concerned about the JavaScript component but I have considerable experience with HTML and CSS. I built skeletal pages/styles to test the game in 1st. After some false starts, I decided to get the game board working entirely in JavaScript first, with almost no connection to the HTML. I built a 2 dimensional 3x3 array to hold the users' moves separate from what was sent to the DOM. 

To avoid hours of research on array methods and unnecessarily sending strings into and out of arrays and handling quote marks and parentheses, I coded X plays to set a 1 to the array and O plays to set a 10. This way win conditions could be a simple sum of 3 or 30, and no ambiguous array states would be possible.

## Extra Features
On the setup page, the users can choose names up to 35 characters and tokens up to 4 characters in length.

## Installation Instructions
The game can be played online and does not need to be installed to use. But if you want a local copy, you can download the ZIP file from this repository,extract it, and then just open the index.html file in that folder. 

## Unsolved Problems
I considered adding features to allow the user to set who gets to move first to either random or the loser of the previous game. But later I realized I would have to refactor code in, at a guess, eightish places with both features. Then I noticed the game was still set up with O as always being first which hadd to change. It seemed like if I had the other two options, many users would prefer to just alternate first turns (if it were a real game for ages 6 and up and not tic tac toe) which should be default if there were choices. But there were not going to be choices, so instead I set the first mover to be aset randomly every time and declared victory. That was the last added feature.

Also, the game was not designed mobile-first and doesn't look so good in a cellphone web browser. This cannot be changed on deadline and would possibly easier to fix with starting the CSS over entirely with media queries first.

In addition, it is not fully responsive on a laptop. I think this is due to the image and the game board having defined dimensions. A quick check shows that changing the image on index.html to 25% high instead of 370px completely breaks the page.

## Wireframes

![hand drawn landing page and game page wireframe](images/wireframes-1.jpg)

![hand drawn wireframe of setup page in the bottom half. in the top half, proposed and rejected features](images/wireframes-2.jpg)

## User Stories
- As a player, I want to be able to set a personalized name to my games so that I can express myself.
- As a player, I want to be able to set a personalized token for my games so that I can express myself.
- As a player, I do not want myself or my opponent to always play first or last, because that is unfair and boring.
- As a player I want to play and replay the game easily so that I can discover for myself what strategies are or are not effective. (And if the second mover can ever win against a skilled first player.)
- As a player, I want to read the instructions so that I know how to play and what I might miss.

